import React, { useState } from 'react';
import { useStore } from '../store';
import { 
  FiClock, 
  FiTrendingUp, 
  FiTarget, 
  FiAward, 
  FiBookOpen,
  FiActivity
} from 'react-icons/fi';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';

const LearningStats: React.FC = () => {
  const { stats, learningPath, completedTopics } = useStore();
  const [timeRange, setTimeRange] = useState('week');

  // 模拟学习数据
  const weeklyData = [
    { name: '周一', hours: 2.5, tasks: 3, efficiency: 85 },
    { name: '周二', hours: 3.0, tasks: 4, efficiency: 90 },
    { name: '周三', hours: 2.0, tasks: 2, efficiency: 75 },
    { name: '周四', hours: 3.5, tasks: 5, efficiency: 95 },
    { name: '周五', hours: 2.5, tasks: 3, efficiency: 80 },
    { name: '周六', hours: 4.0, tasks: 6, efficiency: 88 },
    { name: '周日', hours: 3.0, tasks: 4, efficiency: 82 },
  ];

  const monthlyData = [
    { name: '第1周', hours: 15, tasks: 5, efficiency: 80 },
    { name: '第2周', hours: 18, tasks: 6, efficiency: 85 },
    { name: '第3周', hours: 20, tasks: 7, efficiency: 90 },
    { name: '第4周', hours: 22, tasks: 8, efficiency: 88 },
    { name: '第5周', hours: 19, tasks: 6, efficiency: 82 },
    { name: '第6周', hours: 25, tasks: 9, efficiency: 92 },
    { name: '第7周', hours: 21, tasks: 7, efficiency: 87 },
    { name: '第8周', hours: 23, tasks: 8, efficiency: 91 },
  ];

  const skillDistribution = [
    { name: 'HTML/CSS', value: 30, color: '#3b82f6' },
    { name: 'JavaScript', value: 25, color: '#8b5cf6' },
    { name: 'React', value: 20, color: '#10b981' },
    { name: 'TypeScript', value: 15, color: '#f59e0b' },
    { name: 'Node.js', value: 10, color: '#ef4444' },
  ];

  const learningPatterns = [
    { time: '早上 6-9点', efficiency: 95, hours: 2.5 },
    { time: '上午 9-12点', efficiency: 85, hours: 3.0 },
    { time: '下午 1-3点', efficiency: 70, hours: 2.0 },
    { time: '下午 3-6点', efficiency: 80, hours: 3.0 },
    { time: '晚上 7-10点', efficiency: 90, hours: 3.0 },
  ];

  // 计算统计数据
  const totalTasks = weeklyData.reduce((sum, day) => sum + day.tasks, 0);
  const avgEfficiency = Math.round(weeklyData.reduce((sum, day) => sum + day.efficiency, 0) / weeklyData.length);

  return (
    <div className="space-y-6">
      {/* 时间范围选择 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">学习统计</h2>
          <p className="text-gray-500">分析你的学习数据和进度</p>
        </div>
        <div className="flex space-x-2">
          {['week', 'month', 'quarter'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                timeRange === range
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {range === 'week' ? '本周' : range === 'month' ? '本月' : '本季度'}
            </button>
          ))}
        </div>
      </div>

      {/* 核心指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">总学习时长</p>
              <p className="text-3xl font-bold text-gray-800">{stats.totalHours}h</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <FiClock className="text-blue-500" size={24} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <FiTrendingUp className="text-green-500 mr-1" size={14} />
            <span className="text-green-600">+12%</span>
            <span className="text-gray-500 ml-1">较上周</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">完成任务</p>
              <p className="text-3xl font-bold text-gray-800">{totalTasks}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <FiTarget className="text-green-500" size={24} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <FiTrendingUp className="text-green-500 mr-1" size={14} />
            <span className="text-green-600">+8%</span>
            <span className="text-gray-500 ml-1">较上周</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">学习效率</p>
              <p className="text-3xl font-bold text-gray-800">{avgEfficiency}%</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <FiActivity className="text-purple-500" size={24} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <FiTrendingUp className="text-green-500 mr-1" size={14} />
            <span className="text-green-600">+5%</span>
            <span className="text-gray-500 ml-1">较上周</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">连续天数</p>
              <p className="text-3xl font-bold text-gray-800">{stats.currentStreak}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <FiAward className="text-orange-500" size={24} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-gray-500">最长连续: {stats.longestStreak} 天</span>
          </div>
        </div>
      </div>

      {/* 学习时间图表 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">学习时间趋势</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeRange === 'week' ? weeklyData : monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#9ca3af" />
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

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">任务完成情况</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeRange === 'week' ? weeklyData : monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar 
                  dataKey="tasks" 
                  fill="#10b981" 
                  radius={[4, 4, 0, 0]}
                  name="完成任务数"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 技能分布和学习模式 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">技能分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={skillDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {skillDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                  formatter={(value: any) => [`${value}%`, '占比']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {skillDistribution.map((skill, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: skill.color }}
                />
                <span className="text-sm text-gray-600">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">学习效率分析</h3>
          <div className="space-y-4">
            {learningPatterns.map((pattern, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-24 text-sm text-gray-600">{pattern.time}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-500">效率 {pattern.efficiency}%</span>
                    <span className="text-sm text-gray-500">{pattern.hours}小时</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      style={{ width: `${pattern.efficiency}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <FiActivity className="text-blue-500" size={20} />
              <span className="font-medium text-blue-800">学习建议</span>
            </div>
            <p className="text-sm text-blue-600 mt-2">
              根据你的学习模式分析，你在早上和晚上的学习效率最高。建议将重要和困难的学习内容安排在这些时间段。
            </p>
          </div>
        </div>
      </div>

      {/* 学习进度详情 */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">学习进度详情</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FiBookOpen className="text-blue-500" size={32} />
            </div>
            <h4 className="font-semibold text-gray-800">已完成主题</h4>
            <p className="text-3xl font-bold text-blue-600 mt-2">{completedTopics.length}</p>
            <p className="text-sm text-gray-500 mt-1">
              {learningPath ? `共 ${learningPath.phases.reduce((sum, phase) => sum + phase.topics.length, 0)} 个主题` : '加载中...'}
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FiTarget className="text-green-500" size={32} />
            </div>
            <h4 className="font-semibold text-gray-800">完成率</h4>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {learningPath 
                ? Math.round((completedTopics.length / learningPath.phases.reduce((sum, phase) => sum + phase.topics.length, 0)) * 100)
                : 0}%
            </p>
            <p className="text-sm text-gray-500 mt-1">整体完成进度</p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FiClock className="text-purple-500" size={32} />
            </div>
            <h4 className="font-semibold text-gray-800">预计剩余</h4>
            <p className="text-3xl font-bold text-purple-600 mt-2">
              {learningPath 
                ? Math.round((learningPath.phases.reduce((sum, phase) => 
                    sum + phase.topics.reduce((topicSum, topic) => topicSum + topic.estimatedHours, 0), 0) - stats.completedHours) / 2)
                : 0}天
            </p>
            <p className="text-sm text-gray-500 mt-1">按当前进度</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningStats;