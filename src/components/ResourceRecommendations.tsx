import React, { useState } from 'react';
import { useStore } from '../store';
import { resources } from '../data/careers';
import { 
  FiExternalLink, 
  FiStar, 
  FiBookOpen, 
  FiVideo, 
  FiCode, 
  FiFileText,
  FiBookmark,
  FiChevronRight
} from 'react-icons/fi';

const ResourceRecommendations: React.FC = () => {
  const { learningPath } = useStore();
  const [activeFilter, setActiveFilter] = useState('all');
  const [bookmarkedResources, setBookmarkedResources] = useState<string[]>([]);

  // 资源类型
  const resourceTypes = [
    { id: 'all', label: '全部' },
    { id: 'course', label: '课程' },
    { id: 'documentation', label: '文档' },
    { id: 'practice', label: '练习' },
  ];

  // 扩展资源数据
  const extendedResources = [
    ...resources,
    {
      id: 'res-7',
      title: 'React官方文档',
      description: '学习React的权威指南',
      type: 'documentation',
      url: 'https://react.dev',
      difficulty: 'intermediate',
      relevanceScore: 95,
    },
    {
      id: 'res-8',
      title: 'JavaScript.info',
      description: '现代JavaScript教程',
      type: 'documentation',
      url: 'https://javascript.info',
      difficulty: 'beginner',
      relevanceScore: 90,
    },
    {
      id: 'res-9',
      title: 'CSS-Tricks',
      description: 'CSS技巧和最佳实践',
      type: 'documentation',
      url: 'https://css-tricks.com',
      difficulty: 'intermediate',
      relevanceScore: 85,
    },
    {
      id: 'res-10',
      title: 'Frontend Masters',
      description: '高质量前端课程',
      type: 'course',
      url: 'https://frontendmasters.com',
      difficulty: 'advanced',
      relevanceScore: 88,
    },
    {
      id: 'res-11',
      title: 'Codecademy',
      description: '互动式编程学习',
      type: 'course',
      url: 'https://www.codecademy.com',
      difficulty: 'beginner',
      relevanceScore: 82,
    },
    {
      id: 'res-12',
      title: 'HackerRank',
      description: '编程挑战和面试准备',
      type: 'practice',
      url: 'https://www.hackerrank.com',
      difficulty: 'intermediate',
      relevanceScore: 87,
    },
  ];

  // 过滤资源
  const filteredResources = extendedResources.filter(resource => {
    return activeFilter === 'all' || resource.type === activeFilter;
  });

  // 切换收藏
  const toggleBookmark = (resourceId: string) => {
    setBookmarkedResources(prev => 
      prev.includes(resourceId)
        ? prev.filter(id => id !== resourceId)
        : [...prev, resourceId]
    );
  };

  // 获取资源图标
  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'course': return <FiVideo className="text-blue-500" size={16} />;
      case 'documentation': return <FiFileText className="text-green-500" size={16} />;
      case 'practice': return <FiCode className="text-purple-500" size={16} />;
      case 'book': return <FiBookOpen className="text-orange-500" size={16} />;
      default: return <FiBookOpen className="text-gray-500" size={16} />;
    }
  };

  // 获取难度颜色
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-50 text-green-600';
      case 'intermediate': return 'bg-yellow-50 text-yellow-600';
      case 'advanced': return 'bg-red-50 text-red-600';
      default: return 'bg-gray-50 text-gray-600';
    }
  };

  // 获取难度文本
  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '入门';
      case 'intermediate': return '进阶';
      case 'advanced': return '高级';
      default: return '未知';
    }
  };

  return (
    <div className="space-y-4">
      {/* 标题 */}
      <div>
        <h2 className="text-lg font-bold text-gray-900">资源推荐</h2>
        <p className="text-gray-500 text-xs mt-0.5">发现优质学习资源</p>
      </div>

      {/* B站跳转按钮 - 液态玻璃效果 */}
      <div className="relative group overflow-hidden rounded-xl">
        {/* 底层彩色背景 */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-red-500 to-purple-600"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]"></div>
        
        {/* 模糊光斑装饰 */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-pink-300/40 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-purple-400/40 rounded-full blur-2xl animate-pulse delay-1000"></div>
        
        {/* 液态玻璃卡片 */}
        <div className="relative m-2 overflow-hidden rounded-lg border border-white/30">
          {/* 玻璃背景 */}
          <div className="absolute inset-0 bg-white/15 backdrop-blur-2xl"></div>
          
          {/* 顶部光泽条 */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
          
          {/* 内部折射光 */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5"></div>
          
          {/* 内容 */}
          <div className="relative px-3 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/25 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20">
                <FiVideo size={14} className="text-white drop-shadow" />
              </div>
              <div>
                <h3 className="font-bold text-white text-xs drop-shadow-sm">哔哩哔哩学习专区</h3>
                <p className="text-white/70 text-[10px] mt-0.5">编程教程 · 技术分享</p>
              </div>
            </div>
            <a
              href="https://search.bilibili.com/all?keyword=编程教程"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 px-3 py-1.5 bg-white/25 backdrop-blur-sm text-white rounded-md text-[11px] font-semibold border border-white/20 hover:bg-white/35 transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm"
            >
              <span>前往</span>
              <FiExternalLink size={11} />
            </a>
          </div>
        </div>
      </div>

      {/* 筛选标签 */}
      <div className="flex flex-wrap gap-1.5">
        {resourceTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setActiveFilter(type.id)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              activeFilter === type.id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      {/* 资源列表 */}
      <div className="space-y-2.5">
        {filteredResources.slice(0, 6).map((resource) => (
          <div
            key={resource.id}
            className="group bg-gray-50 rounded-lg p-3 hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100"
          >
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
                {getResourceIcon(resource.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h3 className="font-semibold text-gray-900 text-xs truncate">{resource.title}</h3>
                  <button
                    onClick={() => toggleBookmark(resource.id)}
                    className="text-gray-300 hover:text-blue-500 flex-shrink-0"
                  >
                    <FiBookmark size={12} fill={bookmarkedResources.includes(resource.id) ? '#3b82f6' : 'none'} />
                  </button>
                </div>
                <p className="text-gray-500 text-[11px] mt-0.5 line-clamp-1">{resource.description}</p>
                <div className="flex items-center justify-between mt-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${getDifficultyColor(resource.difficulty)}`}>
                      {getDifficultyText(resource.difficulty)}
                    </span>
                    <span className="text-[10px] text-gray-400 flex items-center">
                      <FiStar size={9} className="mr-0.5 text-yellow-500" />
                      {resource.relevanceScore}
                    </span>
                  </div>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-0.5 text-[10px] text-blue-500 font-medium hover:text-blue-700"
                  >
                    <span>访问</span>
                    <FiChevronRight size={10} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 查看更多 */}
      {filteredResources.length > 6 && (
        <button className="w-full py-2 text-xs text-gray-500 hover:text-blue-500 font-medium transition-colors">
          查看更多资源 →
        </button>
      )}

      {/* 学习路径推荐 */}
      {learningPath && (
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
          <h3 className="text-xs font-semibold text-blue-800 mb-2">学习路径推荐</h3>
          <p className="text-blue-600 text-[11px] mb-2">
            根据{learningPath.title}为你推荐
          </p>
          <div className="space-y-1.5">
            {learningPath.phases.slice(0, 2).map((phase, index) => (
              <div key={phase.id} className="flex items-center gap-2 text-[11px]">
                <span className="w-4 h-4 bg-blue-200 rounded-full flex items-center justify-center text-blue-700 font-medium text-[9px]">
                  {index + 1}
                </span>
                <span className="text-blue-700 truncate">{phase.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 学习技巧 */}
      <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-100">
        <h3 className="text-xs font-semibold text-yellow-800 mb-1.5">💡 学习技巧</h3>
        <ul className="text-yellow-700 text-[11px] space-y-0.5">
          <li>• 结合多种资源类型学习</li>
          <li>• 先看文档，再通过练习巩固</li>
          <li>• 定期回顾已学内容</li>
        </ul>
      </div>
    </div>
  );
};

export default ResourceRecommendations;