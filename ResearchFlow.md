### ResearchFlow 项目介绍

ResearchFlow 是一个专为科研工作者打造的全生命周期高效平台，从 AI/ML 等领域的视角出发，提供自动追踪最新科研资讯（arXiv、GitHub 优质项目、大模型及 Agent）、交互式科研流程导航（Idea 生成到论文发布全链路工具推荐），以及高效资料分析与笔记系统（PDF 智能总结、双链笔记）。平台强调接口高度灵活性（配置化切换 LLM/数据源）和界面美观性，采用 Next.js 前端 + FastAPI 后端 + PostgreSQL 的现代栈，支持个性化 Feed 和零代码扩展，MVP 目标是 2 周内上线原型，实现科研工作者的“一人一站”高效闭环。

### 具体的实施计划

#### 1. 准备阶段（1 天）

- 定义核心配置中心：创建 YAML 文件（config.yaml）统一管理接口参数，包括数据源列表（arxiv、github、huggingface，默认 3 个）、LLM 提供商（groq 为主，fallback ollama，支持一键切换模型/API key）、存储适配器（supabase/pgvector）。文档化切换指南，确保零代码修改。
- 搭建项目骨架：初始化 Next.js 前端 monorepo，集成 Tailwind + shadcn/ui，FastAPI 后端 + Supabase DB（含 pgvector）。设置 Clerk Auth 和环境变量。
- UI 设计基准：确立美观规范——主色蓝灰调（--primary: #1E3A8A），卡片圆角阴影 + hover 渐变动画，全局快捷键（Cmd+K 搜索），响应式布局（桌面双栏，移动单栏）。

#### 2. Phase 1: 核心框架与资讯追踪（第 2-5 天）

- 实现后端资讯爬取：开发统一 crawl 服务（Celery 定时，每小时执行），通过 config.yaml 的 sources 钩子拉取数据，解析后用当前 LLM 生成 summary 并 embedding 存 DB。API 接口 /api/feeds 支持用户 ID 过滤和搜索。
- 前端 Dashboard：构建首页布局——左侧 Sidebar（流程导航入口）、主区无限滚动 Feed 卡片（标题 + AI 摘要 + 标签 + 跳转按钮），集成 TanStack Query 实时拉取，美观优化为虚拟列表 + 加载骨架屏。
- 灵活性集成：Admin 路由 /admin/config（仅登录可见），允许动态编辑 YAML 并重载服务。
- 美观落地：Feed 卡片使用 Framer Motion 动画入场，Tag 彩色区分类别（AI 绿、项目 橙），暗黑模式默认。
- 测试：本地跑定时任务，模拟切换 LLM（Groq -> Ollama），验证 Feed 个性化。

#### 3. Phase 2: 科研导航与笔记系统（第 6-10 天）

- 后端导航数据：静态 JSON 定义 8 个科研阶段（Idea、实验设计、执行、分析、写稿、修改、发布、协作），每个阶段含工具列表（内置链接 + AI 提示模板）。
- 前端导航页：用 React Flow 渲染交互流程图，节点点击展开工具抽屉（美观卡片 + 一键 open/jump），进度环显示用户自定义阶段。
- 笔记模块：后端 /api/notes POST 接口，支持文件上传（PDF 解析 PyMuPDF + LLM 提取总结/关键点，存 embedding）；GET /api/notes/search 用向量相似搜索。
- 前端 Workspace：全屏 Markdown 编辑器（Tiptap），侧边 PDF.js 预览 + 高亮注解，拖拽上传按钮，AI 浮动按钮一键总结。双链链接 + 标签云，美观为分屏布局 + 无缝滚动。
- 灵活性增强：笔记 AI 调用复用 config 中的 LLM switch，导航工具支持用户自定义 JSON 扩展。
- 美观优化：流程图连线动画，笔记编辑器语法高亮（LaTeX 支持 $$公式$$），全局搜索弹窗如 Raycast。

#### 4. Phase 3: 集成、优化与部署（第 11-14 天）

- 全站集成：首页嵌入导航小图和笔记快捷入口，AI Chatbot（浮动右下）查询全平台内容（RAG on feeds/notes）。
- 性能 & 美观调优：Next.js Image 优化、PWA 离线支持，A/B 测试卡片密度（默认紧凑），添加主题切换器。
- 灵活性验证：编写测试脚本，切换 2 个 LLM/源，检查 summary 一致性；监控日志（接口失败 fallback）。
- 部署：Vercel 前端（自动 CI/CD）、Render 后端 + Supabase DB，配置域名 + HTTPS。Env 安全（Secrets）。
- 用户测试：邀请 5-10 名科研用户，收集反馈（UI NPS、美观截图、切换易用性）。

#### 5. 验收与扩展标准

- 功能验收：资讯实时更新 >95%、笔记总结准确 >85%、导航覆盖全生命周期。
- 灵活性：接口切换时间 <1 分钟，重载无数据丢失。
- 美观性：加载 <2s，移动适配 100%，用户反馈“专业简洁”。
- 扩展预留：钩子支持新模块（e.g., Agent playground），开源 GitHub repo 后社区贡献 config。
- 文档：README + Figma wireframes + API Swagger，预算追踪（<20 美元/月）。

这个计划结构清晰、可执行，总时长 2 周。如果确认，我们可细化任意 Phase（如“Phase 1 加具体 Prompt 模板”）。**你的调整点**？如“导航阶段顺序改成 X”或“美观加学术图标”？继续迭代！