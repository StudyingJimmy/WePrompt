# WePrompt

协同式提示词管理平台 — 创建、编辑、管理你的 AI 提示词，实时 Token 计数。

## 技术栈

| 层级 | 技术 |
|---|---|
| 前端 | React 18 + Vite + TypeScript |
| 后端 | Python 3.12 + FastAPI + SQLAlchemy 2.0 |
| 数据库 | SQLite |
| Token 计数 | gpt-tokenizer（前端实时） + tiktoken（后端权威值） |

## 快速开始

### 环境要求

- Python 3.12+
- Node.js 20+

### 后端

```bash
cd backend
uv sync
uv run uvicorn app.main:app --reload
```

API 文档：http://localhost:8000/docs

### 前端

```bash
cd frontend
npm install
npm run dev
```

打开浏览器访问：http://localhost:5173

## 项目结构

```
WePrompt/
├── backend/
│   └── app/
│       ├── main.py              # 应用入口
│       ├── database.py          # 数据库连接
│       ├── models.py            # ORM 模型
│       ├── schemas.py           # Pydantic 模型
│       └── routers/
│           └── prompts.py       # Prompt CRUD API
├── frontend/
│   └── src/
│       ├── api/prompts.ts       # API 客户端
│       ├── components/          # UI 组件
│       ├── hooks/               # 自定义 Hook
│       └── App.tsx              # 根组件
└── .gitignore
```

## MVP 功能

- 创建/编辑/删除提示词
- 实时 Token 计数（输入即算，300ms 防抖）
- 提示词列表，按更新时间排序
- 一键新建，清空编辑区

## API 端点

| Method | Path | 说明 |
|---|---|---|
| POST | /api/prompts | 创建提示词 |
| GET | /api/prompts | 列表查询 |
| GET | /api/prompts/{id} | 获取单个 |
| PUT | /api/prompts/{id} | 更新提示词 |
| DELETE | /api/prompts/{id} | 删除提示词 |

## 路线图 (Post-MVP)

- 用户认证与多用户支持
- 提示词版本历史
- 分类/标签
- 模型特定 Token 计数
- 导出功能
