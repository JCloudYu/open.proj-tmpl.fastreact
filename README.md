# React + Fastify 整合專案

這是一個現代化的全端 Web 應用程式，使用 React 前端和 Fastify 後端，支援 TypeScript、Tailwind CSS 和 SCSS。

## 技術棧

### 前端
- **React 18** - 現代化的 JavaScript 框架
- **TypeScript** - 靜態類型檢查
- **Vite** - 快速的建構工具
- **React Router DOM** - 客戶端路由
- **Tailwind CSS** - 實用優先的 CSS 框架
- **SCSS** - CSS 預處理器

### 後端
- **Fastify** - 高性能的 Node.js Web 框架
- **TypeScript** - 靜態類型檢查
- **tsx** - TypeScript 執行器

## 專案結構

```
fastreact/
├── src/
│   ├── client_/          # React 前端
│   │   ├── components/   # React 組件
│   │   ├── views/        # 頁面組件
│   │   ├── styles/       # SCSS 樣式
│   │   ├── App.tsx       # 主應用組件
│   │   └── main.tsx      # 應用入口
│   ├── server/           # Fastify 後端
│   │   ├── routes/       # API 路由
│   │   ├── types/        # TypeScript 類型定義
│   │   └── index.ts      # 伺服器入口
│   └── shared/           # 共享程式碼
├── docs/                 # 文件
├── package.json          # 專案配置
└── vite.config.ts        # Vite 配置
```

## 快速開始

### 安裝依賴

```bash
pnpm install
```

### 開發模式

同時啟動前端和後端開發伺服器：

```bash
pnpm run dev
```

或者分別啟動：

```bash
# 前端開發伺服器 (http://localhost:5173)
pnpm run dev:client

# 後端開發伺服器 (http://localhost:3000)
pnpm run dev:server
```

### 建構

```bash
# 建構前端
pnpm run build:client

# 建構後端
pnpm run build:server
```

### 類型檢查

```bash
# 檢查前端類型
pnpm run check:client

# 檢查後端類型
pnpm run check:server
```

## 功能特色

### 前端功能
- 🎨 **現代化 UI** - 使用 Tailwind CSS 和 SCSS
- 📱 **響應式設計** - 支援各種螢幕尺寸
- 🔄 **即時狀態** - API 狀態監控和伺服器時間同步
- 🎯 **TypeScript** - 完整的類型安全
- ⚡ **快速開發** - Vite 熱重載

### 後端功能
- 🚀 **高性能** - Fastify 框架
- 🔒 **類型安全** - TypeScript 支援
- 📊 **狀態 API** - 系統狀態和時間資訊
- 🔧 **開發友好** - 熱重載和錯誤處理

## 開發指南

### 新增 React 組件

1. 在 `src/client/components/` 建立新的 `.tsx` 文件
2. 使用 TypeScript 和 React Hooks
3. 應用 Tailwind CSS 類別進行樣式設計

### 新增 API 路由

1. 在 `src/server/routes/` 建立新的路由文件
2. 定義 TypeScript 類型在 `src/server/types/`
3. 在主伺服器文件中註冊路由

### 樣式開發

- 使用 Tailwind CSS 工具類進行快速樣式設計
- 在 `src/client/styles/` 中定義自定義 SCSS
- 支援變數、混合器和嵌套規則

## 環境變數

建立 `.env` 文件：

```env
# 前端配置
REACT_BIND_HOST=::1
REACT_BIND_PORT=5173

# 後端配置
API_BIND_HOST=::1
API_BIND_PORT=3000
```

## 授權

MIT License 