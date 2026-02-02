# ResearchFlow 开发指南

## Sprint 0 完成情况 ✅

### 已完成的工作

#### 1. 项目架构搭建
- ✅ 前端 Next.js 项目结构
- ✅ 后端 FastAPI 项目结构
- ✅ Docker Compose 开发环境
- ✅ 统一配置中心 (config.yaml)

#### 2. 后端核心模块
- ✅ 数据库模型 (Feed, Note)
- ✅ API 路由 (feeds, notes, config)
- ✅ LLM 抽象层 (Groq + Ollama)
- ✅ 爬虫服务 (arXiv, GitHub, HuggingFace)
- ✅ Celery 任务队列

#### 3. 前端核心组件
- ✅ 布局组件 (Sidebar)
- ✅ UI 组件库 (Card, Button, Badge, Input)
- ✅ Feed 卡片组件
- ✅ API 客户端封装
- ✅ 暗黑模式主题

---

## 快速启动

### 1. 环境准备

```bash
# 克隆项目
cd ResearchFlow

# 复制环境变量
cp .env.example .env

# 编辑 .env 填入你的 API keys
# 必填项：
# - GROQ_API_KEY
# - DATABASE_URL (或使用 Docker 默认配置)
```

### 2. 使用 Docker 启动（推荐）

```bash
# 启动所有服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

服务地址：
- 前端: http://localhost:3000
- 后端 API: http://localhost:8000
- API 文档: http://localhost:8000/docs
- PostgreSQL: localhost:5432
- Redis: localhost:6379

### 3. 本地开发启动

#### 后端

```bash
cd backend

# 创建虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 安装依赖
pip install -r requirements.txt

# 启动 FastAPI
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# 启动 Celery Worker (新终端)
celery -A app.workers.celery_app worker --loglevel=info

# 启动 Celery Beat (新终端)
celery -A app.workers.celery_app beat --loglevel=info
```

#### 前端

```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

---

## 项目结构

```
ResearchFlow/
├── backend/                      # FastAPI 后端
│   ├── app/
│   │   ├── api/                  # API 路由
│   │   │   └── routes/
│   │   │       ├── feeds.py      # 资讯 API
│   │   │       ├── notes.py      # 笔记 API
│   │   │       └── config.py     # 配置 API
│   │   ├── core/                 # 核心配置
│   │   │   ├── config.py         # 配置加载
│   │   │   └── database.py       # 数据库连接
│   │   ├── models/               # 数据模型
│   │   │   ├── feed.py           # Feed 模型
│   │   │   └── note.py           # Note 模型
│   │   ├── services/             # 业务逻辑
│   │   │   ├── crawlers/         # 爬虫服务
│   │   │   │   └── crawler_service.py
│   │   │   └── llm/              # LLM 服务
│   │   │       └── llm_service.py
│   │   ├── workers/              # Celery 任务
│   │   │   ├── celery_app.py     # Celery 配置
│   │   │   └── tasks.py          # 定时任务
│   │   └── main.py               # FastAPI 入口
│   ├── requirements.txt          # Python 依赖
│   └── Dockerfile                # Docker 镜像
│
├── frontend/                     # Next.js 前端
│   ├── app/                      # App Router
│   │   ├── dashboard/            # 主面板页面
│   │   ├── navigator/            # 科研导航页面
│   │   ├── workspace/            # 笔记工作区
│   │   ├── admin/                # 配置管理
│   │   ├── layout.tsx            # 根布局
│   │   ├── page.tsx              # 首页
│   │   ├── providers.tsx         # React Query Provider
│   │   └── globals.css           # 全局样式
│   ├── components/               # React 组件
│   │   ├── features/             # 功能组件
│   │   │   └── feed-card.tsx     # Feed 卡片
│   │   ├── layout/               # 布局组件
│   │   │   └── sidebar.tsx       # 侧边栏
│   │   └── ui/                   # UI 组件库
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── badge.tsx
│   │       └── input.tsx
│   ├── lib/                      # 工具函数
│   │   ├── api.ts                # API 客户端
│   │   └── utils.ts              # 通用工具
│   ├── package.json              # Node 依赖
│   ├── tsconfig.json             # TypeScript 配置
│   ├── tailwind.config.js        # Tailwind 配置
│   └── Dockerfile.dev            # 开发环境镜像
│
├── config.yaml                   # 统一配置文件
├── docker-compose.yml            # Docker 编排
├── .env.example                  # 环境变量模板
├── .gitignore                    # Git 忽略文件
└── README.md                     # 项目文档
```

