import { create } from 'zustand';
import type { AppState, UserInput, LearningPath, DailyTask, QuizResult, ChatMessage, Achievement, LearningStats } from '../types';

// 模拟数据生成函数
const generateMockLearningPath = (input: UserInput): LearningPath => {
  const careerPaths: Record<string, any> = {
    'frontend': {
      title: '前端工程师学习路线',
      description: '从零基础到高级前端工程师的完整学习路径',
      totalWeeks: 24,
      phases: [
        {
          id: 'phase-1',
          title: '基础阶段',
          description: '掌握前端开发基础技能',
          weekStart: 1,
          weekEnd: 8,
          topics: [
            { id: 'html', title: 'HTML5基础', description: '学习HTML5标签、语义化、表单等', estimatedHours: 20, resources: [], completed: false },
            { id: 'css', title: 'CSS3基础', description: '学习CSS3选择器、布局、动画等', estimatedHours: 30, resources: [], completed: false },
            { id: 'js', title: 'JavaScript基础', description: '学习JavaScript语法、DOM操作、事件处理', estimatedHours: 40, resources: [], completed: false },
          ],
          quiz: { id: 'quiz-1', title: '基础阶段测验', questions: [], passingScore: 70 }
        },
        {
          id: 'phase-2',
          title: '进阶阶段',
          description: '掌握现代前端框架和工具',
          weekStart: 9,
          weekEnd: 16,
          topics: [
            { id: 'react', title: 'React框架', description: '学习React组件、状态管理、Hooks', estimatedHours: 50, resources: [], completed: false },
            { id: 'typescript', title: 'TypeScript', description: '学习TypeScript类型系统、接口、泛型', estimatedHours: 30, resources: [], completed: false },
            { id: 'build-tools', title: '构建工具', description: '学习Webpack、Vite等构建工具', estimatedHours: 20, resources: [], completed: false },
          ],
          quiz: { id: 'quiz-2', title: '进阶阶段测验', questions: [], passingScore: 75 }
        },
        {
          id: 'phase-3',
          title: '高级阶段',
          description: '掌握高级前端技术和工程化',
          weekStart: 17,
          weekEnd: 24,
          topics: [
            { id: 'performance', title: '性能优化', description: '学习前端性能优化策略和工具', estimatedHours: 25, resources: [], completed: false },
            { id: 'testing', title: '测试', description: '学习单元测试、集成测试、E2E测试', estimatedHours: 25, resources: [], completed: false },
            { id: 'architecture', title: '架构设计', description: '学习前端架构设计、微前端等', estimatedHours: 30, resources: [], completed: false },
          ],
          quiz: { id: 'quiz-3', title: '高级阶段测验', questions: [], passingScore: 80 }
        }
      ],
      skills: [
        { id: 'html', name: 'HTML5', category: '基础', level: 0, prerequisites: [] },
        { id: 'css', name: 'CSS3', category: '基础', level: 0, prerequisites: ['html'] },
        { id: 'js', name: 'JavaScript', category: '基础', level: 0, prerequisites: ['html'] },
        { id: 'react', name: 'React', category: '框架', level: 0, prerequisites: ['js'] },
        { id: 'ts', name: 'TypeScript', category: '语言', level: 0, prerequisites: ['js'] },
        { id: 'node', name: 'Node.js', category: '后端', level: 0, prerequisites: ['js'] },
      ]
    },
    'backend': {
      title: '后端工程师学习路线',
      description: '从零基础到高级后端工程师的完整学习路径',
      totalWeeks: 20,
      phases: [
        {
          id: 'phase-1',
          title: '基础阶段',
          description: '掌握后端开发基础技能',
          weekStart: 1,
          weekEnd: 6,
          topics: [
            { id: 'python', title: 'Python基础', description: '学习Python语法、数据结构、面向对象', estimatedHours: 40, resources: [], completed: false },
            { id: 'sql', title: 'SQL数据库', description: '学习SQL语法、数据库设计、索引优化', estimatedHours: 30, resources: [], completed: false },
            { id: 'git', title: 'Git版本控制', description: '学习Git基本操作、分支管理、协作开发', estimatedHours: 15, resources: [], completed: false },
          ],
          quiz: { id: 'quiz-1', title: '基础阶段测验', questions: [], passingScore: 70 }
        },
        {
          id: 'phase-2',
          title: '进阶阶段',
          description: '掌握后端框架和架构',
          weekStart: 7,
          weekEnd: 14,
          topics: [
            { id: 'django', title: 'Django框架', description: '学习Django MVC、ORM、REST API', estimatedHours: 40, resources: [], completed: false },
            { id: 'docker', title: 'Docker容器化', description: '学习Docker容器化部署和管理', estimatedHours: 25, resources: [], completed: false },
            { id: 'redis', title: 'Redis缓存', description: '学习Redis数据结构、缓存策略', estimatedHours: 20, resources: [], completed: false },
          ],
          quiz: { id: 'quiz-2', title: '进阶阶段测验', questions: [], passingScore: 75 }
        }
      ],
      skills: [
        { id: 'python', name: 'Python', category: '语言', level: 0, prerequisites: [] },
        { id: 'sql', name: 'SQL', category: '数据库', level: 0, prerequisites: [] },
        { id: 'django', name: 'Django', category: '框架', level: 0, prerequisites: ['python'] },
        { id: 'docker', name: 'Docker', category: 'DevOps', level: 0, prerequisites: [] },
      ]
    },
    'data-analyst': {
      title: '数据分析师学习路线',
      description: '从零基础到专业数据分析师的完整学习路径',
      totalWeeks: 16,
      phases: [
        {
          id: 'phase-1',
          title: '基础阶段',
          description: '掌握数据分析基础技能',
          weekStart: 1,
          weekEnd: 6,
          topics: [
            { id: 'excel', title: 'Excel高级功能', description: '学习Excel数据透视表、VLOOKUP、宏', estimatedHours: 25, resources: [], completed: false },
            { id: 'sql-analytics', title: 'SQL数据分析', description: '学习SQL聚合、窗口函数、复杂查询', estimatedHours: 30, resources: [], completed: false },
            { id: 'statistics', title: '统计学基础', description: '学习描述统计、推断统计、假设检验', estimatedHours: 35, resources: [], completed: false },
          ],
          quiz: { id: 'quiz-1', title: '基础阶段测验', questions: [], passingScore: 70 }
        }
      ],
      skills: [
        { id: 'excel', name: 'Excel', category: '工具', level: 0, prerequisites: [] },
        { id: 'sql', name: 'SQL', category: '数据库', level: 0, prerequisites: [] },
        { id: 'python', name: 'Python', category: '编程', level: 0, prerequisites: [] },
        { id: 'tableau', name: 'Tableau', category: '可视化', level: 0, prerequisites: ['statistics'] },
      ]
    },
    'ai-engineer': {
      title: 'AI工程师学习路线',
      description: '从零基础到AI工程师的完整学习路径',
      totalWeeks: 28,
      phases: [
        {
          id: 'phase-1',
          title: '数学基础',
          description: '掌握AI所需的数学知识',
          weekStart: 1,
          weekEnd: 8,
          topics: [
            { id: 'linear-algebra', title: '线性代数', description: '学习矩阵运算、特征值、向量空间', estimatedHours: 40, resources: [], completed: false },
            { id: 'calculus', title: '微积分', description: '学习导数、积分、多元微积分', estimatedHours: 35, resources: [], completed: false },
            { id: 'probability', title: '概率论', description: '学习概率分布、贝叶斯定理、统计推断', estimatedHours: 30, resources: [], completed: false },
          ],
          quiz: { id: 'quiz-1', title: '数学基础测验', questions: [], passingScore: 70 }
        }
      ],
      skills: [
        { id: 'python', name: 'Python', category: '编程', level: 0, prerequisites: [] },
        { id: 'math', name: '数学基础', category: '理论', level: 0, prerequisites: [] },
        { id: 'ml', name: '机器学习', category: 'AI', level: 0, prerequisites: ['python', 'math'] },
        { id: 'dl', name: '深度学习', category: 'AI', level: 0, prerequisites: ['ml'] },
      ]
    }
  };

  const careerKey = input.targetCareer.toLowerCase().replace(/\s+/g, '-');
  const pathData = careerPaths[careerKey] || careerPaths['frontend'];

  return {
    id: `path-${Date.now()}`,
    career: input.targetCareer,
    ...pathData,
  };
};

