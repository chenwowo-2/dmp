# 超融合平台管理UI - 技术方案

## 环境要求

- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0

推荐使用 Node.js 18.x 或 20.x LTS版本。

## 一、项目概述

本项目是一个管理多个超融合平台的Web UI系统，采用Vue框架开发，后端接口使用Mock数据模拟。

## 二、功能模块

### 2.1 功能模块总览

```mermaid
graph TB
    A[超融合平台管理系统] --> B[平台接入]
    A --> C[虚拟机管理]
    A --> D[用户管理]
    A --> E[策略管理]
    A --> F[终端管理]
    
    C --> C1[虚拟机管理]
    C --> C2[模板机管理]
    C --> C3[镜像管理]
    C --> C4[网络管理]
    
    D --> D1[用户管理]
    D --> D2[用户组管理]
    
    E --> E1[基础策略]
    E --> E2[策略部署]
    
    E1 --> E1a[接入策略]
    E1 --> E1b[外设策略]
    E1 --> E1c[文件剪切策略]
    E1 --> E1d[带宽策略]
    E1 --> E1e[水印策略]
    E1 --> E1f[快照策略]
    
    F --> F1[终端管理]
    F --> F2[客户端管理]
```

### 2.2 各模块详细说明

#### 2.2.1 平台接入
- 平台列表展示（支持多平台）
- 添加/编辑/删除平台
- 平台连接状态监控
- 平台配置管理

#### 2.2.2 虚拟机管理
- **虚拟机管理**：创建、编辑、删除、启动、停止、重启虚拟机
- **模板机管理**：模板创建、编辑、删除、克隆
- **镜像管理**：镜像上传、删除、导入、导出
- **网络管理**：网络创建、编辑、删除、配置

#### 2.2.3 用户管理
- **用户管理**：用户CRUD、用户状态管理、权限分配
- **用户组管理**：用户组CRUD、成员管理

#### 2.2.4 策略管理
- **基础策略**：
  - 接入策略：控制用户接入权限
  - 外设策略：USB、打印机等外设控制
  - 文件剪切策略：文件传输控制
  - 带宽策略：网络带宽限制
  - 水印策略：屏幕水印配置
  - 快照策略：快照自动创建策略
- **策略部署**：将策略部署到用户/用户组

#### 2.2.5 终端管理
- **终端管理**：终端注册、状态监控、配置管理
- **客户端管理**：客户端版本管理、升级配置

## 三、技术架构

### 3.1 技术栈选型

| 类别 | 技术 | 版本 | 说明 |
|------|------|------|------|
| 框架 | Vue 3 | ^3.4.x | 采用Composition API |
| 构建工具 | Vite | ^5.x | 快速开发构建 |
| UI组件库 | Element Plus | ^2.x | 企业级UI组件 |
| 路由 | Vue Router | ^4.x | SPA路由管理 |
| 状态管理 | Pinia | ^2.x | 新一代状态管理 |
| HTTP客户端 | Axios | ^1.x | HTTP请求库 |
| Mock | Mock.js + vite-plugin-mock | - | 接口模拟 |
| 图表 | ECharts | ^5.x | 数据可视化 |
| 样式 | SCSS | - | CSS预处理器 |
| 代码规范 | ESLint + Prettier | - | 代码格式化 |

### 3.2 项目目录结构

