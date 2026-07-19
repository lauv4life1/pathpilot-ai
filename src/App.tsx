import { useState, useEffect } from 'react';

// ==================== 数据 ====================

const careers = [
  {
    id: 'frontend',
    title: '前端工程师',
    icon: '💻',
    salary: '15-40K',
    growth: '+25%',
    description: '构建用户界面，实现交互体验',
    skills: ['HTML/CSS', 'JavaScript', 'React', 'TypeScript'],
    duration: '4-6个月',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'backend',
    title: '后端工程师',
    icon: '⚙️',
    salary: '18-45K',
    growth: '+20%',
    description: '设计服务端架构，处理业务逻辑',
    skills: ['Python/Java', '数据库', 'API设计', '云服务'],
    duration: '5-7个月',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'data',
    title: '数据分析师',
    icon: '📊',
    salary: '12-35K',
    growth: '+30%',
    description: '分析数据洞察，支持业务决策',
    skills: ['SQL', 'Python', 'Excel', '数据可视化'],
    duration: '3-5个月',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'ai',
    title: 'AI工程师',
    icon: '🤖',
    salary: '25-60K',
    growth: '+40%',
    description: '开发智能系统，应用机器学习',
    skills: ['Python', '机器学习', '深度学习', 'NLP'],
    duration: '6-9个月',
    color: 'from-orange-500 to-red-500'
  }
];

const learningPaths: Record<string, any> = {
  frontend: {
    phases: [
      {
        id: 1,
        title: '基础入门',
        weeks: '1-4周',
        description: '掌握Web开发基础',
        topics: [
          { id: 'html', name: 'HTML5基础', hours: 15, description: '学习语义化标签、表单、多媒体元素' },
          { id: 'css', name: 'CSS3样式', hours: 20, description: '掌握Flexbox、Grid、动画、响应式设计' },
          { id: 'js-basics', name: 'JavaScript基础', hours: 25, description: '变量、函数、DOM操作、事件处理' }
        ]
      },
      {
        id: 2,
        title: '框架进阶',
        weeks: '5-10周',
        description: '学习现代前端框架',
        topics: [
          { id: 'react', name: 'React框架', hours: 40, description: '组件化开发、Hooks、状态管理' },
          { id: 'typescript', name: 'TypeScript', hours: 25, description: '类型系统、接口、泛型' },
          { id: 'tools', name: '开发工具', hours: 15, description: 'Git、Webpack、Vite、ESLint' }
        ]
      },
      {
        id: 3,
        title: '项目实战',
        weeks: '11-16周',
        description: '完成真实项目',
        topics: [
          { id: 'project1', name: '个人作品集', hours: 30, description: '设计并开发个人网站' },
          { id: 'project2', name: '电商应用', hours: 40, description: '完整的电商前端项目' },
          { id: 'interview', name: '面试准备', hours: 20, description: '算法、面试题、简历优化' }
        ]
      }
    ]
  },
  backend: {
    phases: [
      {
        id: 1,
        title: '编程基础',
        weeks: '1-4周',
        description: '掌握后端编程语言',
        topics: [
          { id: 'python', name: 'Python基础', hours: 30, description: '语法、数据结构、面向对象' },
          { id: 'sql', name: 'SQL数据库', hours: 25, description: 'SQL语法、数据库设计、索引优化' },
          { id: 'git', name: '版本控制', hours: 10, description: 'Git工作流、分支管理' }
        ]
      },
      {
        id: 2,
        title: '框架学习',
        weeks: '5-10周',
        description: '掌握后端框架',
        topics: [
          { id: 'django', name: 'Django框架', hours: 35, description: 'MVC模式、ORM、REST API' },
          { id: 'docker', name: 'Docker容器', hours: 20, description: '容器化部署、Docker Compose' },
          { id: 'redis', name: 'Redis缓存', hours: 15, description: '缓存策略、数据结构' }
        ]
      },
      {
        id: 3,
        title: '实战项目',
        weeks: '11-16周',
        description: '开发完整后端服务',
        topics: [
          { id: 'api', name: 'RESTful API', hours: 30, description: '设计并实现完整API' },
          { id: 'deploy', name: '部署上线', hours: 20, description: '云服务部署、CI/CD' },
          { id: 'optimize', name: '性能优化', hours: 25, description: '数据库优化、缓存策略' }
        ]
      }
    ]
  },
  data: {
    phases: [
      {
        id: 1,
        title: '数据基础',
        weeks: '1-3周',
        description: '掌握数据分析工具',
        topics: [
          { id: 'excel', name: 'Excel高级', hours: 20, description: '数据透视表、VLOOKUP、宏' },
          { id: 'sql-analytics', name: 'SQL分析', hours: 25, description: '聚合函数、窗口函数' },
          { id: 'stats', name: '统计学基础', hours: 30, description: '描述统计、假设检验' }
        ]
      },
      {
        id: 2,
        title: 'Python分析',
        weeks: '4-8周',
        description: '学习Python数据分析',
        topics: [
          { id: 'pandas', name: 'Pandas', hours: 30, description: '数据清洗、处理、分析' },
          { id: 'numpy', name: 'NumPy', hours: 15, description: '数值计算、数组操作' },
          { id: 'matplotlib', name: '数据可视化', hours: 20, description: 'Matplotlib、Seaborn' }
        ]
      },
      {
        id: 3,
        title: '商业分析',
        weeks: '9-12周',
        description: '完成商业分析项目',
        topics: [
          { id: 'tableau', name: 'Tableau', hours: 25, description: '商业智能可视化' },
          { id: 'ab-test', name: 'A/B测试', hours: 20, description: '实验设计、结果分析' },
          { id: 'report', name: '分析报告', hours: 15, description: '数据讲故事、报告撰写' }
        ]
      }
    ]
  },
  ai: {
    phases: [
      {
        id: 1,
        title: '数学基础',
        weeks: '1-4周',
        description: 'AI所需的数学知识',
        topics: [
          { id: 'linear-algebra', name: '线性代数', hours: 35, description: '矩阵运算、特征值分解' },
          { id: 'calculus', name: '微积分', hours: 30, description: '导数、梯度、优化' },
          { id: 'probability', name: '概率论', hours: 25, description: '概率分布、贝叶斯定理' }
        ]
      },
      {
        id: 2,
        title: '机器学习',
        weeks: '5-12周',
        description: '掌握ML算法',
        topics: [
          { id: 'sklearn', name: 'Scikit-learn', hours: 40, description: '分类、回归、聚类算法' },
          { id: 'feature', name: '特征工程', hours: 25, description: '特征提取、选择、转换' },
          { id: 'model', name: '模型评估', hours: 20, description: '交叉验证、超参调优' }
        ]
      },
      {
        id: 3,
        title: '深度学习',
        weeks: '13-20周',
        description: '神经网络与深度学习',
        topics: [
          { id: 'pytorch', name: 'PyTorch', hours: 45, description: '张量操作、自动微分' },
          { id: 'cnn', name: 'CNN', hours: 30, description: '卷积神经网络、图像识别' },
          { id: 'nlp', name: 'NLP', hours: 35, description: '文本处理、Transformer' }
        ]
      }
    ]
  }
};

// ==================== 组件 ====================

// 欢迎页面
function WelcomePage({ onNext }: { onNext: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* 头部 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full mb-6">
            <span className="text-blue-600">⚡</span>
            <span className="text-blue-800 font-medium">AI驱动的学习规划</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            让学习<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">更有方向</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            PathPilot AI 根据你的目标、水平和时间，生成个性化学习路线，帮你高效达成职业目标
          </p>
        </div>

        {/* 特性卡片 */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: '🎯', title: '精准定位', desc: '根据目标职业定制学习路径' },
            { icon: '⏰', title: '时间管理', desc: '智能分配每日学习任务' },
            { icon: '📈', title: '进度追踪', desc: '可视化学习成果和进度' }
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2 text-lg">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA按钮 */}
        <div className="text-center">
          <button
            onClick={onNext}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            开始规划学习路线
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
          <p className="mt-4 text-gray-500 text-sm">只需30秒，生成你的专属学习计划</p>
        </div>

        {/* 数据展示 */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: '学习者', value: '10,000+' },
            { label: '完成率', value: '89%' },
            { label: '平均时长', value: '3.5个月' },
            { label: '满意度', value: '4.9/5' }
          ].map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur p-4 rounded-xl text-center">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 职业选择页面
function CareerSelection({ selectedCareer, onSelect, onNext, onBack }: { 
  selectedCareer: string | null; 
  onSelect: (id: string) => void;
  onNext: () => void; 
  onBack: () => void 
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto py-12">
        {/* 进度指示器 */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step === 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {step}
              </div>
              {step < 3 && <div className="w-16 h-1 bg-gray-200 mx-2" />}
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
          选择你的目标职业
        </h2>
        <p className="text-center text-gray-600 mb-12">
          选择一个你想学习的职业方向，我们将为你定制学习路线
        </p>

        {/* 职业卡片 */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {careers.map((career) => (
            <button
              key={career.id}
              onClick={() => onSelect(career.id)}
              className={`relative p-6 rounded-2xl border-2 text-left transition-all hover:scale-[1.02] ${
                selectedCareer === career.id
                  ? 'border-blue-500 bg-blue-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
              }`}
            >
              {selectedCareer === career.id && (
                <div className="absolute top-4 right-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white">✓</span>
                </div>
              )}
              
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${career.color} flex items-center justify-center text-3xl`}>
                  {career.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{career.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{career.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {career.skills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-green-600 font-medium">💰 {career.salary}</span>
                    <span className="text-blue-600">📈 {career.growth}</span>
                    <span className="text-purple-600">⏱️ {career.duration}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* 按钮 */}
        <div className="flex justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors"
          >
            ← 返回
          </button>
          <button
            onClick={onNext}
            disabled={!selectedCareer}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all ${
              selectedCareer
                ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            下一步 →
          </button>
        </div>
      </div>
    </div>
  );
}

// 水平和时间设置
function LevelAndTimeSetup({ onComplete, onBack }: { onComplete: () => void; onBack: () => void }) {
  const [level, setLevel] = useState('beginner');
  const [hours, setHours] = useState(2);

  const levels = [
    { id: 'beginner', label: '零基础', desc: '完全没有编程经验', icon: '🌱' },
    { id: 'intermediate', label: '初级', desc: '了解基础概念，能写简单代码', icon: '🌿' },
    { id: 'advanced', label: '中级', desc: '有项目经验，能独立开发', icon: '🌳' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 p-4">
      <div className="max-w-3xl mx-auto py-12">
        {/* 进度指示器 */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step <= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {step < 2 ? '✓' : step}
              </div>
              {step < 3 && <div className={`w-16 h-1 mx-2 ${step < 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
          告诉我们你的起点
        </h2>
        <p className="text-center text-gray-600 mb-12">
          这将帮助我们为你制定更合适的学习计划
        </p>

        {/* 水平选择 */}
        <div className="mb-10">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">你的编程水平</h3>
          <div className="grid gap-4">
            {levels.map((l) => (
              <button
                key={l.id}
                onClick={() => setLevel(l.id)}
                className={`p-4 rounded-xl border-2 text-left transition-all hover:scale-[1.01] ${
                  level === l.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{l.icon}</span>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{l.label}</div>
                    <div className="text-sm text-gray-600">{l.desc}</div>
                  </div>
                  {level === l.id && (
                    <span className="text-blue-500 text-xl">✓</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 每日学习时间 */}
        <div className="mb-10">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            每日学习时间: <span className="text-blue-600">{hours}小时</span>
          </h3>
          <input
            type="range"
            min="1"
            max="8"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>1小时 (轻松)</span>
            <span>4小时 (标准)</span>
            <span>8小时 (全日制)</span>
          </div>
        </div>

        {/* 按钮 */}
        <div className="flex justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors"
          >
            ← 返回
          </button>
          <button
            onClick={onComplete}
            className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 hover:shadow-lg transition-all"
          >
            生成学习路线 🚀
          </button>
        </div>
      </div>
    </div>
  );
}

// 主仪表盘
function Dashboard({ careerId, onReset }: { careerId: string; onReset: () => void }) {
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [showTimer, setShowTimer] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [studyMinutes, setStudyMinutes] = useState(0);
  const streak = 1;

  const career = careers.find(c => c.id === careerId);
  const path = learningPaths[careerId];
  const currentPhase = path?.phases[0];

  useEffect(() => {
    let interval: any;
    if (timerActive) {
      interval = setInterval(() => {
        setTimerSeconds(s => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTopic = (topicId: string) => {
    setCompletedTopics(prev => 
      prev.includes(topicId) 
        ? prev.filter(id => id !== topicId)
        : [...prev, topicId]
    );
  };

  const handleFinishStudy = () => {
    setShowTimer(false);
    setTimerActive(false);
    if (timerSeconds > 0) {
      setStudyMinutes(prev => prev + Math.floor(timerSeconds / 60));
      setTimerSeconds(0);
    }
  };

  // 计算总进度
  const totalTopics = path?.phases.reduce((acc: number, phase: any) => acc + phase.topics.length, 0) || 0;
  const progressPercent = totalTopics > 0 ? Math.round((completedTopics.length / totalTopics) * 100) : 0;

  // 今日任务
  const todayTasks = currentPhase?.topics || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-900">PathPilot AI</h1>
              <p className="text-xs text-gray-500">{career?.title}学习路线</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={onReset}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 text-sm"
            >
              重新选择
            </button>
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-gray-600">👤</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* 欢迎区域 */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">继续你的学习之旅 🚀</h2>
              <p className="text-blue-100 mb-4">
                当前阶段: {currentPhase?.title} - {currentPhase?.description}
              </p>
              <div className="flex items-center gap-6 text-sm">
                <span className="flex items-center gap-2">
                  ⏱️ 已学习 {studyMinutes} 分钟
                </span>
                <span className="flex items-center gap-2">
                  🔥 连续 {streak} 天
                </span>
                <span className="flex items-center gap-2">
                  ⭐ {completedTopics.length * 50} 积分
                </span>
              </div>
            </div>
            
            <button
              onClick={() => setShowTimer(true)}
              className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
            >
              ▶️ 开始学习
            </button>
          </div>

          {/* 进度条 */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>总体进度</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-1000"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* 学习计时器弹窗 */}
        {showTimer && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">专注学习</h3>
              <p className="text-gray-600 mb-6">保持专注，高效学习</p>
              
              <div className="text-6xl font-mono font-bold text-blue-600 mb-8">
                {formatTime(timerSeconds)}
              </div>
              
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setTimerActive(!timerActive)}
                  className={`p-4 rounded-full ${
                    timerActive ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                  }`}
                >
                  {timerActive ? '⏸️' : '▶️'}
                </button>
                <button
                  onClick={() => {
                    setTimerSeconds(0);
                    setTimerActive(false);
                  }}
                  className="p-4 rounded-full bg-gray-100 text-gray-600"
                >
                  🔄
                </button>
              </div>
              
              <button
                onClick={handleFinishStudy}
                className="mt-6 w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                完成学习
              </button>
            </div>
          </div>
        )}

        {/* 统计卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: '今日学习', value: `${Math.floor(studyMinutes / 60)}h ${studyMinutes % 60}m`, color: 'bg-blue-100 text-blue-600' },
            { label: '完成任务', value: `${completedTopics.length}/${totalTopics}`, color: 'bg-green-100 text-green-600' },
            { label: '连续天数', value: `${streak}天`, color: 'bg-orange-100 text-orange-600' },
            { label: '获得积分', value: (completedTopics.length * 50).toString(), color: 'bg-purple-100 text-purple-600' }
          ].map((stat, index) => (
            <div key={index} className="bg-white p-4 rounded-xl border border-gray-100">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${stat.color}`}>
                {index === 0 ? '⏱️' : index === 1 ? '✅' : index === 2 ? '🔥' : '⭐'}
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* 主要内容区域 */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* 左侧：今日任务 */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">今日任务</h3>
                <span className="text-sm text-gray-500">
                  {todayTasks.filter((t: any) => completedTopics.includes(t.id)).length}/{todayTasks.length} 完成
                </span>
              </div>
              
              <div className="space-y-4">
                {todayTasks.map((task: any, index: number) => {
                  const isDone = completedTopics.includes(task.id);
                  return (
                    <div
                      key={task.id}
                      onClick={() => toggleTopic(task.id)}
                      className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                        isDone 
                          ? 'bg-green-50 border border-green-200' 
                          : 'bg-gray-50 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isDone ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'
                      }`}>
                        {isDone ? '✓' : (index + 1)}
                      </div>
                      <div className="flex-1">
                        <div className={`font-medium ${isDone ? 'text-green-800 line-through' : 'text-gray-900'}`}>
                          {task.name}
                        </div>
                        <div className="text-sm text-gray-600">{task.description}</div>
                      </div>
                      <span className="text-sm text-gray-500">{task.hours}h</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 学习路线预览 */}
            <div className="mt-8 bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">学习路线</h3>
              
              <div className="space-y-6">
                {path?.phases.map((phase: any, phaseIndex: number) => (
                  <div key={phase.id} className="relative">
                    {/* 连接线 */}
                    {phaseIndex < path.phases.length - 1 && (
                      <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gray-200" />
                    )}
                    
                    <div className="flex gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                        phaseIndex === 0
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {phaseIndex + 1}
                      </div>
                      
                      <div className={`flex-1 p-4 rounded-xl ${
                        phaseIndex === 0 ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{phase.title}</h4>
                          <span className="text-sm text-gray-500">{phase.weeks}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{phase.description}</p>
                        
                        <div className="flex flex-wrap gap-2">
                          {phase.topics.map((topic: any) => (
                            <span
                              key={topic.id}
                              className={`px-3 py-1 rounded-full text-xs ${
                                completedTopics.includes(topic.id)
                                  ? 'bg-green-100 text-green-800'
                                  : phaseIndex === 0
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {topic.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 右侧：快速操作 */}
          <div className="space-y-6">
            {/* 当前任务 */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">当前任务</h3>
              {currentPhase?.topics[0] && (
                <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                  <div className="text-sm text-blue-600 mb-1">正在学习</div>
                  <div className="font-semibold text-gray-900 mb-2">
                    {currentPhase.topics[0].name}
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    {currentPhase.topics[0].description}
                  </p>
                  <button
                    onClick={() => setShowTimer(true)}
                    className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    开始学习
                  </button>
                </div>
              )}
            </div>

            {/* 学习资源 */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">推荐资源</h3>
              <div className="space-y-3">
                {[
                  { title: 'MDN Web Docs', type: '文档', icon: '📚', url: 'https://developer.mozilla.org/zh-CN/' },
                  { title: 'freeCodeCamp', type: '课程', icon: '🎓', url: 'https://www.freecodecamp.org/chinese/' },
                  { title: 'LeetCode', type: '练习', icon: '💻', url: 'https://leetcode.cn/' },
                  { title: 'GitHub', type: '代码库', icon: '🐱', url: 'https://github.com/' }
                ].map((resource, index) => (
                  <a
                    key={index}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 hover:border-blue-200 border border-transparent transition-all cursor-pointer group"
                  >
                    <span className="text-2xl">{resource.icon}</span>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm group-hover:text-blue-600">{resource.title}</div>
                      <div className="text-xs text-gray-500">{resource.type}</div>
                    </div>
                    <span className="text-gray-400 group-hover:text-blue-500">↗</span>
                  </a>
                ))}
              </div>
            </div>

            {/* 成就 */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">成就</h3>
              <div className="space-y-3">
                {[
                  { name: '初学者', desc: '完成第一个任务', icon: '🌱', unlocked: completedTopics.length >= 1 },
                  { name: '坚持者', desc: '连续学习3天', icon: '🔥', unlocked: streak >= 3 },
                  { name: '探索者', desc: '完成5个任务', icon: '🗺️', unlocked: completedTopics.length >= 5 }
                ].map((achievement, index) => (
                  <div key={index} className={`flex items-center gap-3 p-3 rounded-lg ${
                    achievement.unlocked ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50 opacity-60'
                  }`}>
                    <span className="text-2xl">{achievement.icon}</span>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">{achievement.name}</div>
                      <div className="text-xs text-gray-600">{achievement.desc}</div>
                    </div>
                    {achievement.unlocked && (
                      <span className="text-green-500">✓</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== 主应用 ====================

function App() {
  const [step, setStep] = useState(0); // 0: 欢迎, 1: 选职业, 2: 选水平, 3: 仪表盘
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);

  switch (step) {
    case 0:
      return <WelcomePage onNext={() => setStep(1)} />;
    case 1:
      return (
        <CareerSelection
          selectedCareer={selectedCareer}
          onSelect={setSelectedCareer}
          onNext={() => setStep(2)}
          onBack={() => setStep(0)}
        />
      );
    case 2:
      return (
        <LevelAndTimeSetup
          onComplete={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      );
    case 3:
      return (
        <Dashboard 
          careerId={selectedCareer || 'frontend'} 
          onReset={() => {
            setStep(0);
            setSelectedCareer(null);
          }}
        />
      );
    default:
      return <WelcomePage onNext={() => setStep(1)} />;
  }
}

export default App;