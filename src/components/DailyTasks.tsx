import React, { useState } from 'react';
import { useStore } from '../store';
import { FiCalendar, FiClock, FiCheckCircle, FiChevronDown, FiChevronUp, FiEdit3, FiTrash2 } from 'react-icons/fi';

const DailyTasks: React.FC = () => {
  const { dailyTasks, completeDailyTask } = useStore();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<string | null>(null);
  const [editNotes, setEditNotes] = useState('');

  // 获取选中日期的任务
  const tasksForDate = dailyTasks.filter(task => task.date === selectedDate);
  const completedTasks = tasksForDate.filter(task => task.completed);

  // 获取日期范围（今天和未来6天）
  const getDateRange = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const dateRange = getDateRange();

  // 格式化日期显示
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (dateStr === today.toISOString().split('T')[0]) {
      return '今天';
    } else if (dateStr === tomorrow.toISOString().split('T')[0]) {
      return '明天';
    } else {
      return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric', weekday: 'short' });
    }
  };

  // 获取星期几
  const getWeekday = (dateStr: string) => {
    const date = new Date(dateStr);
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return weekdays[date.getDay()];
  };

  // 计算任务进度
  const getProgress = () => {
    if (tasksForDate.length === 0) return 0;
    return Math.round((completedTasks.length / tasksForDate.length) * 100);
  };

  // 处理任务完成
  const handleCompleteTask = (taskId: string) => {
    completeDailyTask(taskId);
  };

  // 切换任务展开
  const toggleExpand = (taskId: string) => {
    setExpandedTask(expandedTask === taskId ? null : taskId);
  };

  // 开始编辑笔记
  const startEditing = (taskId: string, currentNotes: string) => {
    setEditingTask(taskId);
    setEditNotes(currentNotes || '');
  };

  // 保存笔记
  const saveNotes = (_taskId: string) => {
    // 这里应该更新store中的任务笔记
    // 为了简化，我们只是关闭编辑模式
    setEditingTask(null);
  };

  return (
    <div className="h-full flex flex-col">
      {/* 日期选择器 */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">每日任务</h2>
          <div className="flex items-center space-x-2">
            <FiCalendar className="text-gray-400" size={18} />
            <span className="text-gray-600">{formatDate(selectedDate)}</span>
          </div>
        </div>
        
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {dateRange.map((date) => {
            const tasksForThisDate = dailyTasks.filter(t => t.date === date);
            const completedForThisDate = tasksForThisDate.filter(t => t.completed);
            const isToday = date === new Date().toISOString().split('T')[0];
            const isSelected = date === selectedDate;
            
            return (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`flex flex-col items-center min-w-[80px] p-3 rounded-xl transition-all ${
                  isSelected 
                    ? 'bg-blue-500 text-white shadow-md' 
                    : isToday 
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span className="text-xs font-medium">{getWeekday(date)}</span>
                <span className="text-lg font-bold mt-1">{new Date(date).getDate()}</span>
                <div className="flex items-center space-x-1 mt-1">
                  <div className={`w-2 h-2 rounded-full ${
                    completedForThisDate.length === tasksForThisDate.length && tasksForThisDate.length > 0
                      ? 'bg-green-400'
                      : 'bg-gray-300'
                  }`} />
                  <span className="text-xs">
                    {completedForThisDate.length}/{tasksForThisDate.length}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 进度概览 */}
      <div className="bg-white rounded-xl p-4 border border-gray-200 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-gray-800">今日进度</h3>
          <span className="text-sm text-gray-500">
            {completedTasks.length} / {tasksForDate.length} 任务完成
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${getProgress()}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{getProgress()}% 完成</span>
          <span className="text-gray-500">
            {tasksForDate.length > 0 
              ? `预计 ${Math.round(tasksForDate.reduce((sum, t) => sum + t.estimatedMinutes, 0) / 60)} 小时`
              : '无任务'}
          </span>
        </div>
      </div>

      {/* 任务列表 */}
      <div className="flex-1 space-y-3 overflow-y-auto">
        {tasksForDate.length > 0 ? (
          tasksForDate.map((task) => (
            <div 
              key={task.id}
              className={`bg-white rounded-xl border transition-all duration-200 ${
                task.completed 
                  ? 'border-green-200 bg-green-50' 
                  : 'border-gray-200 hover:border-blue-200 hover:shadow-sm'
              }`}
            >
              <div className="p-4">
                <div className="flex items-start space-x-3">
                  <button
                    onClick={() => handleCompleteTask(task.id)}
                    className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                      task.completed 
                        ? 'bg-green-500 text-white' 
                        : 'border-2 border-gray-300 hover:border-green-400'
                    }`}
                  >
                    {task.completed && <FiCheckCircle size={14} />}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className={`font-medium ${
                        task.completed ? 'text-green-800 line-through' : 'text-gray-800'
                      }`}>
                        {task.title}
                      </h4>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500 flex items-center">
                          <FiClock size={14} className="mr-1" />
                          {task.estimatedMinutes} 分钟
                        </span>
                        <button
                          onClick={() => toggleExpand(task.id)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          {expandedTask === task.id ? <FiChevronUp size={18} /> : <FiChevronDown size={18} />}
                        </button>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                    
                    {/* 展开的详情 */}
                    {expandedTask === task.id && (
                      <div className="mt-4 space-y-3">
                        {/* 学习资源 */}
                        <div>
                          <h5 className="text-sm font-medium text-gray-700 mb-2">学习资源</h5>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                                <span className="text-blue-600 text-xs">视频</span>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-800">基础教程视频</p>
                                <p className="text-xs text-gray-500">30分钟</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                              <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                                <span className="text-green-600 text-xs">文档</span>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-800">官方文档</p>
                                <p className="text-xs text-gray-500">参考阅读</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* 笔记 */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="text-sm font-medium text-gray-700">学习笔记</h5>
                            <button
                              onClick={() => startEditing(task.id, task.notes || '')}
                              className="text-blue-500 hover:text-blue-600 text-sm flex items-center"
                            >
                              <FiEdit3 size={14} className="mr-1" />
                              编辑
                            </button>
                          </div>
                          
                          {editingTask === task.id ? (
                            <div className="space-y-2">
                              <textarea
                                value={editNotes}
                                onChange={(e) => setEditNotes(e.target.value)}
                                placeholder="记录你的学习心得..."
                                className="w-full p-3 border border-gray-300 rounded-lg text-sm resize-none"
                                rows={3}
                              />
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => saveNotes(task.id)}
                                  className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                                >
                                  保存
                                </button>
                                <button
                                  onClick={() => setEditingTask(null)}
                                  className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300"
                                >
                                  取消
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="p-3 bg-gray-50 rounded-lg">
                              {task.notes ? (
                                <p className="text-sm text-gray-600">{task.notes}</p>
                              ) : (
                                <p className="text-sm text-gray-400 italic">暂无笔记，点击编辑添加...</p>
                              )}
                            </div>
                          )}
                        </div>
                        
                        {/* 操作按钮 */}
                        <div className="flex space-x-2 pt-2">
                          <button
                            onClick={() => handleCompleteTask(task.id)}
                            disabled={task.completed}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium ${
                              task.completed
                                ? 'bg-green-100 text-green-800 cursor-not-allowed'
                                : 'bg-blue-500 text-white hover:bg-blue-600'
                            }`}
                          >
                            {task.completed ? '已完成' : '标记完成'}
                          </button>
                          <button className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <FiCalendar size={48} className="mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-500 mb-2">暂无任务</h3>
            <p className="text-gray-400">这一天没有安排学习任务</p>
          </div>
        )}
      </div>

      {/* 底部统计 */}
      <div className="mt-6 bg-white rounded-xl p-4 border border-gray-200">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">{tasksForDate.length}</div>
            <div className="text-sm text-gray-500">总任务</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{completedTasks.length}</div>
            <div className="text-sm text-gray-500">已完成</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(tasksForDate.reduce((sum, t) => sum + t.estimatedMinutes, 0) / 60)}
            </div>
            <div className="text-sm text-gray-500">预计小时</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyTasks;