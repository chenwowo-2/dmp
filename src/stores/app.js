import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  // 侧边栏折叠状态
  const sidebarCollapsed = ref(false)
  
  // 当前激活的菜单
  const activeMenu = ref('/dashboard')
  
  // 面包屑
  const breadcrumbs = ref([])
  
  // 切换侧边栏
  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }
  
  // 设置激活菜单
  const setActiveMenu = (path) => {
    activeMenu.value = path
  }
  
  // 设置面包屑
  const setBreadcrumbs = (crumbs) => {
    breadcrumbs.value = crumbs
  }
  
  // 当前选择的平台
  const currentPlatform = ref(null)
  
  // 设置当前平台
  const setCurrentPlatform = (platform) => {
    currentPlatform.value = platform
    localStorage.setItem('currentPlatform', JSON.stringify(platform))
  }
  
  // 初始化时从localStorage恢复
  const initPlatform = () => {
    const saved = localStorage.getItem('currentPlatform')
    if (saved) {
      currentPlatform.value = JSON.parse(saved)
    }
  }
  
  return {
    sidebarCollapsed,
    activeMenu,
    breadcrumbs,
    currentPlatform,
    toggleSidebar,
    setActiveMenu,
    setBreadcrumbs,
    setCurrentPlatform,
    initPlatform
  }
})
