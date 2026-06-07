<template>
  <el-container class="main-layout">
    <!-- 侧边栏 -->
    <el-aside :width="sidebarWidth" class="sidebar">
      <div class="logo">
        <div class="logo-content" v-if="!appStore.sidebarCollapsed">
          <img src="@/assets/images/logo.svg" alt="TP-LINK" class="logo-icon" />
          <span class="logo-subtitle">超管平台</span>
        </div>
        <span v-else class="logo-collapsed">TP</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        :collapse="appStore.sidebarCollapsed"
        :collapse-transition="false"
        router
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
      >
        <el-menu-item index="/dashboard">
          <el-icon><HomeFilled /></el-icon>
          <template #title>首页</template>
        </el-menu-item>
        
        <el-sub-menu index="/platform">
          <template #title>
            <el-icon><Monitor /></el-icon>
            <span>平台接入</span>
          </template>
          <el-menu-item index="/platform/list">平台列表</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/vm">
          <template #title>
            <el-icon><Cpu /></el-icon>
            <span>虚拟机管理</span>
          </template>
          <el-menu-item index="/vm/list">虚拟机列表</el-menu-item>
          <el-menu-item index="/vm/template">模板机管理</el-menu-item>
          <el-menu-item index="/vm/image">镜像管理</el-menu-item>
          <el-menu-item index="/vm/network">网络管理</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/user">
          <template #title>
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </template>
          <el-menu-item index="/user/list">用户列表</el-menu-item>
          <el-menu-item index="/user/group">用户组管理</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/policy">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>策略管理</span>
          </template>
          <el-menu-item index="/policy/base">基础策略</el-menu-item>
          <el-menu-item index="/policy/deploy">策略部署</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/terminal">
          <template #title>
            <el-icon><Iphone /></el-icon>
            <span>终端管理</span>
          </template>
          <el-menu-item index="/terminal/list">终端列表</el-menu-item>
          <el-menu-item index="/terminal/client">客户端管理</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    
    <el-container>
      <!-- 头部 -->
      <el-header class="header">
        <div class="header-left">
          <el-icon class="collapse-btn" @click="toggleSidebar">
            <Fold v-if="!appStore.sidebarCollapsed" />
            <Expand v-else />
          </el-icon>
          <el-breadcrumb separator="/">
            <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path">
              {{ item.title }}
            </el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <el-dropdown @command="handleCommand">
            <span class="user-info">
              <el-avatar :size="32" icon="UserFilled" />
              <span class="username">{{ userStore.userInfo.nickname || '用户' }}</span>
              <el-icon><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                <el-dropdown-item command="settings">系统设置</el-dropdown-item>
                <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      
      <!-- 主内容区 -->
      <el-main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
      
      <!-- 页脚版权信息 -->
      <el-footer class="footer" height="40px">
        <span>版权所有 © 2024 普联技术有限公司 保留所有权利</span>
      </el-footer>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'
import { ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const userStore = useUserStore()

// 侧边栏宽度
const sidebarWidth = computed(() => {
  return appStore.sidebarCollapsed ? '64px' : '210px'
})

// 当前激活菜单
const activeMenu = computed(() => {
  return route.path
})

// 面包屑
const breadcrumbs = computed(() => {
  const matched = route.matched.filter(item => item.meta && item.meta.title)
  return matched.map(item => ({
    path: item.path,
    title: item.meta.title
  }))
})

// 切换侧边栏
const toggleSidebar = () => {
  appStore.toggleSidebar()
}

// 下拉菜单命令
const handleCommand = (command) => {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'settings':
      router.push('/settings')
      break
    case 'logout':
      ElMessageBox.confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        userStore.logout()
        router.push('/login')
      }).catch(() => {})
      break
  }
}

// 监听路由变化
watch(
  () => route.path,
  (path) => {
    appStore.setActiveMenu(path)
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.main-layout {
  height: 100vh;
}

.sidebar {
  background-color: #304156;
  transition: width 0.3s;
  overflow: hidden;
  
  .logo {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    background-color: #263445;
    
    .logo-content {
      display: flex;
      align-items: center;
      padding: 0 15px;
      
      .logo-icon {
        height: 24px;
        width: auto;
        margin-right: 10px;
      }
      
      .logo-subtitle {
        font-size: 14px;
        color: #a3b4cc;
        white-space: nowrap;
      }
    }
    
    .logo-collapsed {
      font-size: 16px;
      font-weight: bold;
      color: #4ACBD6;
    }
  }
  
  .el-menu {
    border-right: none;
  }
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  padding: 0 20px;
  
  .header-left {
    display: flex;
    align-items: center;
    
    .collapse-btn {
      font-size: 20px;
      cursor: pointer;
      margin-right: 15px;
      
      &:hover {
        color: #409eff;
      }
    }
  }
  
  .header-right {
    .user-info {
      display: flex;
      align-items: center;
      cursor: pointer;
      
      .username {
        margin: 0 8px;
      }
    }
  }
}

.main-content {
  background-color: #f2f3f5;
  padding: 20px;
  overflow-y: auto;
}

.footer {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-top: 1px solid #e8e8e8;
  font-size: 12px;
  color: #999;
}

// 过渡动画
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
