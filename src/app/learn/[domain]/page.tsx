"use client";

import { use, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, RotateCcw, Sparkles } from "lucide-react";
import { domains } from "@/lib/data";
import { useLearning } from "@/lib/store";
import KnowledgeGraph from "@/components/knowledge-graph";

export default function LearnPage({ params }: { params: Promise<{ domain: string }> }) {
  const { domain: domainId } = use(params);
  const { getDomainProgress, getRecommended } = useLearning();

  const domain = useMemo(() => domains.find((d) => d.id === domainId), [domainId]);

  if (!domain) {
    return (
      <div className="min-h-screen bg-[#09090B] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">未找到该领域</h1>
          <p className="text-gray-400 mb-6">请返回首页选择一个学习领域</p>
          <Link href="/" className="text-violet-400 hover:underline">返回首页</Link>
        </div>
      </div>
    );
  }

  const progress = getDomainProgress(domain.id, domain.nodes.length);
  const recommended = getRecommended(domain.id, domain.edges, domain.nodes.map((n) => n.id));
  const recommendedNodes = recommended
    .map((id) => domain.nodes.find((n) => n.id === id))
    .filter(Boolean);

  return (
    <div className="h-screen flex flex-col bg-[#09090B] text-white overflow-hidden">
      {/* Header */}
      <header className="shrink-0 flex items-center justify-between px-6 py-3 border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-xl z-20">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="p-2 rounded-lg hover:bg-[#18181B] text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xl">{domain.icon}</span>
            <h1 className="text-base font-semibold">{domain.name}</h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-32 h-1.5 bg-[#27272A] rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: domain.color }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
            <span className="text-xs text-gray-400 font-mono">{progress}%</span>
          </div>
          <button
            onClick={() => {
              if (typeof window !== "undefined") {
                const stored = JSON.parse(localStorage.getItem("mindmap-ai-progress") || "{}");
                delete stored[domain.id];
                localStorage.setItem("mindmap-ai-progress", JSON.stringify(stored));
                window.location.reload();
              }
            }}
            className="p-2 rounded-lg hover:bg-[#18181B] text-gray-400 hover:text-white transition-colors"
            title="重置进度"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </header>

      {/* Main Graph Area */}
      <div className="flex-1 flex overflow-hidden">
        <KnowledgeGraph domain={domain} />
      </div>

      {/* Recommendation Bar */}
      {recommendedNodes.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="shrink-0 flex items-center gap-3 px-6 py-3 border-t border-[#27272A] bg-[#09090B]/95 backdrop-blur-xl"
        >
          <Sparkles size={14} className="text-amber-400 shrink-0" />
          <span className="text-xs text-gray-400 shrink-0">推荐学习：</span>
          <div className="flex items-center gap-2 overflow-x-auto">
            {recommendedNodes.map((n) =>
              n ? (
                <span
                  key={n.id}
                  className="text-xs px-2.5 py-1 rounded-full bg-[#18181B] border border-[#27272A] text-gray-300 whitespace-nowrap"
                >
                  {n.icon} {n.title}
                </span>
              ) : null
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