// 生成每日任务
const generateDailyTasks = (path: LearningPath, dailyHours: number): DailyTask[] => {
  const tasks: DailyTask[] = [];
  const today = new Date();
  
  // 为接下来的7天生成任务
  for (let day = 0; day < 7; day++) {
    const date = new Date(today);
    date.setDate(date.getDate() + day);
    const dateStr = date.toISOString().split('T')[0];
    
    // 每天分配2-3个任务
    const tasksPerDay = Math.min(3, Math.ceil(dailyHours / 1.5));
    
    for (let i = 0; i < tasksPerDay; i++) {
      const phase = path.phases[0]; // 简化：只使用第一阶段
      if (phase && phase.topics[i]) {
        const topic = phase.topics[i];
        tasks.push({
          id: `task-${dateStr}-${i}`,
          date: dateStr,
          topicId: topic.id,
          title: `学习${topic.title}`,
          description: topic.description,
          estimatedMinutes: Math.round((dailyHours * 60) / tasksPerDay),
          completed: false,
        });
      }
    }
  }
  
  return tasks;
};

// 生成成就数据
const generateAchievements = (): Achievement[] => {
  return [
    { id: 'first-day', title: '初学者', description: '完成第一天的学习', icon: '🌱', condition: 'completeFirstDay', unlocked: false, rarity: 'common' },
    { id: 'week-streak', title: '坚持一周', description: '连续学习7天', icon: '🔥', condition: 'weekStreak', unlocked: false, rarity: 'rare' },
    { id: 'quiz-master', title: '测验大师', description: '在测验中获得90分以上', icon: '🏆', condition: 'quizMaster', unlocked: false, rarity: 'epic' },
    { id: 'speed-learner', title: '快速学习者', description: '在一半时间内完成学习路线', icon: '⚡', condition: 'speedLearner', unlocked: false, rarity: 'legendary' },
    { id: 'topic-explorer', title: '知识探索者', description: '完成10个不同主题', icon: '🗺️', condition: 'topicExplorer', unlocked: false, rarity: 'rare' },
    { id: 'consistent', title: '持之以恒', description: '连续学习30天', icon: '📅', condition: 'consistent', unlocked: false, rarity: 'epic' },
    { id: 'perfectionist', title: '完美主义者', description: '所有测验都获得满分', icon: '💯', condition: 'perfectionist', unlocked: false, rarity: 'legendary' },
    { id: 'early-bird', title: '早起鸟', description: '在早上6点前开始学习', icon: '🐦', condition: 'earlyBird', unlocked: false, rarity: 'common' },
  ];
};

