// 用户输入类型
export interface UserInput {
  targetCareer: string;
  currentLevel: 'beginner' | 'intermediate' | 'advanced';
  dailyHours: number;
  targetDate: string; // YYYY-MM-DD format
}

// 学习路线类型
export interface LearningPath {
  id: string;
  career: string;
  title: string;
  description: string;
  totalWeeks: number;
  phases: Phase[];
  skills: Skill[];
}

// 阶段类型
export interface Phase {
  id: string;
  title: string;
  description: string;
  weekStart: number;
  weekEnd: number;
  topics: Topic[];
  quiz: Quiz;
}

// 主题类型
export interface Topic {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  resources: Resource[];
  completed: boolean;
}

// 资源类型
export interface Resource {
  id: string;
  title: string;
  type: 'video' | 'article' | 'documentation' | 'exercise' | 'project';
  url: string;
  duration?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

// 技能类型
export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number; // 0-100
  prerequisites: string[];
}

// 测验类型
export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
  passingScore: number;
}

// 问题类型
export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// 每日任务类型
export interface DailyTask {
  id: string;
  date: string;
  topicId: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  completed: boolean;
  notes?: string;
}

// 学习统计类型
export interface LearningStats {
  totalDays: number;
  completedDays: number;
  totalHours: number;
  completedHours: number;
  currentStreak: number;
  longestStreak: number;
  weeklyProgress: WeeklyProgress[];
  skillProgress: SkillProgress[];
}

// 每周进度类型
export interface WeeklyProgress {
  week: number;
  startDate: string;
  endDate: string;
  completedTopics: number;
  totalTopics: number;
  hoursSpent: number;
}

// 技能进度类型
export interface SkillProgress {
  skillId: string;
  skillName: string;
  currentLevel: number;
  targetLevel: number;
  progress: number; // 0-100
}

// 成就类型
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: string;
  unlocked: boolean;
  unlockedAt?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

// AI导师消息类型
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

// 应用状态类型
export interface AppState {
  // 用户数据
  userInput: UserInput | null;
  learningPath: LearningPath | null;
  
  // 进度数据
  dailyTasks: DailyTask[];
  completedTopics: string[];
  quizResults: QuizResult[];
  
  // 统计数据
  stats: LearningStats;
  
  // 成就数据
  achievements: Achievement[];
  
  // UI状态
  currentView: 'dashboard' | 'knowledge-map' | 'daily-tasks' | 'stats' | 'quiz' | 'chat' | 'resources' | 'achievements';
  sidebarOpen: boolean;
  chatMessages: ChatMessage[];
  
  // 操作
  setUserInput: (input: UserInput) => void;
  generateLearningPath: () => void;
  completeTopic: (topicId: string) => void;
  completeDailyTask: (taskId: string) => void;
  addQuizResult: (result: QuizResult) => void;
  addChatMessage: (message: ChatMessage) => void;
  setCurrentView: (view: AppState['currentView']) => void;
  toggleSidebar: () => void;
  updateStats: () => void;
  checkAchievements: () => void;
}

// 测验结果类型
export interface QuizResult {
  quizId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  completedAt: string;
  timeSpent: number; // in seconds
}

// 职业数据类型
export interface CareerData {
  id: string;
  title: string;
  description: string;
  icon: string;
  averageSalary: string;
  growthRate: string;
  requiredSkills: string[];
  learningPathId: string;
}

// 知识地图节点类型
export interface KnowledgeNode {
  id: string;
  label: string;
  x: number;
  y: number;
  completed: boolean;
  locked: boolean;
  dependencies: string[];
}

// 资源推荐类型
export interface ResourceRecommendation {
  id: string;
  title: string;
  description: string;
  type: 'course' | 'book' | 'tutorial' | 'practice';
  provider: string;
  url: string;
  rating: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  relevanceScore: number;
}