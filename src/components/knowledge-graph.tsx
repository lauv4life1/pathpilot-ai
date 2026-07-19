"use client";

import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Domain, KnowledgeNode } from "@/lib/types";
import { useLearning } from "@/lib/store";
import NodeDetailPanel from "./node-detail-panel";

const NODE_W = 160;
const NODE_H = 64;
const PAD = 40;

function masteryColor(level: number) {
  if (level >= 80) return "#10B981";
  if (level >= 50) return "#F59E0B";
  if (level >= 20) return "#8B5CF6";
  return "#3F3F46";
}

function difficultyLabel(d: string) {
  return d === "beginner" ? "入门" : d === "intermediate" ? "进阶" : "高级";
}

export default function KnowledgeGraph({ domain }: { domain: Domain }) {
  const { getMastery, setMastery, selectedNodeId, setSelectedNodeId } = useLearning();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewBox, setViewBox] = useState({ x: 0, y: 0, w: 1200, h: 900 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, vx: 0, vy: 0 });

  // calculate viewBox from nodes
  useEffect(() => {
    if (domain.nodes.length === 0) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    domain.nodes.forEach((n) => {
      minX = Math.min(minX, n.position.x);
      minY = Math.min(minY, n.position.y);
      maxX = Math.max(maxX, n.position.x + NODE_W);
      maxY = Math.max(maxY, n.position.y + NODE_H);
    });
    setViewBox({
      x: minX - PAD,
      y: minY - PAD,
      w: maxX - minX + PAD * 2,
      h: maxY - minY + PAD * 2,
    });
  }, [domain.nodes]);

  const connectedIds = useMemo(() => {
    if (!hoveredId && !selectedNodeId) return new Set<string>();
    const id = hoveredId || selectedNodeId;
    const ids = new Set<string>([id!]);
    domain.edges.forEach((e) => {
      if (e.from === id) ids.add(e.to);
      if (e.to === id) ids.add(e.from);
    });
    return ids;
  }, [hoveredId, selectedNodeId, domain.edges]);

  const isDimmed = useCallback(
    (id: string) => {
      if (!hoveredId && !selectedNodeId) return false;
      return !connectedIds.has(id);
    },
    [hoveredId, selectedNodeId, connectedIds]
  );

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.08 : 0.92;
    setViewBox((v) => ({
      x: v.x + (v.w * (1 - factor)) / 2,
      y: v.y + (v.h * (1 - factor)) / 2,
      w: v.w * factor,
      h: v.h * factor,
    }));
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.target === containerRef.current || (e.target as SVGElement).tagName === "svg") {
      setDragging(true);
      dragStart.current = { x: e.clientX, y: e.clientY, vx: viewBox.x, vy: viewBox.y };
    }
  }, [viewBox]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!dragging) return;
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      const container = containerRef.current;
      if (!container) return;
      const scaleX = viewBox.w / container.clientWidth;
      const scaleY = viewBox.h / container.clientHeight;
      setViewBox((v) => ({
        ...v,
        x: dragStart.current.vx - dx * scaleX,
        y: dragStart.current.vy - dy * scaleY,
      }));
    },
    [dragging, viewBox.w, viewBox.h]
  );

  const handleMouseUp = useCallback(() => setDragging(false), []);

  const handleNodeClick = useCallback(
    (node: KnowledgeNode) => {
      setSelectedNodeId(selectedNodeId === node.id ? null : node.id);
    },
    [selectedNodeId, setSelectedNodeId]
  );

  const handleComplete = useCallback(
    (nodeId: string) => {
      const current = getMastery(domain.id, nodeId);
      setMastery(domain.id, nodeId, Math.min(100, current + 25));
    },
    [domain.id, getMastery, setMastery]
  );

  const selectedNode = domain.nodes.find((n) => n.id === selectedNodeId) || null;

  return (
    <div className="relative flex-1 flex overflow-hidden">
      {/* Graph */}
      <div
        ref={containerRef}
        className="flex-1 relative"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: dragging ? "grabbing" : "grab" }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="edge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(139,92,246,0.3)" />
              <stop offset="100%" stopColor="rgba(139,92,246,0.05)" />
            </linearGradient>
          </defs>

          {/* Grid pattern */}
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="0.5" fill="rgba(255,255,255,0.05)" />
          </pattern>
          <rect x={viewBox.x} y={viewBox.y} width={viewBox.w} height={viewBox.h} fill="url(#grid)" />

          {/* Edges */}
          {domain.edges.map((edge, i) => {
            const from = domain.nodes.find((n) => n.id === edge.from);
            const to = domain.nodes.find((n) => n.id === edge.to);
            if (!from || !to) return null;
            const x1 = from.position.x + NODE_W / 2;
            const y1 = from.position.y + NODE_H / 2;
            const x2 = to.position.x + NODE_W / 2;
            const y2 = to.position.y + NODE_H / 2;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;
            const dx = x2 - x1;
            const dy = y2 - y1;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const cx = mx - (dy / dist) * 20;
            const cy = my + (dx / dist) * 20;

            const isHighlighted =
              (hoveredId === edge.from || hoveredId === edge.to ||
               selectedNodeId === edge.from || selectedNodeId === edge.to);

            return (
              <motion.path
                key={`${edge.from}-${edge.to}`}
                d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                fill="none"
                stroke={isHighlighted ? "rgba(139,92,246,0.5)" : "rgba(139,92,246,0.12)"}
                strokeWidth={isHighlighted ? 2 : 1}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: i * 0.05 }}
              />
            );
          })}

          {/* Nodes */}
          {domain.nodes.map((node, i) => {
            const mastery = getMastery(domain.id, node.id);
            const dimmed = isDimmed(node.id);
            const isActive = selectedNodeId === node.id;
            const isHovered = hoveredId === node.id;
            const r = 28;
            const circ = 2 * Math.PI * r;
            const offset = circ - (circ * mastery) / 100;

            return (
              <motion.g
                key={node.id}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  opacity: dimmed ? 0.25 : 1,
                  scale: isActive || isHovered ? 1.05 : 1,
                }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                style={{ transformOrigin: `${node.position.x + NODE_W / 2}px ${node.position.y + NODE_H / 2}px` }}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleNodeClick(node)}
                className="cursor-pointer"
              >
                {/* Glow */}
                {(isActive || isHovered) && (
                  <rect
                    x={node.position.x - 4}
                    y={node.position.y - 4}
                    width={NODE_W + 8}
                    height={NODE_H + 8}
                    rx={16}
                    fill="none"
                    stroke={domain.color}
                    strokeWidth={1}
                    opacity={0.3}
                    filter="url(#glow)"
                  />
                )}

                {/* Card background */}
                <rect
                  x={node.position.x}
                  y={node.position.y}
                  width={NODE_W}
                  height={NODE_H}
                  rx={12}
                  fill={isActive ? "rgba(39,39,42,0.95)" : "rgba(24,24,27,0.9)"}
                  stroke={isActive ? domain.color : "rgba(63,63,70,0.6)"}
                  strokeWidth={isActive ? 1.5 : 1}
                />

                {/* Icon area */}
                <circle
                  cx={node.position.x + 24}
                  cy={node.position.y + NODE_H / 2}
                  r={14}
                  fill={domain.color + "20"}
                />
                <text
                  x={node.position.x + 24}
                  y={node.position.y + NODE_H / 2 + 1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="14"
                >
                  {node.icon}
                </text>

                {/* Title */}
                <text
                  x={node.position.x + 46}
                  y={node.position.y + 22}
                  fill="#FAFAFA"
                  fontSize="12"
                  fontWeight="600"
                >
                  {node.title}
                </text>

                {/* Category badge */}
                <text
                  x={node.position.x + 46}
                  y={node.position.y + 40}
                  fill="#A1A1AA"
                  fontSize="9"
                >
                  {node.category} · {difficultyLabel(node.difficulty)}
                </text>

                {/* Progress ring */}
                <circle
                  cx={node.position.x + NODE_W - 22}
                  cy={node.position.y + NODE_H / 2}
                  r={r}
                  fill="none"
                  stroke="rgba(63,63,70,0.3)"
                  strokeWidth={3}
                />
                <circle
                  cx={node.position.x + NODE_W - 22}
                  cy={node.position.y + NODE_H / 2}
                  r={r}
                  fill="none"
                  stroke={masteryColor(mastery)}
                  strokeWidth={3}
                  strokeDasharray={circ}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${node.position.x + NODE_W - 22} ${node.position.y + NODE_H / 2})`}
                />
                <text
                  x={node.position.x + NODE_W - 22}
                  y={node.position.y + NODE_H / 2 + 1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="8"
                  fill="#A1A1AA"
                >
                  {mastery}%
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selectedNode && (
          <NodeDetailPanel
            node={selectedNode}
            domain={domain}
            onClose={() => setSelectedNodeId(null)}
            onComplete={handleComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
