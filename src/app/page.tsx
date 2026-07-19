"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedBackground from "@/components/animated-background";

const domains = [
  { id: "javascript", name: "JavaScript", icon: "⚡", color: "#F7DF1E", desc: "前端与全栈开发的基石" },
  { id: "python", name: "Python", icon: "🐍", color: "#3B82F6", desc: "AI与数据科学首选" },
  { id: "sql", name: "SQL", icon: "🗄️", color: "#10B981", desc: "数据库查询核心" },
  { id: "math", name: "数学", icon: "📐", color: "#F59E0B", desc: "算法与逻辑基础" },
];

const features = [
  { icon: "🧩", title: "知识图谱", desc: "可视化展示知识之间的关联，构建完整知识体系" },
  { icon: "🤖", title: "AI 讲解", desc: "每个知识点配有详细解释、示例代码和互动练习" },
  { icon: "📊", title: "进度追踪", desc: "实时记录学习进度，智能推荐下一步学习内容" },
  { icon: "🔗", title: "关联学习", desc: "发现不同知识之间的深层联系，举一反三" },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <AnimatedBackground />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🧠</span>
          <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">MindMap AI</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">功能</a>
          <a href="#domains" className="text-sm text-gray-400 hover:text-white transition-colors">领域</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-8 pt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400">
            探索知识的无限连接
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
            通过交互式知识图谱，发现知识之间的深层联系，<br className="hidden md:block" />
            让学习不再是孤立的记忆
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/learn/javascript"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-medium hover:opacity-90 transition-opacity"
            >
              开始探索
            </Link>
            <a
              href="#domains"
              className="px-6 py-3 rounded-xl border border-gray-700 text-gray-300 hover:text-white hover:border-gray-500 transition-colors"
            >
              了解更多
            </a>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12 text-white">为什么选择 MindMap AI</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-xl bg-[#18181B]/80 border border-[#27272A] backdrop-blur-sm hover:border-gray-600 transition-colors"
              >
                <span className="text-2xl mb-3 block">{f.icon}</span>
                <h3 className="text-sm font-semibold text-white mb-1.5">{f.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Domains */}
      <section id="domains" className="relative z-10 px-8 pb-32">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-4 text-white">选择你的学习领域</h2>
          <p className="text-sm text-gray-400 text-center mb-12">每个领域都有完整的知识图谱等你探索</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {domains.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={`/learn/${d.id}`}
                  className="block p-6 rounded-xl bg-[#18181B]/80 border border-[#27272A] backdrop-blur-sm hover:border-gray-600 transition-all group"
                >
                  <span className="text-4xl mb-4 block">{d.icon}</span>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-fuchsia-400 transition-all">{d.name}</h3>
                  <p className="text-xs text-gray-400">{d.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-800 px-8 py-8 text-center">
        <p className="text-xs text-gray-500">MindMap AI &copy; 2024 · 探索知识的无限连接</p>
      </footer>
    </main>
  );
}