```
code/ui-dmp/
├── public/                     # 静态资源
│   └── favicon.ico
├── src/
│   ├── api/                    # API接口定义
│   │   ├── platform.js         # 平台接入API
│   │   ├── vm.js               # 虚拟机API
│   │   ├── template.js         # 模板机API
│   │   ├── image.js            # 镜像API
│   │   ├── network.js          # 网络API
│   │   ├── user.js             # 用户API
│   │   ├── userGroup.js        # 用户组API
│   │   ├── policy.js           # 策略API
│   │   ├── terminal.js         # 终端API
│   │   └── client.js           # 客户端API
│   ├── assets/                 # 资源文件
│   │   ├── images/
│   │   └── styles/
│   │       ├── variables.scss  # SCSS变量
│   │       ├── mixins.scss     # SCSS混入
│   │       └── global.scss     # 全局样式
│   ├── components/             # 公共组件
│   │   ├── common/             # 通用组件
│   │   │   ├── Breadcrumb.vue
│   │   │   ├── Pagination.vue
│   │   │   ├── SearchForm.vue
│   │   │   └── ConfirmDialog.vue
│   │   ├── layout/             # 布局组件
│   │   │   ├── Sidebar.vue
│   │   │   ├── Header.vue
│   │   │   └── Footer.vue
│   │   └── business/           # 业务组件
│   ├── hooks/                  # 组合式函数
│   │   ├── useTable.js         # 表格通用逻辑
│   │   ├── useForm.js          # 表单通用逻辑
│   │   └── usePermission.js    # 权限逻辑
│   ├── layouts/                # 页面布局
│   │   └── MainLayout.vue
│   ├── mock/                   # Mock数据
│   │   ├── modules/            # Mock模块
│   │   │   ├── platform.js
│   │   │   ├── vm.js
│   │   │   ├── template.js
│   │   │   ├── image.js
│   │   │   ├── network.js
│   │   │   ├── user.js
│   │   │   ├── userGroup.js
│   │   │   ├── policy.js
│   │   │   ├── terminal.js
│   │   │   └── client.js
│   │   └── index.js            # Mock入口
│   ├── router/                 # 路由配置
│   │   ├── index.js
│   │   └── modules/            # 路由模块
│   │       ├── platform.js
│   │       ├── vm.js
│   │       ├── user.js
│   │       ├── policy.js
│   │       └── terminal.js
│   ├── stores/                 # 状态管理
│   │   ├── index.js
│   │   ├── user.js
│   │   ├── platform.js
│   │   └── app.js
│   ├── utils/                  # 工具函数
│   │   ├── request.js          # Axios封装
│   │   ├── auth.js             # 认证工具
│   │   ├── validate.js         # 验证工具
│   │   └── format.js           # 格式化工具
│   ├── views/                  # 页面视图
│   │   ├── platform/           # 平台接入
│   │   │   ├── List.vue
│   │   │   └── Detail.vue
│   │   ├── vm/                 # 虚拟机管理
│   │   │   ├── VmList.vue
│   │   │   ├── TemplateList.vue
│   │   │   ├── ImageList.vue
│   │   │   └── NetworkList.vue
│   │   ├── user/               # 用户管理
│   │   │   ├── UserList.vue
│   │   │   └── UserGroupList.vue
│   │   ├── policy/             # 策略管理
│   │   │   ├── BasePolicy.vue
│   │   │   └── PolicyDeploy.vue
│   │   ├── terminal/           # 终端管理
│   │   │   ├── TerminalList.vue
│   │   │   └── ClientList.vue
│   │   ├── login/              # 登录页
│   │   │   └── Index.vue
│   │   └── dashboard/          # 首页
│   │       └── Index.vue
│   ├── App.vue                 # 根组件
│   └── main.js                 # 入口文件
├── mock-docs/                  # Mock接口文档
│   └── api-docs.md
├── .env                        # 环境变量
├── .env.development
├── .env.production
├── .eslintrc.js                # ESLint配置
├── .prettierrc                 # Prettier配置
├── vite.config.js              # Vite配置
├── package.json
└── README.md
```

### 3.3 系统架构图

```mermaid
graph LR
    subgraph 前端
        A[Vue 3 App] --> B[Router]
        A --> C[Pinia Store]
        A --> D[Components]
        A --> E[Views]
    end
    
    subgraph API层
        F[API Module] --> G[Axios Request]
        G --> H[Mock Server]
    end
    
    subgraph Mock数据
        H --> I[Mock.js]
        I --> J[Mock Modules]
        J --> K[Mock Data JSON]
    end
    
    E --> F
    C --> F
```

## 四、Mock接口设计

### 4.1 平台接入接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/platform/list | 获取平台列表 |
| GET | /api/platform/:id | 获取平台详情 |
| POST | /api/platform | 添加平台 |
| PUT | /api/platform/:id | 更新平台 |
| DELETE | /api/platform/:id | 删除平台 |
| GET | /api/platform/:id/status | 获取平台状态 |

### 4.2 虚拟机管理接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/vm/list | 获取虚拟机列表 |
| GET | /api/vm/:id | 获取虚拟机详情 |
| POST | /api/vm | 创建虚拟机 |
| PUT | /api/vm/:id | 更新虚拟机 |
| DELETE | /api/vm/:id | 删除虚拟机 |
| POST | /api/vm/:id/start | 启动虚拟机 |
| POST | /api/vm/:id/stop | 停止虚拟机 |
| POST | /api/vm/:id/restart | 重启虚拟机 |

### 4.3 模板机管理接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/template/list | 获取模板列表 |
| POST | /api/template | 创建模板 |
| DELETE | /api/template/:id | 删除模板 |
| POST | /api/template/:id/clone | 克隆模板 |

