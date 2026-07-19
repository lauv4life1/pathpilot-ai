import React, { useState } from 'react';
import { useStore } from '../store';
import { 
  FiAward, 
  FiLock, 
  FiStar, 
  FiCalendar, 
  FiTarget, 
  FiTrendingUp,
  FiCheckCircle,
  FiGift,
  FiZap,
  FiHeart,
  FiClock
} from 'react-icons/fi';

const AchievementSystem: React.FC = () => {
  const { achievements, stats } = useStore();
  const [activeFilter, setActiveFilter] = useState('all');

  // 成就类别
  const categories = [
    { id: 'all', label: '全部', icon: FiAward },
    { id: 'unlocked', label: '已解锁', icon: FiCheckCircle },
    { id: 'locked', label: '未解锁', icon: FiLock },
    { id: 'common', label: '普通', icon: FiStar },
    { id: 'rare', label: '稀有', icon: FiTarget },
    { id: 'epic', label: '史诗', icon: FiZap },
    { id: 'legendary', label: '传说', icon: FiGift },
  ];

  // 过滤成就
  const filteredAchievements = achievements.filter(achievement => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'unlocked') return achievement.unlocked;
    if (activeFilter === 'locked') return !achievement.unlocked;
    return achievement.rarity === activeFilter;
  });

  // 获取稀有度颜色
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'rare': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'epic': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'legendary': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // 获取稀有度文本
  const getRarityText = (rarity: string) => {
    switch (rarity) {
      case 'common': return '普通';
      case 'rare': return '稀有';
      case 'epic': return '史诗';
      case 'legendary': return '传说';
      default: return '未知';
    }
  };

  // 获取稀有度图标
  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'common': return <FiStar size={16} />;
      case 'rare': return <FiTarget size={16} />;
      case 'epic': return <FiZap size={16} />;
      case 'legendary': return <FiGift size={16} />;
      default: return <FiStar size={16} />;
    }
  };

  // 计算成就统计
  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;
  const completionPercentage = Math.round((unlockedCount / totalCount) * 100);

  // 成就进度
  const achievementProgress = [
    { 
      title: '学习天数', 
      current: stats.currentStreak, 
      target: 30, 
      icon: <FiCalendar size={20} />,
      color: 'bg-blue-500'
    },
    { 
      title: '完成任务', 
      current: stats.completedDays, 
      target: 100, 
      icon: <FiTarget size={20} />,
      color: 'bg-green-500'
    },
    { 
      title: '学习时长', 
      current: stats.completedHours, 
      target: 500, 
      icon: <FiClock size={20} />,
      color: 'bg-purple-500'
    },
    { 
      title: '解锁成就', 
      current: unlockedCount, 
      target: totalCount, 
      icon: <FiAward size={20} />,
      color: 'bg-yellow-500'
    },
  ];

  return (
    <div className="space-y-6">
      {/* 头部统计 */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">成就系统</h2>
            <p className="text-purple-100">
              追踪你的学习成就，解锁专属徽章
            </p>
            <div className="mt-4 flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <FiAward size={20} />
                <span>{unlockedCount} / {totalCount} 已解锁</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiTrendingUp size={20} />
                <span>{completionPercentage}% 完成度</span>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
              <div className="w-24 h-24 bg-white/30 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold">{completionPercentage}%</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* 进度条 */}
        <div className="mt-6">
          <div className="w-full bg-white/20 rounded-full h-3">
            <div 
              className="bg-white h-3 rounded-full transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-purple-100 mt-2">
            <span>成就进度</span>
            <span>{unlockedCount} / {totalCount}</span>
          </div>
        </div>
      </div>

      {/* 成就进度卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {achievementProgress.map((progress, index) => (
          <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center space-x-3 mb-3">
              <div className={`w-10 h-10 ${progress.color} rounded-lg flex items-center justify-center text-white`}>
                {progress.icon}
              </div>
              <div>
                <h3 className="font-medium text-gray-800">{progress.title}</h3>
                <p className="text-sm text-gray-500">{progress.current} / {progress.target}</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`${progress.color} h-2 rounded-full transition-all duration-500`}
                style={{ width: `${Math.min((progress.current / progress.target) * 100, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* 筛选标签 */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeFilter === category.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Icon size={16} />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>

      {/* 成就列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAchievements.map((achievement) => (
          <div 
            key={achievement.id}
            className={`bg-white rounded-xl shadow-sm border overflow-hidden transition-all duration-200 ${
              achievement.unlocked 
                ? 'border-yellow-200 hover:shadow-md' 
                : 'border-gray-200 opacity-75'
            }`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                    achievement.unlocked 
                      ? 'bg-yellow-100' 
                      : 'bg-gray-100'
                  }`}>
                    {achievement.unlocked ? achievement.icon : '🔒'}
                  </div>
                  <div>
                    <h3 className={`font-semibold ${
                      achievement.unlocked ? 'text-gray-800' : 'text-gray-500'
                    }`}>
                      {achievement.title}
                    </h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full ${getRarityColor(achievement.rarity)}`}>
                        {getRarityText(achievement.rarity)}
                      </span>
                      {achievement.unlocked && (
                        <span className="text-xs text-green-600 flex items-center">
                          <FiCheckCircle size={12} className="mr-1" />
                          已解锁
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                {achievement.unlocked && (
                  <div className="text-yellow-500">
                    {getRarityIcon(achievement.rarity)}
                  </div>
                )}
              </div>
              
              <p className={`text-sm mb-4 ${
                achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
              }`}>
                {achievement.description}
              </p>
              
              {achievement.unlocked && achievement.unlockedAt && (
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <FiCalendar size={12} />
                  <span>解锁于 {new Date(achievement.unlockedAt).toLocaleDateString('zh-CN')}</span>
                </div>
              )}
              
              {!achievement.unlocked && (
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <FiTarget size={14} />
                    <span>解锁条件: {achievement.condition}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 成就提示 */}
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <FiHeart className="text-blue-500" size={18} />
          </div>
          <div>
            <h3 className="font-semibold text-blue-800 mb-2">成就小贴士</h3>
            <ul className="text-blue-700 text-sm space-y-1">
              <li>• 坚持每天学习，解锁连续学习成就</li>
              <li>• 完成测验并获得高分，解锁测验相关成就</li>
              <li>• 探索不同学习资源，解锁探索者成就</li>
              <li>• 挑战自己，解锁高难度成就</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 最近解锁 */}
      {achievements.filter(a => a.unlocked).length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">最近解锁的成就</h3>
          <div className="space-y-3">
            {achievements
              .filter(a => a.unlocked)
              .slice(0, 3)
              .map((achievement) => (
                <div key={achievement.id} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">{achievement.title}</h4>
                    <p className="text-sm text-gray-500">{achievement.description}</p>
                  </div>
                  <div className="text-xs text-gray-400">
                    {achievement.unlockedAt && new Date(achievement.unlockedAt).toLocaleDateString('zh-CN')}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementSystem;