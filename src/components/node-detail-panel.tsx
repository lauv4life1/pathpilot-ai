"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { X, BookOpen, Code2, Brain, GitBranch, CheckCircle2, ArrowRight } from "lucide-react";
import { Domain, KnowledgeNode } from "@/lib/types";
import { useLearning } from "@/lib/store";

type Tab = "learn" | "code" | "exercise" | "connections";

const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: "learn", label: "讲解", icon: BookOpen },
  { key: "code", label: "代码", icon: Code2 },
  { key: "exercise", label: "练习", icon: Brain },
  { key: "connections", label: "关联", icon: GitBranch },
];

interface Props {
  node: KnowledgeNode;
  domain: Domain;
  onClose: () => void;
  onComplete: (nodeId: string) => void;
}

export default function NodeDetailPanel({ node, domain, onClose, onComplete }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("learn");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { getMastery, setSelectedNodeId } = useLearning();
  const mastery = getMastery(domain.id, node.id);

  const handleSubmitExercise = useCallback(() => {
    if (selectedOption === null) return;
    setShowResult(true);
    if (selectedOption === node.content.exercise?.correctIndex) {
      onComplete(node.id);
    }
  }, [selectedOption, node, onComplete]);

  const handleResetExercise = useCallback(() => {
    setSelectedOption(null);
    setShowResult(false);
  }, []);

  const connectedNodes = domain.edges
    .filter((e) => e.from === node.id || e.to === node.id)
    .map((e) => {
      const targetId = e.from === node.id ? e.to : e.from;
      const targetNode = domain.nodes.find((n) => n.id === targetId);
      return { edge: e, node: targetNode };
    })
    .filter((c) => c.node !== undefined);

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="w-[420px] shrink-0 h-full overflow-y-auto border-l border-border bg-surface/95 backdrop-blur-xl"
    >
      {/* Header */}
      <div className="sticky top-0 z-10 bg-surface/95 backdrop-blur-xl border-b border-border px-5 py-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">{node.icon}</span>
            <h2 className="text-lg font-semibold text-foreground">{node.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-surface-light text-muted hover:text-foreground transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <p className="text-sm text-muted mb-3">{node.description}</p>
        <div className="flex items-center gap-3">
          <span
            className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: domain.color + "20", color: domain.color }}
          >
            {node.category}
          </span>
          <div className="flex-1 h-1.5 bg-surface-light rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: domain.color }}
              initial={{ width: 0 }}
              animate={{ width: `${mastery}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="text-xs text-muted font-mono">{mastery}%</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                if (tab.key === "exercise") handleResetExercise();
              }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-medium transition-colors border-b-2 ${
                activeTab === tab.key
                  ? "border-accent text-foreground"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="p-5">
        {activeTab === "learn" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-sm text-foreground/80 leading-relaxed mb-5">
              {node.content.explanation}
            </p>
            <h3 className="text-sm font-semibold text-foreground mb-3">核心要点</h3>
            <ul className="space-y-2.5">
              {node.content.keyPoints.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-2.5 text-sm text-foreground/70"
                >
                  <span
                    className="mt-1 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: domain.color }}
                  />
                  {point}
                </motion.li>
              ))}
            </ul>
            {mastery < 80 && (
              <button
                onClick={() => onComplete(node.id)}
                className="mt-5 w-full py-2.5 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
                style={{ background: domain.color }}
              >
                标记为已掌握
              </button>
            )}
            {mastery >= 80 && (
              <div className="mt-5 flex items-center justify-center gap-2 text-sm text-emerald-400">
                <CheckCircle2 size={16} />
                已掌握
              </div>
            )}
          </motion.div>
        )}

        {activeTab === "code" && node.content.codeExample && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">示例代码</h3>
              <span className="text-xs text-muted bg-surface-light px-2 py-0.5 rounded">
                {domain.id === "python" ? "Python" : domain.id === "sql" ? "SQL" : "JavaScript"}
              </span>
            </div>
            <pre className="bg-[#0D0D0F] border border-border rounded-xl p-4 overflow-x-auto text-xs leading-relaxed">
              <code className="text-foreground/80 font-mono whitespace-pre">
                {node.content.codeExample}
              </code>
            </pre>
            <p className="mt-3 text-xs text-muted leading-relaxed">
              仔细阅读代码，理解每一行的作用。尝试在控制台中运行并修改参数观察效果。
            </p>
          </motion.div>
        )}

        {activeTab === "exercise" && node.content.exercise && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-sm font-semibold text-foreground mb-4">
              {node.content.exercise.question}
            </h3>
            <div className="space-y-2.5">
              {node.content.exercise.options.map((option, i) => {
                const isCorrect = i === node.content.exercise!.correctIndex;
                const isSelected = selectedOption === i;
                let borderColor = "border-border";
                let bg = "bg-surface";
                if (showResult && isSelected && isCorrect) {
                  borderColor = "border-emerald-500";
                  bg = "bg-emerald-500/10";
                } else if (showResult && isSelected && !isCorrect) {
                  borderColor = "border-red-500";
                  bg = "bg-red-500/10";
                } else if (showResult && isCorrect) {
                  borderColor = "border-emerald-500/50";
                } else if (isSelected) {
                  borderColor = "border-accent";
                  bg = "bg-accent/10";
                }

                return (
                  <button
                    key={i}
                    onClick={() => !showResult && setSelectedOption(i)}
                    disabled={showResult}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-all ${borderColor} ${bg} ${
                      showResult ? "cursor-default" : "hover:border-muted cursor-pointer"
                    }`}
                  >
                    <span className="text-muted mr-2">{String.fromCharCode(65 + i)}.</span>
                    <span className="text-foreground/80">{option}</span>
                  </button>
                );
              })}
            </div>
            {!showResult && (
              <button
                onClick={handleSubmitExercise}
                disabled={selectedOption === null}
                className="mt-4 w-full py-2.5 rounded-lg text-sm font-medium text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: selectedOption !== null ? domain.color : undefined }}
              >
                提交答案
              </button>
            )}
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 rounded-lg bg-surface-light border border-border"
              >
                <p className="text-sm text-foreground/70">
                  {selectedOption === node.content.exercise.correctIndex
                    ? "🎉 回答正确！"
                    : "❌ 回答错误"}
                </p>
                <p className="text-xs text-muted mt-1.5">
                  {node.content.exercise.explanation}
                </p>
                <button
                  onClick={handleResetExercise}
                  className="mt-2 text-xs text-accent hover:underline"
                >
                  再试一次
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === "connections" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-sm font-semibold text-foreground mb-1">知识关联</h3>
            <p className="text-xs text-muted mb-4">
              与该知识点相关的其他概念，掌握它们能帮助你更好地理解「{node.title}」
            </p>
            <div className="space-y-2.5">
              {connectedNodes.map(({ edge, node: cn }) => {
                if (!cn) return null;
                const cnMastery = getMastery(domain.id, cn.id);
                const direction = edge.from === node.id ? "→" : "←";
                return (
                  <button
                    key={cn.id}
                    onClick={() => setSelectedNodeId(cn.id)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-surface-light/50 border border-border hover:border-muted transition-all text-left group"
                  >
                    <span className="text-lg">{cn.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-foreground font-medium truncate">
                        {cn.title}
                      </div>
                      <div className="text-xs text-muted">
                        {direction} {edge.from === node.id ? "前置知识" : "后续知识"}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-1 bg-surface rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${cnMastery}%`,
                            background: cnMastery >= 80 ? "#10B981" : cnMastery >= 50 ? "#F59E0B" : "#8B5CF6",
                          }}
                        />
                      </div>
                      <ArrowRight size={14} className="text-muted group-hover:text-foreground transition-colors" />
                    </div>
                  </button>
                );
              })}
              {connectedNodes.length === 0 && (
                <p className="text-sm text-muted text-center py-8">暂无关联知识</p>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
