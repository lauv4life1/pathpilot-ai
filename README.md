# PathPilot AI - 智能学习路线规划平台

一个现代化的智能学习路线规划平台，帮助用户根据目标职业、当前水平和可用时间，生成个性化的学习计划。

## 🚀 功能特性

### 核心功能
- **智能学习路线生成** - 根据用户输入自动生成个性化学习路径
- **每日任务管理** - 智能分配每日学习任务
- **知识地图** - 可视化学习路线图
- **学习统计** - 详细的学习数据分析
- **阶段测验** - 测试知识掌握程度
- **AI导师** - 智能学习助手
- **资源推荐** - 优质学习资源推荐
- **成就系统** - 激励学习进度

### 支持的职业方向
- 🖥️ 前端工程师
- ⚙️ 后端工程师
- 📊 数据分析师
- 🤖 AI工程师
- 🔄 全栈工程师
- 🚀 DevOps工程师

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **状态管理**: Zustand
- **样式**: Tailwind CSS
- **图表**: Recharts
- **图标**: React Icons

## 📦 安装和运行

### 前置要求
- Node.js 18+ 
- npm 或 yarn

### 安装步骤

1. 克隆项目
```bash
git clone <repository-url>
cd pathpilot-ai
```

2. 安装依赖
```bash
npm install
```

3. 启动开发服务器
```bash
npm run dev
```

4. 打开浏览器访问
```
http://localhost:5173
```

### 构建生产版本
```bash
npm run build
```

## 🎨 设计风格

本项目采用 Apple、Linear、Notion 的设计风格：
- **Apple**: 玻璃态效果、圆角设计、优雅动画
- **Linear**: 线性阴影、简洁布局、高效交互
- **Notion**: 内容优先、清晰层级、友好提示

## 📁 项目结构

```
src/
├── components/          # React组件
│   ├── Layout.tsx      # 主布局组件
│   ├── Dashboard.tsx   # 仪表盘
│   ├── UserInputForm.tsx # 用户输入表单
│   ├── KnowledgeMap.tsx # 知识地图
│   ├── DailyTasks.tsx  # 每日任务
│   ├── LearningStats.tsx # 学习统计
│   ├── Quiz.tsx        # 阶段测验
│   ├── AITutorChat.tsx # AI导师聊天
│   ├── ResourceRecommendations.tsx # 资源推荐
│   └── AchievementSystem.tsx # 成就系统
├── store/              # 状态管理
│   └── index.ts       # Zustand store
├── types/              # TypeScript类型定义
│   └── index.ts       # 类型定义
├── data/               # 数据文件
│   └── careers.ts     # 职业数据
├── App.tsx             # 主应用组件
├── main.tsx            # 应用入口
└── index.css           # 全局样式
```

## 🎯 使用指南

1. **选择目标职业** - 从6个职业方向中选择
2. **评估当前水平** - 选择零基础、初级或中级
3. **设置学习时间** - 选择每天可投入的学习时间
4. **设定目标日期** - 选择希望完成学习的目标日期
5. **开始学习** - AI将生成个性化学习路线
6. **完成任务** - 按照每日任务进行学习
7. **参加测验** - 定期测试知识掌握程度
8. **查看统计** - 分析学习进度和效率
9. **解锁成就** - 完成挑战获得成就徽章

## 🔧 自定义配置

### 修改学习路线
编辑 `src/store/index.ts` 中的 `generateMockLearningPath` 函数

### 添加新职业
编辑 `src/data/careers.ts` 文件，添加新的职业数据

### 修改成就系统
编辑 `src/store/index.ts` 中的 `generateAchievements` 函数

## 📈 性能优化

- 使用 React.memo 优化组件渲染
- 使用 useMemo 和 useCallback 优化计算
- 使用代码分割减少初始加载时间
- 使用懒加载优化图片和资源

## 🐛 已知问题

- 知识地图的拖拽功能在移动端体验不佳
- AI导师的回复是模拟数据，需要接入真实AI API
- 测验数据是硬编码的，需要动态加载

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zustand](https://github.com/pmndrs/zustand)
- [Recharts](https://recharts.org/)
- [React Icons](https://react-icons.github.io/react-icons/)

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 Issue
- 发送邮件至 [your-email@example.com]

---

**PathPilot AI** - 让学习更有方向，让成长更有节奏 🚀