// 初始统计状态
const initialStats: LearningStats = {
  totalDays: 0,
  completedDays: 0,
  totalHours: 0,
  completedHours: 0,
  currentStreak: 0,
  longestStreak: 0,
  weeklyProgress: [],
  skillProgress: [],
};

export const useStore = create<AppState>((set, get) => ({
  // 初始状态
  userInput: null,
  learningPath: null,
  dailyTasks: [],
  completedTopics: [],
  quizResults: [],
  stats: initialStats,
  achievements: generateAchievements(),
  currentView: 'dashboard',
  sidebarOpen: true,
  chatMessages: [
    {
      id: 'welcome',
      role: 'assistant',
      content: '你好！我是你的AI学习导师。我可以帮助你解答学习中的问题，提供学习建议，或者讨论技术话题。有什么我可以帮助你的吗？',
      timestamp: new Date().toISOString(),
    }
  ],

  // 操作
  setUserInput: (input: UserInput) => {
    set({ userInput: input });
  },

  generateLearningPath: () => {
    const { userInput } = get();
    if (!userInput) return;

    const path = generateMockLearningPath(userInput);
    const tasks = generateDailyTasks(path, userInput.dailyHours);

    set({
      learningPath: path,
      dailyTasks: tasks,
      stats: {
        ...initialStats,
        totalDays: path.totalWeeks * 7,
        totalHours: path.phases.reduce((total, phase) => 
          total + phase.topics.reduce((sum, topic) => sum + topic.estimatedHours, 0), 0),
      },
    });
  },

  completeTopic: (topicId: string) => {
    const { completedTopics } = get();
    if (!completedTopics.includes(topicId)) {
      set({ completedTopics: [...completedTopics, topicId] });
      get().updateStats();
      get().checkAchievements();
    }
  },

  completeDailyTask: (taskId: string) => {
    const { dailyTasks } = get();
    const updatedTasks = dailyTasks.map(task => 
      task.id === taskId ? { ...task, completed: true } : task
    );
    set({ dailyTasks: updatedTasks });
    get().updateStats();
    get().checkAchievements();
  },

  addQuizResult: (result: QuizResult) => {
    const { quizResults } = get();
    set({ quizResults: [...quizResults, result] });
    get().updateStats();
    get().checkAchievements();
  },

  addChatMessage: (message: ChatMessage) => {
    const { chatMessages } = get();
    set({ chatMessages: [...chatMessages, message] });
  },

  setCurrentView: (view) => set({ currentView: view }),
  
  toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),

  updateStats: () => {
    const { dailyTasks, completedTopics, stats } = get();
    
    const completedDays = new Set(dailyTasks.filter(t => t.completed).map(t => t.date)).size;
    const completedHours = completedTopics.length * 5; // 简化计算
    
    // 计算连续学习天数
    const today = new Date();
    let currentStreak = 0;
    let date = new Date(today);
    
    while (true) {
      const dateStr = date.toISOString().split('T')[0];
      const dayTasks = dailyTasks.filter(t => t.date === dateStr);
      const allCompleted = dayTasks.length > 0 && dayTasks.every(t => t.completed);
      
      if (allCompleted) {
        currentStreak++;
        date.setDate(date.getDate() - 1);
      } else {
        break;
      }
    }

    set({
      stats: {
        ...stats,
        completedDays,
        completedHours,
        currentStreak,
        longestStreak: Math.max(stats.longestStreak, currentStreak),
      },
    });
  },

  checkAchievements: () => {
    const { achievements, dailyTasks, quizResults, stats } = get();
    const updatedAchievements = [...achievements];
    
    // 检查第一个成就：完成第一天
    const firstDayAchievement = updatedAchievements.find(a => a.id === 'first-day');
    if (firstDayAchievement && !firstDayAchievement.unlocked) {
      const today = new Date().toISOString().split('T')[0];
      const todayTasks = dailyTasks.filter(t => t.date === today);
      if (todayTasks.length > 0 && todayTasks.every(t => t.completed)) {
        firstDayAchievement.unlocked = true;
        firstDayAchievement.unlockedAt = new Date().toISOString();
      }
    }
    
    // 检查连续学习成就
    const weekStreakAchievement = updatedAchievements.find(a => a.id === 'week-streak');
    if (weekStreakAchievement && !weekStreakAchievement.unlocked && stats.currentStreak >= 7) {
      weekStreakAchievement.unlocked = true;
      weekStreakAchievement.unlockedAt = new Date().toISOString();
    }
    
    // 检查测验大师成就
    const quizMasterAchievement = updatedAchievements.find(a => a.id === 'quiz-master');
    if (quizMasterAchievement && !quizMasterAchievement.unlocked) {
      const hasHighScore = quizResults.some(r => (r.score / r.totalQuestions) >= 0.9);
      if (hasHighScore) {
        quizMasterAchievement.unlocked = true;
        quizMasterAchievement.unlockedAt = new Date().toISOString();
      }
    }
    
    set({ achievements: updatedAchievements });
  },
}));