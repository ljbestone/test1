# 宿舍管理系统

基于 **Vue 3 + Element Plus + ECharts** 的前端宿舍管理平台，支持管理员、宿管员和学生三种角色，涵盖宿舍楼宇管理、房间分配、学生入住、报修申请、晚间签到等核心功能。

---

## 功能概览

| 角色 | 功能模块 |
|------|----------|
| **管理员 (admin)** | 首页仪表盘、宿舍楼宇管理、房间管理、学生管理、报修管理 |
| **宿管员 (user)** | 首页仪表盘、学生管理 |
| **学生 (student)** | 我的宿舍、报修申请、宿务申请、校园公告、晚间签到 |

### 核心功能

- **数据仪表盘** — ECharts 可视化展示宿舍入住率、报修统计等关键指标
- **宿舍楼宇** — 楼宇信息的增删改查
- **房间管理** — 房间分配、入住人数跟踪、关联楼宇
- **学生管理** — 学生入住登记、宿舍分配
- **报修管理** — 报修提交与处理流程跟踪
- **宿务申请** — 学生住宿相关申请（调宿、退宿等）
- **校园公告** — 公告发布与查看
- **晚间签到** — 学生每日签到记录

---

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| [Vue 3](https://vuejs.org/) | ^3.4 | 前端框架（Composition API） |
| [Vite](https://vitejs.dev/) | ^5.4 | 构建工具 |
| [Element Plus](https://element-plus.org/) | ^2.7 | UI 组件库 |
| [@element-plus/icons-vue](https://element-plus.org/en-US/component/icon.html) | ^2.3 | 图标库 |
| [Vue Router](https://router.vuejs.org/) | ^4.3 | 路由管理（Hash 模式） |
| [ECharts](https://echarts.apache.org/) | ^5.5 | 数据可视化 |
| [vue-echarts](https://github.com/ecomfe/vue-echarts) | ^6.7 | ECharts Vue 封装 |
| [xlsx](https://sheetjs.com/) | ^0.18 | Excel 导入导出 |

---

## 项目结构

```
testone/
├── index.html                   # 入口 HTML
├── package.json                 # 项目配置与依赖
├── vite.config.js               # Vite 配置
├── dist/                        # 构建产物
└── src/
    ├── main.js                  # 应用入口，全局注册 Element Plus
    ├── App.vue                  # 根组件
    ├── assets/                  # 静态资源
    │   └── login-bg.jpg         # 登录页背景
    ├── layouts/
    │   └── MainLayout.vue       # 主布局（侧边栏 + 顶栏 + 内容区）
    ├── router/
    │   └── index.js             # 路由配置 + 角色守卫
    ├── store/
    │   └── index.js             # 全局响应式状态（localStorage 持久化）
    ├── utils/
    │   ├── auth.js              # 登录认证工具
    │   └── storage.js           # localStorage 读写封装
    ├── mock/
    │   └── data.js              # 模拟数据
    ├── styles/
    │   └── global.css           # 全局样式
    └── views/
        ├── Login.vue            # 登录页
        ├── Dashboard.vue        # 仪表盘首页
        ├── Buildings.vue        # 宿舍楼宇管理
        ├── Rooms.vue            # 房间管理
        ├── Students.vue         # 学生管理
        ├── MaintenanceMgmt.vue  # 报修管理（管理端）
        └── student/
            ├── MyDormitory.vue  # 我的宿舍
            ├── Maintenance.vue  # 报修申请
            ├── Applications.vue # 宿务申请
            ├── Announcements.vue# 校园公告
            └── Checkin.vue      # 晚间签到
```

---

## 快速开始

### 环境要求

- **Node.js** >= 18
- **npm** >= 9

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

默认访问地址：`http://localhost:5173`

### 构建生产版本

```bash
npm run build
```

产物输出至 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

---

## 登录账号

系统内置模拟账号（数据存储在 localStorage）：

| 角色 | 用户名 | 密码 |
|------|--------|------|
| 管理员 | `admin` | `admin123` |
| 宿管员 | `user` | `user123` |
| 学生 | `student` | `student123` |

> 账号数据定义在 `src/utils/auth.js` 中，可根据需要修改。

---

## 路由设计

| 路径 | 页面 | 权限 |
|------|------|------|
| `/login` | 登录页 | 公开 |
| `/dashboard` | 仪表盘 | admin, user |
| `/buildings` | 宿舍楼宇 | admin |
| `/rooms` | 房间管理 | admin |
| `/students` | 学生管理 | admin, user |
| `/maintenance-mgmt` | 报修管理 | admin |
| `/my-dormitory` | 我的宿舍 | student |
| `/maintenance` | 报修申请 | student |
| `/applications` | 宿务申请 | student |
| `/announcements` | 校园公告 | student |
| `/checkin` | 晚间签到 | student |

路由守卫逻辑：
- 未登录自动跳转 `/login`
- 已登录访问 `/login` 按角色跳转对应首页
- 角色不匹配时自动重定向到对应首页

---

## 数据存储

系统使用 **localStorage** 进行数据持久化，支持的数据实体：

- 宿舍楼宇 (`buildings`)
- 房间 (`rooms`)
- 学生 (`students`)
- 报修记录 (`maintenance`)
- 宿务申请 (`applications`)
- 校园公告 (`announcements`)
- 签到记录 (`checkinRecords`)

Store (`src/store/index.js`) 提供统一的数据操作接口，所有变更即时同步到 localStorage。

---

## 主要依赖说明

- **Element Plus** — 提供表格、表单、对话框、消息提示等企业级 UI 组件
- **ECharts** — 在仪表盘页面渲染饼图、柱状图等统计图表
- **vue-echarts** — ECharts 的声明式 Vue 组件封装
- **xlsx** — 支持学生数据、房间数据的 Excel 导入导出
- **Vue Router** — 基于 Hash 模式的 SPA 路由，集成角色权限守卫

---

## License

MIT

---

*宿舍管理系统 © 2024*