### 4.4 镜像管理接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/image/list | 获取镜像列表 |
| POST | /api/image/upload | 上传镜像 |
| DELETE | /api/image/:id | 删除镜像 |
| POST | /api/image/:id/export | 导出镜像 |

### 4.5 网络管理接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/network/list | 获取网络列表 |
| POST | /api/network | 创建网络 |
| PUT | /api/network/:id | 更新网络 |
| DELETE | /api/network/:id | 删除网络 |

### 4.6 用户管理接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/user/list | 获取用户列表 |
| GET | /api/user/:id | 获取用户详情 |
| POST | /api/user | 创建用户 |
| PUT | /api/user/:id | 更新用户 |
| DELETE | /api/user/:id | 删除用户 |

### 4.7 用户组管理接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/user-group/list | 获取用户组列表 |
| POST | /api/user-group | 创建用户组 |
| PUT | /api/user-group/:id | 更新用户组 |
| DELETE | /api/user-group/:id | 删除用户组 |
| POST | /api/user-group/:id/members | 添加成员 |

### 4.8 策略管理接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/policy/list | 获取策略列表 |
| GET | /api/policy/:type | 获取指定类型策略 |
| POST | /api/policy | 创建策略 |
| PUT | /api/policy/:id | 更新策略 |
| DELETE | /api/policy/:id | 删除策略 |
| POST | /api/policy/deploy | 部署策略 |
| GET | /api/policy/deploy/list | 获取部署记录 |

### 4.9 终端管理接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/terminal/list | 获取终端列表 |
| GET | /api/terminal/:id | 获取终端详情 |
| PUT | /api/terminal/:id | 更新终端配置 |
| DELETE | /api/terminal/:id | 删除终端 |

### 4.10 客户端管理接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/client/list | 获取客户端列表 |
| GET | /api/client/version | 获取版本信息 |
| POST | /api/client/version | 发布新版本 |

## 五、页面设计

### 5.1 页面结构

```mermaid
graph TB
    A[登录页] --> B[主布局]
    B --> C[首页Dashboard]
    B --> D[平台接入]
    B --> E[虚拟机管理]
    B --> F[用户管理]
    B --> G[策略管理]
    B --> H[终端管理]
    
    E --> E1[虚拟机列表]
    E --> E2[模板机列表]
    E --> E3[镜像列表]
    E --> E4[网络列表]
    
    F --> F1[用户列表]
    F --> F2[用户组列表]
    
    G --> G1[基础策略]
    G --> G2[策略部署]
    
    H --> H1[终端列表]
    H --> H2[客户端列表]
```

### 5.2 主要页面功能

#### 首页Dashboard
- 平台状态概览
- 虚拟机统计（总数、运行中、已停止）
- 用户活跃度
- 终端在线状态
- 系统告警信息

#### 平台接入
- 平台列表（卡片/列表视图切换）
- 添加平台表单（平台名称、IP地址、认证信息）
- 平台详情（资源概览、虚拟机列表）

#### 虚拟机管理
- 虚拟机列表（支持搜索、筛选、批量操作）
- 虚拟机详情（配置信息、性能监控）
- 创建虚拟机向导

## 六、开发计划

### 阶段一：项目初始化
1. 创建Vue 3项目
2. 配置Vite构建工具
3. 安装依赖包
4. 配置ESLint和Prettier
5. 设置目录结构

### 阶段二：基础框架搭建
1. 配置路由系统
2. 配置Pinia状态管理
3. 封装Axios请求
4. 配置Mock服务
5. 实现主布局组件

### 阶段三：Mock数据开发
1. 编写各模块Mock数据
2. 配置API拦截
3. 生成接口文档

### 阶段四：功能模块开发
1. 平台接入模块
2. 虚拟机管理模块
3. 用户管理模块
4. 策略管理模块
5. 终端管理模块

### 阶段五：完善优化
1. UI细节优化
2. 交互体验提升
3. 错误处理完善
4. 性能优化

## 七、业界参考

本项目参考以下业界超融合平台管理系统的设计：

1. **VMware vCenter** - 虚拟机管理、模板管理、网络管理
2. **Nutanix Prism** - 平台接入、Dashboard设计
3. **华为FusionCompute** - 策略管理、用户管理
4. **深信服超融合** - 终端管理、客户端管理
5. **H3C CAS** - 整体UI布局、功能模块划分

## 八、注意事项

1. 所有后端接口使用Mock数据模拟
2. Mock接口文档需要自动生成并保持更新
3. UI设计遵循Element Plus设计规范
4. 代码采用Composition API风格
5. 组件保持单一职责原则