---

## 配置说明

### config.yaml

所有核心配置都在 `config.yaml` 中管理：

```yaml
# LLM 配置
llm:
  primary:
    provider: "groq"              # 主 LLM 提供商
    model: "llama-3.1-70b-versatile"
    api_key: "${GROQ_API_KEY}"

  fallback:
    provider: "ollama"            # 备用 LLM
    model: "llama3.1"
    base_url: "http://localhost:11434"

# 数据源配置
data_sources:
  arxiv:
    enabled: true
    categories: ["cs.AI", "cs.LG"]
    max_results: 50
    update_interval: 3600         # 每小时更新

  github:
    enabled: true
    topics: ["machine-learning", "llm"]
    min_stars: 100

  huggingface:
    enabled: true
    categories: ["models", "datasets"]
```

### 切换 LLM 提供商

1. 编辑 `config.yaml`
2. 修改 `llm.primary.provider` 为 `groq` 或 `ollama`
3. 调用 API 重载配置：`POST /api/config/reload`

---

## API 文档

### Feeds API

```bash
# 获取资讯列表
GET /api/feeds?skip=0&limit=20&source=arxiv&search=transformer

# 获取单个资讯
GET /api/feeds/{feed_id}
```

### Notes API

```bash
# 获取笔记列表
GET /api/notes?user_id=xxx&skip=0&limit=20

# 创建笔记
POST /api/notes
Content-Type: multipart/form-data
{
  "user_id": "xxx",
  "title": "My Note",
  "content": "...",
  "file": <PDF file>
}

# 搜索笔记
GET /api/notes/search?user_id=xxx&query=transformer
```

### Config API

```bash
# 获取当前配置
GET /api/config

# 重载配置
POST /api/config/reload
```

---

## 下一步：Sprint 1

### 目标：核心框架 + 资讯追踪（第2-5天）

#### 后端任务
- [ ] 完善爬虫服务的错误处理
- [ ] 实现向量嵌入生成
- [ ] 添加用户个性化 Feed 过滤
- [ ] 优化 Celery 任务调度

#### 前端任务
- [ ] 实现 Dashboard 页面完整布局
- [ ] 集成 TanStack Query 数据获取
- [ ] 实现无限滚动 Feed 列表
- [ ] 添加搜索和过滤功能
- [ ] 实现 Cmd+K 全局搜索

#### 测试任务
- [ ] 测试 LLM 切换功能
- [ ] 验证定时任务执行
- [ ] 测试 API 端点

---

## 常见问题

### 1. Docker 容器启动失败

```bash
# 查看日志
docker-compose logs backend

# 重新构建
docker-compose build --no-cache
docker-compose up -d
```

### 2. 数据库连接失败

检查 `.env` 中的 `DATABASE_URL` 是否正确：
```
DATABASE_URL=postgresql://researchflow:researchflow_dev@postgres:5432/researchflow
```

### 3. Celery 任务不执行

确保 Redis 正常运行：
```bash
docker-compose ps redis
```

### 4. 前端无法连接后端

检查 `NEXT_PUBLIC_API_URL` 环境变量：
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 贡献指南

1. 创建功能分支：`git checkout -b feature/xxx`
2. 提交代码：`git commit -m "feat: add xxx"`
3. 推送分支：`git push origin feature/xxx`
4. 创建 Pull Request

---

## 许可证

MIT License
