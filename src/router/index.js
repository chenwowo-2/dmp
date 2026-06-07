import { createRouter, createWebHistory } from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

NProgress.configure({ showSpinner: false })

// 路由配置
const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/Index.vue'),
    meta: { title: '登录', hidden: true }
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/Index.vue'),
        meta: { title: '首页', icon: 'HomeFilled' }
      }
    ]
  },
  {
    path: '/platform',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/platform/list',
    meta: { title: '平台接入', icon: 'Monitor' },
    children: [
      {
        path: 'list',
        name: 'PlatformList',
        component: () => import('@/views/platform/List.vue'),
        meta: { title: '平台列表', icon: 'List' }
      },
      {
        path: 'detail/:id?',
        name: 'PlatformDetail',
        component: () => import('@/views/platform/Detail.vue'),
        meta: { title: '平台详情', hidden: true }
      }
    ]
  },
  {
    path: '/vm',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/vm/list',
    meta: { title: '虚拟机管理', icon: 'Cpu' },
    children: [
      {
        path: 'list',
        name: 'VmList',
        component: () => import('@/views/vm/VmList.vue'),
        meta: { title: '虚拟机列表', icon: 'List' }
      },
      {
        path: 'template',
        name: 'TemplateList',
        component: () => import('@/views/vm/TemplateList.vue'),
        meta: { title: '模板机管理', icon: 'DocumentCopy' }
      },
      {
        path: 'image',
        name: 'ImageList',
        component: () => import('@/views/vm/ImageList.vue'),
        meta: { title: '镜像管理', icon: 'Picture' }
      },
      {
        path: 'network',
        name: 'NetworkList',
        component: () => import('@/views/vm/NetworkList.vue'),
        meta: { title: '网络管理', icon: 'Connection' }
      }
    ]
  },
  {
    path: '/user',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/user/list',
    meta: { title: '用户管理', icon: 'User' },
    children: [
      {
        path: 'list',
        name: 'UserList',
        component: () => import('@/views/user/UserList.vue'),
        meta: { title: '用户列表', icon: 'UserFilled' }
      },
      {
        path: 'group',
        name: 'UserGroupList',
        component: () => import('@/views/user/UserGroupList.vue'),
        meta: { title: '用户组管理', icon: 'UserFilled' }
      }
    ]
  },
  {
    path: '/policy',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/policy/base',
    meta: { title: '策略管理', icon: 'Setting' },
    children: [
      {
        path: 'base',
        name: 'BasePolicy',
        component: () => import('@/views/policy/BasePolicy.vue'),
        meta: { title: '基础策略', icon: 'Tools' }
      },
      {
        path: 'deploy',
        name: 'PolicyDeploy',
        component: () => import('@/views/policy/PolicyDeploy.vue'),
        meta: { title: '策略部署', icon: 'Position' }
      }
    ]
  },
  {
    path: '/terminal',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/terminal/list',
    meta: { title: '终端管理', icon: 'Iphone' },
    children: [
      {
        path: 'list',
        name: 'TerminalList',
        component: () => import('@/views/terminal/TerminalList.vue'),
        meta: { title: '终端列表', icon: 'Iphone' }
      },
      {
        path: 'client',
        name: 'ClientList',
        component: () => import('@/views/terminal/ClientList.vue'),
        meta: { title: '客户端管理', icon: 'SetUp' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '404', hidden: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  NProgress.start()
  
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 超融合平台管理系统` : '超融合平台管理系统'
  
  // 检查登录状态
  const token = localStorage.getItem('token')
  if (!token && to.path !== '/login') {
    next('/login')
  } else {
    next()
  }
})

router.afterEach(() => {
  NProgress.done()
})

export default router
