import React from 'react';
import { useStore } from '../store';
import { 
  FiHome, 
  FiMap, 
  FiCalendar, 
  FiBarChart2, 
  FiCheckCircle, 
  FiMessageSquare, 
  FiBookOpen, 
  FiAward,
  FiMenu,
  FiX,
  FiUser,
  FiSettings,
  FiBell,
  FiSearch
} from 'react-icons/fi';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentView, setCurrentView, sidebarOpen, toggleSidebar } = useStore();

  const menuItems = [
    { id: 'dashboard', label: '仪表盘', icon: FiHome },
    { id: 'knowledge-map', label: '知识地图', icon: FiMap },
    { id: 'daily-tasks', label: '每日任务', icon: FiCalendar },
    { id: 'stats', label: '学习统计', icon: FiBarChart2 },
    { id: 'quiz', label: '阶段测验', icon: FiCheckCircle },
    { id: 'chat', label: 'AI导师', icon: FiMessageSquare },
    { id: 'resources', label: '资源推荐', icon: FiBookOpen },
    { id: 'achievements', label: '成就系统', icon: FiAward },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* 移动端菜单按钮 */}
      <button
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* 侧边栏 - Linear风格 */}
      <div className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo - Apple风格 */}
          <div className="flex items-center justify-center h-16 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="text-xl font-bold text-gray-800">PathPilot AI</span>
            </div>
          </div>

          {/* 搜索框 - Notion风格 */}
          <div className="px-4 py-3">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="搜索功能..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* 导航菜单 - Linear风格 */}
          <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id as any);
                    if (window.innerWidth < 768) {
                      toggleSidebar();
                    }
                  }}
                  className={`w-full flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    isActive 
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                  }`}
                >
                  <Icon className={`mr-3 ${isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-600'}`} size={18} />
                  <span className="font-medium text-sm">{item.label}</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* 用户信息 - Apple风格 */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <FiUser className="text-white" size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 text-sm truncate">学习者</p>
                <p className="text-xs text-gray-500">在线学习中</p>
              </div>
              <div className="flex items-center space-x-1">
                <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                  <FiBell size={16} />
                </button>
                <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                  <FiSettings size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 顶部栏 - Apple风格 */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {menuItems.find(item => item.id === currentView)?.label || '仪表盘'}
              </h1>
              <p className="text-gray-500 mt-1 text-sm">
                {currentView === 'dashboard' && '查看你的学习进度和今日任务'}
                {currentView === 'knowledge-map' && '探索你的学习路线图'}
                {currentView === 'daily-tasks' && '管理你的每日学习任务'}
                {currentView === 'stats' && '分析你的学习数据'}
                {currentView === 'quiz' && '测试你的知识掌握程度'}
                {currentView === 'chat' && '与AI导师交流'}
                {currentView === 'resources' && '发现优质学习资源'}
                {currentView === 'achievements' && '查看你的学习成就'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-xs text-gray-500">今日学习</p>
                <p className="font-semibold text-gray-800 text-sm">0 小时</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-sm">0</span>
              </div>
            </div>
          </div>
        </header>

        {/* 内容区 - Notion风格 */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* 移动端遮罩 */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </div>
  );
};

export default Layout;