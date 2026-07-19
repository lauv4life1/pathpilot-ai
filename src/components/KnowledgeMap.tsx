import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../store';
import { FiZoomIn, FiZoomOut, FiMaximize2 } from 'react-icons/fi';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  completed: boolean;
  locked: boolean;
  category: string;
  level: number;
}

interface Edge {
  from: string;
  to: string;
}

const KnowledgeMap: React.FC = () => {
  const { learningPath, completedTopics } = useStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  // 生成知识图谱节点
  const generateNodes = (): Node[] => {
    if (!learningPath) return [];

    const nodes: Node[] = [];
    const categories = ['基础', '框架', '工具', '高级'];

    let x = 100;
    let y = 100;
    let nodeIndex = 0;

    learningPath.phases.forEach((phase, phaseIndex) => {
      phase.topics.forEach((topic, topicIndex) => {
        const category = categories[phaseIndex % categories.length];
        const isCompleted = completedTopics.includes(topic.id);
        const isLocked = phaseIndex > 0 && !learningPath.phases[phaseIndex - 1].topics.every(t => 
          completedTopics.includes(t.id)
        );

        nodes.push({
          id: topic.id,
          label: topic.title,
          x: x + (topicIndex % 3) * 200,
          y: y + Math.floor(topicIndex / 3) * 150,
          completed: isCompleted,
          locked: isLocked,
          category,
          level: phaseIndex + 1,
        });

        nodeIndex++;
      });

      x += 600;
      if (phaseIndex % 2 === 1) {
        y += 300;
        x = 100;
      }
    });

    return nodes;
  };

  // 生成边
  const generateEdges = (): Edge[] => {
    if (!learningPath) return [];

    const edges: Edge[] = [];
    const nodes = generateNodes();

    // 简单的依赖关系：每个节点依赖于前一个节点
    for (let i = 1; i < nodes.length; i++) {
      edges.push({
        from: nodes[i - 1].id,
        to: nodes[i].id,
      });
    }

    return edges;
  };

  const nodes = generateNodes();
  const edges = generateEdges();

  // 绘制知识图谱
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置canvas尺寸
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    // 清空canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 应用变换
    ctx.save();
    ctx.translate(offset.x, offset.y);
    ctx.scale(zoom, zoom);

    // 绘制边
    edges.forEach(edge => {
      const fromNode = nodes.find(n => n.id === edge.from);
      const toNode = nodes.find(n => n.id === edge.to);

      if (fromNode && toNode) {
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.strokeStyle = '#d1d5db';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 绘制箭头
        const angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);
        const arrowSize = 10;
        ctx.beginPath();
        ctx.moveTo(toNode.x, toNode.y);
        ctx.lineTo(
          toNode.x - arrowSize * Math.cos(angle - Math.PI / 6),
          toNode.y - arrowSize * Math.sin(angle - Math.PI / 6)
        );
        ctx.moveTo(toNode.x, toNode.y);
        ctx.lineTo(
          toNode.x - arrowSize * Math.cos(angle + Math.PI / 6),
          toNode.y - arrowSize * Math.sin(angle + Math.PI / 6)
        );
        ctx.strokeStyle = '#9ca3af';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });

    // 绘制节点
    nodes.forEach(node => {
      // 节点背景
      ctx.beginPath();
      ctx.arc(node.x, node.y, 30, 0, Math.PI * 2);
      
      if (node.completed) {
        ctx.fillStyle = '#10b981';
      } else if (node.locked) {
        ctx.fillStyle = '#9ca3af';
      } else {
        ctx.fillStyle = '#3b82f6';
      }
      
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.stroke();

      // 节点图标
      ctx.fillStyle = '#ffffff';
      ctx.font = '16px SF Pro Display, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      if (node.completed) {
        ctx.fillText('✓', node.x, node.y);
      } else if (node.locked) {
        ctx.fillText('🔒', node.x, node.y);
      } else {
        ctx.fillText(node.level.toString(), node.x, node.y);
      }

      // 节点标签
      ctx.fillStyle = '#374151';
      ctx.font = '12px SF Pro Display, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(node.label, node.x, node.y + 45);

      // 类别标签
      ctx.fillStyle = '#6b7280';
      ctx.font = '10px SF Pro Display, sans-serif';
      ctx.fillText(node.category, node.x, node.y + 60);
    });

    ctx.restore();
  }, [nodes, edges, zoom, offset]);

  // 处理鼠标滚轮缩放
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom(prev => Math.min(Math.max(prev * delta, 0.5), 2));
  };

  // 处理鼠标拖拽
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setOffset({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // 处理节点点击
  const handleCanvasClick = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left - offset.x) / zoom;
    const y = (e.clientY - rect.top - offset.y) / zoom;

    // 查找点击的节点
    const clickedNode = nodes.find(node => {
      const distance = Math.sqrt(Math.pow(node.x - x, 2) + Math.pow(node.y - y, 2));
      return distance <= 30;
    });

    setSelectedNode(clickedNode || null);
  };

  // 缩放控制
  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev * 1.2, 2));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev * 0.8, 0.5));
  };

  const handleResetView = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="h-full flex flex-col">
      {/* 工具栏 */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">知识地图</h2>
          <p className="text-gray-500">探索你的学习路线图，点击节点查看详情</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleZoomOut}
            className="p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50"
          >
            <FiZoomOut size={18} />
          </button>
          <span className="text-sm text-gray-500 min-w-[60px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50"
          >
            <FiZoomIn size={18} />
          </button>
          <button
            onClick={handleResetView}
            className="p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50"
          >
            <FiMaximize2 size={18} />
          </button>
        </div>
      </div>

      {/* 知识图谱画布 */}
      <div className="flex-1 bg-white rounded-xl border border-gray-200 overflow-hidden relative">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClick={handleCanvasClick}
        />

        {/* 节点详情面板 */}
        {selectedNode && (
          <div className="absolute top-4 right-4 w-72 bg-white rounded-xl shadow-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-800">{selectedNode.label}</h3>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">类别:</span>
                <span className="text-sm font-medium">{selectedNode.category}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">级别:</span>
                <span className="text-sm font-medium">Level {selectedNode.level}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">状态:</span>
                <span className={`text-sm font-medium ${
                  selectedNode.completed ? 'text-green-600' : 
                  selectedNode.locked ? 'text-gray-500' : 'text-blue-600'
                }`}>
                  {selectedNode.completed ? '已完成' : 
                   selectedNode.locked ? '未解锁' : '进行中'}
                </span>
              </div>
            </div>
            <button className="w-full mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              {selectedNode.completed ? '复习' : selectedNode.locked ? '解锁条件' : '开始学习'}
            </button>
          </div>
        )}

        {/* 图例 */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-sm border border-gray-200 p-3">
          <div className="text-sm font-medium text-gray-700 mb-2">图例</div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-xs text-gray-600">已完成</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
              <span className="text-xs text-gray-600">进行中</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
              <span className="text-xs text-gray-600">未解锁</span>
            </div>
          </div>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="mt-4 grid grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-3 border border-gray-200">
          <div className="text-2xl font-bold text-blue-600">{nodes.length}</div>
          <div className="text-sm text-gray-500">总节点数</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-gray-200">
          <div className="text-2xl font-bold text-green-600">{nodes.filter(n => n.completed).length}</div>
          <div className="text-sm text-gray-500">已完成</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-gray-200">
          <div className="text-2xl font-bold text-blue-600">{nodes.filter(n => !n.completed && !n.locked).length}</div>
          <div className="text-sm text-gray-500">进行中</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-gray-200">
          <div className="text-2xl font-bold text-gray-400">{nodes.filter(n => n.locked).length}</div>
          <div className="text-sm text-gray-500">未解锁</div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeMap;