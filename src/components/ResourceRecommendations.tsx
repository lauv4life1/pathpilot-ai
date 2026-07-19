import React, { useState, useEffect, useCallback } from 'react';
import { useStore } from '../store';
import { resources } from '../data/careers';
import { 
  FiExternalLink, 
  FiStar, 
  FiClock, 
  FiBookOpen, 
  FiVideo, 
  FiCode, 
  FiFileText,
  FiFilter,
  FiSearch,
  FiBookmark,
  FiShare2,
  FiRefreshCw,
  FiPlay,
  FiEye,
  FiUser
} from 'react-icons/fi';
import {
  searchBilibiliVideos,
  getBilibiliHotVideos,
  type BilibiliVideo,
  formatViewCount,
  formatDuration,
  formatPubDate,
  getBilibiliCoverUrl,
  getBilibiliVideoUrl,
  getBilibiliUserSpaceUrl
} from '../services/bilibiliApi';

const ResourceRecommendations: React.FC = () => {
  const { learningPath } = useStore();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkedResources, setBookmarkedResources] = useState<string[]>([]);
  
  // B站视频相关状态
  const [bilibiliVideos, setBilibiliVideos] = useState<BilibiliVideo[]>([]);
  const [hotVideos, setHotVideos] = useState<BilibiliVideo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [activeTab, setActiveTab] = useState<'recommend' | 'bilibili'>('recommend');
  const [error, setError] = useState<string | null>(null);

  // 资源类型
  const resourceTypes = [
    { id: 'all', label: '全部', icon: FiBookOpen },
    { id: 'course', label: '课程', icon: FiVideo },
    { id: 'documentation', label: '文档', icon: FiFileText },
    { id: 'practice', label: '练习', icon: FiCode },
    { id: 'book', label: '书籍', icon: FiBookOpen },
  ];

  // 获取热门B站视频
  const fetchHotVideos = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const videos = await getBilibiliHotVideos(36, 10); // 36=科技分区
      setHotVideos(videos);
      if (videos.length === 0) {
        setError('无法获取热门视频数据，可能是网络问题或API限制');
      }
    } catch (error) {
      console.error('Failed to fetch hot videos:', error);
      setError('获取热门视频失败，请检查网络连接');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 搜索B站视频
  const handleSearchBilibili = useCallback(async (keyword: string) => {
    if (!keyword.trim()) return;
    
    setIsLoading(true);
    setSearchKeyword(keyword);
    setError(null);
    try {
      const videos = await searchBilibiliVideos(keyword, 1, 12);
      setBilibiliVideos(videos);
      if (videos.length === 0) {
        setError('未找到相关视频，尝试其他关键词');
      }
    } catch (error) {
      console.error('Failed to search videos:', error);
      setError('搜索失败，请检查网络连接');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 初始化时获取热门视频
  useEffect(() => {
    fetchHotVideos();
  }, [fetchHotVideos]);

  // 扩展资源数据
  const extendedResources = [
    ...resources,
    {
      id: 'res-7',
      title: 'React官方文档',
      description: '学习React的权威指南，包含教程和API参考',
      type: 'documentation',
      url: 'https://react.dev',
      difficulty: 'intermediate',
      relevanceScore: 95,
    },
    {
      id: 'res-8',
      title: 'JavaScript.info',
      description: '现代JavaScript教程，从基础到高级',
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
      description: '高质量的前端开发课程',
      type: 'course',
      url: 'https://frontendmasters.com',
      difficulty: 'advanced',
      relevanceScore: 88,
    },
    {
      id: 'res-11',
      title: 'Codecademy',
      description: '互动式编程学习平台',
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
    const matchesFilter = activeFilter === 'all' || resource.type === activeFilter;
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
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
      case 'course': return <FiVideo className="text-blue-500" size={20} />;
      case 'documentation': return <FiFileText className="text-green-500" size={20} />;
      case 'practice': return <FiCode className="text-purple-500" size={20} />;
      case 'book': return <FiBookOpen className="text-orange-500" size={20} />;
      default: return <FiBookOpen className="text-gray-500" size={20} />;
    }
  };

  // 获取难度颜色
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取难度文本
  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '初级';
      case 'intermediate': return '中级';
      case 'advanced': return '高级';
      default: return '未知';
    }
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">资源推荐</h2>
          <p className="text-gray-500">发现优质学习资源，加速你的学习进度</p>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* 标签页切换 */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('recommend')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'recommend'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              推荐资源
            </button>
            <button
              onClick={() => setActiveTab('bilibili')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'bilibili'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              B站学习
            </button>
          </div>
        </div>
      </div>

      {/* B站搜索栏 */}
      {activeTab === 'bilibili' && (
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="搜索B站学习视频... (如：JavaScript教程、Python入门)"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearchBilibili(searchKeyword)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            />
          </div>
          <button
            onClick={() => handleSearchBilibili(searchKeyword)}
            disabled={isLoading || !searchKeyword.trim()}
            className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {isLoading ? (
              <FiRefreshCw className="animate-spin" size={18} />
            ) : (
              <FiSearch size={18} />
            )}
            <span>搜索</span>
          </button>
          <button
            onClick={fetchHotVideos}
            disabled={isLoading}
            className="px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 flex items-center space-x-2"
          >
            <FiRefreshCw className={isLoading ? 'animate-spin' : ''} size={18} />
            <span>热门</span>
          </button>
        </div>
      )}

      {/* 原有搜索栏 - 仅在推荐资源标签页显示 */}
      {activeTab === 'recommend' && (
        <div className="flex items-center space-x-3">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="搜索资源..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
            />
          </div>
          <button className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
            <FiFilter size={18} />
          </button>
        </div>
      )}

      {/* 筛选标签 - 仅在推荐资源标签页显示 */}
      {activeTab === 'recommend' && (
        <div className="flex flex-wrap gap-2">
          {resourceTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setActiveFilter(type.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeFilter === type.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Icon size={16} />
                <span>{type.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* B站视频内容 */}
      {activeTab === 'bilibili' && (
        <div className="space-y-6">
          {/* 错误提示 */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600">⚠️</span>
                </div>
                <div>
                  <h4 className="font-medium text-red-800">加载失败</h4>
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setError(null);
                  fetchHotVideos();
                }}
                className="mt-3 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 text-sm"
              >
                重试
              </button>
            </div>
          )}

          {/* 热门视频推荐 */}
          <div className="bg-gradient-to-r from-pink-500 to-red-500 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <FiPlay size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">B站热门学习视频</h3>
                  <p className="text-pink-100 text-sm">科技分区精选内容</p>
                </div>
              </div>
              <button
                onClick={fetchHotVideos}
                disabled={isLoading}
                className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 disabled:opacity-50 flex items-center space-x-2"
              >
                <FiRefreshCw className={isLoading ? 'animate-spin' : ''} size={16} />
                <span>刷新</span>
              </button>
            </div>
            
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <FiRefreshCw className="animate-spin mr-2" size={20} />
                <span>加载中...</span>
              </div>
            ) : hotVideos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {hotVideos.slice(0, 6).map((video) => (
                  <a
                    key={video.bvid}
                    href={getBilibiliVideoUrl(video.bvid)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 rounded-lg overflow-hidden hover:bg-white/20 transition-colors"
                  >
                    <div className="relative">
                      <img
                        src={getBilibiliCoverUrl(video.pic)}
                        alt={video.title}
                        className="w-full h-32 object-cover"
                        loading="lazy"
                      />
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {formatDuration(video.duration)}
                      </div>
                    </div>
                    <div className="p-3">
                      <h4 className="font-medium text-sm line-clamp-2 mb-2">{video.title}</h4>
                      <div className="flex items-center justify-between text-xs text-pink-100">
                        <div className="flex items-center space-x-1">
                          <FiUser size={12} />
                          <span>{video.owner.name}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FiEye size={12} />
                          <span>{formatViewCount(video.stat.view)}</span>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-pink-100">
                <p>暂无热门视频数据</p>
                <p className="text-sm mt-1">可能是网络问题或API限制</p>
              </div>
            )}
          </div>

          {/* 搜索结果 */}
          {bilibiliVideos.length > 0 && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">搜索结果</h3>
                  <p className="text-gray-500 text-sm">关键词：{searchKeyword}</p>
                </div>
                <span className="text-sm text-gray-400">{bilibiliVideos.length} 个结果</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bilibiliVideos.map((video) => (
                  <a
                    key={video.bvid}
                    href={getBilibiliVideoUrl(video.bvid)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="relative">
                      <img
                        src={getBilibiliCoverUrl(video.pic)}
                        alt={video.title}
                        className="w-full h-36 object-cover"
                        loading="lazy"
                      />
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {formatDuration(video.duration)}
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-medium text-gray-800 line-clamp-2 mb-2">{video.title}</h4>
                      <p className="text-gray-500 text-sm line-clamp-2 mb-3">{video.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <div className="flex items-center space-x-1">
                          <FiUser size={12} />
                          <a
                            href={getBilibiliUserSpaceUrl(video.owner.mid)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-pink-500"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {video.owner.name}
                          </a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="flex items-center space-x-1">
                            <FiEye size={12} />
                            <span>{formatViewCount(video.stat.view)}</span>
                          </span>
                          <span>{formatPubDate(video.pubdate)}</span>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* 快捷搜索标签 */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="text-sm font-medium text-gray-700 mb-3">热门搜索：</h4>
            <div className="flex flex-wrap gap-2">
              {['JavaScript', 'Python', 'React', 'Vue', 'Java', 'C++', '算法', '前端', '后端', '数据库'].map((keyword) => (
                <button
                  key={keyword}
                  onClick={() => {
                    setSearchKeyword(keyword);
                    handleSearchBilibili(keyword);
                  }}
                  className="px-3 py-1.5 bg-white text-gray-600 rounded-full text-sm hover:bg-pink-50 hover:text-pink-600 border border-gray-200 transition-colors"
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 原有推荐资源内容 - 仅在推荐资源标签页显示 */}
      {activeTab === 'recommend' && (
        <>
          {/* 推荐资源 */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <FiStar size={20} />
              </div>
              <div>
                <h3 className="font-semibold">今日推荐</h3>
                <p className="text-blue-100 text-sm">基于你的学习进度个性化推荐</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {extendedResources.slice(0, 2).map((resource) => (
                <div key={resource.id} className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium">{resource.title}</h4>
                      <p className="text-blue-100 text-sm mt-1">{resource.description}</p>
                    </div>
                    <button
                      onClick={() => toggleBookmark(resource.id)}
                      className="text-white/70 hover:text-white"
                    >
                      <FiBookmark size={18} fill={bookmarkedResources.includes(resource.id) ? 'white' : 'none'} />
                    </button>
                  </div>
                  <div className="flex items-center space-x-3 mt-3">
                    <span className="text-xs bg-white/20 px-2 py-1 rounded">
                      {getDifficultyText(resource.difficulty)}
                    </span>
                    <span className="text-xs flex items-center">
                      <FiStar size={12} className="mr-1" />
                      {resource.relevanceScore}分
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 资源列表 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <div key={resource.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        {getResourceIcon(resource.type)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{resource.title}</h3>
                        <p className="text-sm text-gray-500 capitalize">{resource.type}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleBookmark(resource.id)}
                      className="text-gray-400 hover:text-blue-500"
                    >
                      <FiBookmark size={18} fill={bookmarkedResources.includes(resource.id) ? '#3b82f6' : 'none'} />
                    </button>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{resource.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(resource.difficulty)}`}>
                        {getDifficultyText(resource.difficulty)}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center">
                        <FiStar size={12} className="mr-1 text-yellow-500" />
                        {resource.relevanceScore}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <FiClock size={12} />
                      <span>2-3小时</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      <span>访问资源</span>
                      <FiExternalLink size={14} />
                    </a>
                    <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                      <FiShare2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 学习路径推荐 */}
      {learningPath && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">基于你的学习路径</h3>
          <p className="text-gray-500 mb-6">
            根据你的{learningPath.title}，我们为你推荐以下资源
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {learningPath.phases.map((phase, phaseIndex) => (
              <div key={phase.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm font-medium">{phaseIndex + 1}</span>
                  </div>
                  <h4 className="font-medium text-gray-800">{phase.title}</h4>
                </div>
                <div className="space-y-2">
                  {phase.topics.slice(0, 2).map((topic) => (
                    <div key={topic.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-sm text-gray-600">{topic.title}</span>
                      <span className="text-xs text-gray-400">{topic.estimatedHours}小时</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 学习技巧 */}
      <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
            <FiStar className="text-yellow-600" size={18} />
          </div>
          <div>
            <h3 className="font-semibold text-yellow-800 mb-2">学习技巧</h3>
            <ul className="text-yellow-700 text-sm space-y-1">
              <li>• 结合多种资源类型学习，效果更佳</li>
              <li>• 先看文档了解概念，再通过练习巩固</li>
              <li>• 遇到困难时，搜索相关视频教程</li>
              <li>• 定期回顾已学内容，加深记忆</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceRecommendations;