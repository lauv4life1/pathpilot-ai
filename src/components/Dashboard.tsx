import React from 'react';
import { useStore } from '../store';
import { FiCalendar, FiClock, FiTarget, FiTrendingUp, FiCheckCircle, FiAward, FiBookOpen, FiArrowRight } from 'react-icons/fi';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const Dashboard: React.FC = () => {
  const { learningPath, dailyTasks, stats, achievements } = useStore();

  // 模拟学习进度数据
  const progressData = [
    { day: '周一', hours: 2.5, completed: 3 },
    { day: '周二', hours: 3.0, completed: 4 },
    { day: '周三', hours: 2.0, completed: 2 },
    { day: '周四', hours: 3.5, completed: 5 },
    { day: '周五', hours: 2.5, completed: 3 },
    { day: '周六', hours: 4.0, completed: 6 },
    { day: '周日', hours: 3.0, completed: 4 },
  ];

  // 今日任务
  const today = new Date().toISOString().split('T')[0];
  const todayTasks = dailyTasks.filter(task => task.date === today);
  const completedTodayTasks = todayTasks.filter(task => task.completed);

  // 最近解锁的成就
  const recentAchievements = achievements
    .filter(a => a.unlocked)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* 欢迎区域 - Apple风格 */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">欢迎回来！</h1>
            <p className="text-blue-100 text-lg">
              {learningPath ? `继续你的${learningPath.title}学习之旅` : '开始你的学习之旅'}
            </p>
            <div className="mt-4 flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <FiCalendar size={20} />
                <span>今日: {todayTasks.length} 个任务</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiClock size={20} />
                <span>已学习: {stats.completedHours} 小时</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiTarget size={20} />
                <span>连续: {stats.currentStreak} 天</span>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
              <div className="w-24 h-24 bg-white/30 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold">{Math.round((stats.completedHours / stats.totalHours) * 100)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 统计卡片 - Linear风格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-linear border border-gray-100 hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">总学习时长</p>
              <p className="text-2xl font-bold text-gray-800">{stats.totalHours} 小时</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FiClock className="text-blue-500" size={24} />
            </div>
          </div>
          <div className="mt-4">
            <div className="apple-progress">
              <div 
                className="apple-progress-bar" 
                style={{ width: `${(stats.completedHours / stats.totalHours) * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              已完成 {stats.completedHours} 小时 ({Math.round((stats.completedHours / stats.totalHours) * 100)}%)
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-linear border border-gray-100 hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">今日任务</p>
              <p className="text-2xl font-bold text-gray-800">{completedTodayTasks.length}/{todayTasks.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FiCheckCircle className="text-green-500" size={24} />
            </div>
          </div>
          <div className="mt-4">
            <div className="apple-progress">
              <div 
                className="apple-progress-bar" 
                style={{ width: `${todayTasks.length > 0 ? (completedTodayTasks.length / todayTasks.length) * 100 : 0}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {todayTasks.length > 0 ? `完成率 ${Math.round((completedTodayTasks.length / todayTasks.length) * 100)}%` : '今日无任务'}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-linear border border-gray-100 hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">连续学习</p>
              <p className="text-2xl font-bold text-gray-800">{stats.currentStreak} 天</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FiTrendingUp className="text-orange-500" size={24} />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-500">
              最长连续: {stats.longestStreak} 天
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-linear border border-gray-100 hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">解锁成就</p>
              <p className="text-2xl font-bold text-gray-800">{achievements.filter(a => a.unlocked).length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FiAward className="text-purple-500" size={24} />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-500">
              共 {achievements.length} 个成就
            </p>
          </div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 学习进度图表 - Notion风格 */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-linear border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">本周学习进度</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="hours" 
                  stroke="#3b82f6" 
                  fill="#93c5fd" 
                  fillOpacity={0.3}
                  name="学习时长(小时)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 今日任务列表 - Linear风格 */}
        <div className="bg-white rounded-xl p-6 shadow-linear border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">今日任务</h3>
          <div className="space-y-3">
            {todayTasks.length > 0 ? (
              todayTasks.map((task) => (
                <div 
                  key={task.id}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                    task.completed ? 'bg-green-50' : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    task.completed ? 'bg-green-500' : 'bg-gray-300'
                  }`}>
                    {task.completed && <FiCheckCircle className="text-white" size={14} />}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${task.completed ? 'text-green-800 line-through' : 'text-gray-800'}`}>
                      {task.title}
                    </p>
                    <p className="text-sm text-gray-500">{task.estimatedMinutes} 分钟</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FiCalendar size={48} className="mx-auto mb-4 opacity-50" />
                <p>今日暂无任务</p>
                <p className="text-sm">开始学习后，任务将在这里显示</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 学习路线预览 - Apple风格 */}
      {learningPath && (
        <div className="bg-white rounded-xl p-6 shadow-linear border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">学习路线预览</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {learningPath.phases.map((phase, index) => (
              <div key={phase.id} className="border border-gray-200 rounded-lg p-4 hover-lift">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">{index + 1}</span>
                  </div>
                  <h4 className="font-medium text-gray-800">{phase.title}</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">{phase.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">第 {phase.weekStart}-{phase.weekEnd} 周</span>
                  <span className="text-blue-600 font-medium">{phase.topics.length} 个主题</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 最近成就 - Notion风格 */}
      {recentAchievements.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-linear border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">最近解锁的成就</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentAchievements.map((achievement) => (
              <div key={achievement.id} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                <div className="text-2xl">{achievement.icon}</div>
                <div>
                  <p className="font-medium text-gray-800">{achievement.title}</p>
                  <p className="text-sm text-gray-500">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 快速操作 - Linear风格 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white cursor-pointer hover-lift">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FiBookOpen size={24} />
              <div>
                <h4 className="font-semibold">开始今日学习</h4>
                <p className="text-green-100 text-sm">继续你的学习计划</p>
              </div>
            </div>
            <FiArrowRight size={20} />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white cursor-pointer hover-lift">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FiCheckCircle size={24} />
              <div>
                <h4 className="font-semibold">参加阶段测验</h4>
                <p className="text-purple-100 text-sm">测试你的知识掌握</p>
              </div>
            </div>
            <FiArrowRight size={20} />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white cursor-pointer hover-lift">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FiAward size={24} />
              <div>
                <h4 className="font-semibold">查看成就</h4>
                <p className="text-orange-100 text-sm">解锁更多学习成就</p>
              </div>
            </div>
            <FiArrowRight size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;