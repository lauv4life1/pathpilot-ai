import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../store';
import { FiSend, FiUser, FiPaperclip, FiImage, FiSmile } from 'react-icons/fi';

const AITutorChat: React.FC = () => {
  const { chatMessages, addChatMessage } = useStore();
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // 模拟AI回复
  const generateAIResponse = (userMessage: string): string => {
    const responses: Record<string, string> = {
      '你好': '你好！很高兴见到你。我是你的AI学习导师，有什么我可以帮助你的吗？',
      '学习建议': '当然！根据你的学习进度，我有几点建议：\n\n1. **保持一致性**：每天固定时间学习，养成习惯\n2. **主动学习**：不要只是看视频，要动手实践\n3. **间隔重复**：定期复习之前学过的内容\n4. **项目驱动**：通过实际项目来应用所学知识\n\n你目前在学习什么内容呢？',
      '遇到困难': '遇到困难是学习过程中的正常现象。我们可以这样解决：\n\n1. **分解问题**：把大问题拆分成小问题\n2. **查找资料**：搜索相关文档和教程\n3. **寻求帮助**：在社区提问或与同学讨论\n4. **休息一下**：有时候离开一会儿反而能想通\n\n具体是遇到了什么困难呢？',
      '前端学习': '前端开发是一个很好的选择！学习路线建议：\n\n**第一阶段：基础**\n- HTML5：语义化标签、表单、多媒体\n- CSS3：选择器、布局（Flexbox、Grid）、动画\n- JavaScript：ES6+、DOM操作、异步编程\n\n**第二阶段：框架**\n- React：组件化开发、状态管理、Hooks\n- TypeScript：类型系统、接口、泛型\n\n**第三阶段：工具链**\n- 构建工具：Webpack、Vite\n- 版本控制：Git\n- 包管理：npm、yarn\n\n你想从哪个阶段开始呢？',
      '时间管理': '有效的时间管理对学习很重要：\n\n1. **番茄工作法**：25分钟专注学习，5分钟休息\n2. **时间块**：把一天分成不同的时间块\n3. **优先级**：先做重要且紧急的任务\n4. **避免多任务**：一次只做一件事\n5. **设定目标**：每天设定具体的学习目标\n\n你目前每天有多少时间可以学习呢？',
    };

    // 简单的关键词匹配
    for (const [key, response] of Object.entries(responses)) {
      if (userMessage.includes(key)) {
        return response;
      }
    }

    // 默认回复
    const defaultResponses = [
      '这是一个很好的问题！让我想想怎么回答你...',
      '我理解你的问题。根据我的知识，建议你可以这样考虑...',
      '这个问题很有深度。我建议你可以从以下几个方面来思考...',
      '我明白你的困惑。让我们一步步来分析这个问题...',
      '很好的问题！我来为你详细解答一下...',
    ];

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  // 发送消息
  const handleSendMessage = async () => {
    if (inputMessage.trim() === '') return;

    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user' as const,
      content: inputMessage,
      timestamp: new Date().toISOString(),
    };

    addChatMessage(userMessage);
    setInputMessage('');
    setIsTyping(true);

    // 模拟AI思考时间
    setTimeout(() => {
      const aiResponse = {
        id: `ai-${Date.now()}`,
        role: 'assistant' as const,
        content: generateAIResponse(inputMessage),
        timestamp: new Date().toISOString(),
      };

      addChatMessage(aiResponse);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  // 处理键盘事件
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // 自动调整输入框高度
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputMessage(e.target.value);
    
    // 自动调整高度
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${Math.min(inputRef.current.scrollHeight, 120)}px`;
    }
  };

  // 快速问题
  const quickQuestions = [
    '学习建议',
    '前端学习',
    '时间管理',
    '遇到困难',
    '你好',
  ];

  return (
    <div className="h-full flex flex-col">
      {/* 聊天头部 */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <FiUser className="text-blue-500" size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">AI学习导师</h3>
            <p className="text-sm text-green-500">在线</p>
          </div>
          <div className="ml-auto flex space-x-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
              <FiPaperclip size={18} />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
              <FiImage size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* 消息区域 */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {chatMessages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-[80%] ${
              message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.role === 'user' 
                  ? 'bg-blue-500' 
                  : 'bg-gray-200'
              }`}>
                {message.role === 'user' ? (
                  <FiUser className="text-white" size={16} />
                ) : (
                  <FiUser className="text-gray-600" size={16} />
                )}
              </div>
              
              <div className={`rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white rounded-tr-md'
                  : 'bg-white text-gray-800 rounded-tl-md shadow-sm border border-gray-200'
              }`}>
                <div className="whitespace-pre-wrap">{message.content}</div>
                <div className={`text-xs mt-2 ${
                  message.role === 'user' ? 'text-blue-100' : 'text-gray-400'
                }`}>
                  {new Date(message.timestamp).toLocaleTimeString('zh-CN', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* AI正在输入 */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-2">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <FiUser className="text-gray-600" size={16} />
              </div>
              <div className="bg-white rounded-2xl rounded-tl-md px-4 py-3 shadow-sm border border-gray-200">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 快速问题 */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => {
                setInputMessage(question);
                setTimeout(() => handleSendMessage(), 100);
              }}
              className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-gray-200 transition-colors"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* 输入区域 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-end space-x-3">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={inputMessage}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="输入你的问题..."
              className="w-full resize-none border border-gray-300 rounded-lg px-4 py-3 pr-12 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 max-h-[120px]"
              rows={1}
            />
            <button className="absolute right-3 bottom-3 text-gray-400 hover:text-gray-600">
              <FiSmile size={20} />
            </button>
          </div>
          
          <button
            onClick={handleSendMessage}
            disabled={inputMessage.trim() === ''}
            className={`p-3 rounded-lg ${
              inputMessage.trim() === ''
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            <FiSend size={20} />
          </button>
        </div>
        
        <div className="mt-2 text-xs text-gray-400 text-center">
          按 Enter 发送消息，Shift + Enter 换行
        </div>
      </div>
    </div>
  );
};

export default AITutorChat;