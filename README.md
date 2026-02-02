# ResearchFlow

专为科研工作者打造的全生命周期高效平台，提供 AI 驱动的科研资讯追踪、交互式流程导航和智能笔记系统。

## 功能特性

- 🔍 **智能资讯追踪** - 自动追踪 arXiv、GitHub、HuggingFace 最新动态
- 🗺️ **科研流程导航** - 从 Idea 到发布的全链路工具推荐
- 📝 **智能笔记系统** - PDF 智能总结、双链笔记、向量搜索
- 🤖 **AI 深度集成** - 配置化切换 LLM，支持 Groq/Ollama
- 🎨 **现代化界面** - 暗黑模式、响应式设计、流畅动画

## 技术栈

- **前端**: Next.js 14 + TypeScript + Tailwind CSS + shadcn/ui
- **后端**: FastAPI + Python 3.11
- **数据库**: PostgreSQL + pgvector
- **任务队列**: Celery + Redis
- **认证**: Clerk
- **部署**: Vercel + Render + Supabase

## 快速开始

### 前置要求

- Node.js 18+
- Python 3.11+
- Docker & Docker Compose

### 安装步骤

1. 克隆项目
```bash
git clone <repository-url>
cd ResearchFlow
```

2. 配置环境变量
```bash
cp .env.example .env
# 编辑 .env 填入你的 API keys
```

3. 启动开发环境
```bash
docker-compose up -d
```

4. 访问应用
- 前端: http://localhost:3000
- 后端 API: http://localhost:8000
- API 文档: http://localhost:8000/docs

## 配置说明

所有配置集中在 `config.yaml` 文件中：

- **LLM 配置**: 切换 Groq/Ollama，修改模型参数
- **数据源**: 启用/禁用 arXiv、GitHub、HuggingFace
- **更新频率**: 调整爬取间隔
- **UI 主题**: 自定义颜色和动画

## 项目结构

```
ResearchFlow/
├── frontend/          # Next.js 前端
├── backend/           # FastAPI 后端
├── config.yaml        # 统一配置文件
├── docker-compose.yml # Docker 编排
└── README.md          # 项目文档
```

## 开发路线图

- [x] Sprint 0: 项目初始化
- [ ] Sprint 1: 核心框架 + 资讯追踪
- [ ] Sprint 2: 科研导航 + 笔记系统
- [ ] Sprint 3: 集成优化 + 部署

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License
