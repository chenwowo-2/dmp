import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  // 状态
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{}'))
  const permissions = ref(JSON.parse(localStorage.getItem('permissions') || '[]'))

  // 设置Token
  const setToken = (newToken) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  // 设置用户信息
  const setUserInfo = (info) => {
    userInfo.value = info
    localStorage.setItem('userInfo', JSON.stringify(info))
  }

  // 设置权限
  const setPermissions = (perms) => {
    permissions.value = perms
    localStorage.setItem('permissions', JSON.stringify(perms))
  }

  // 登录
  const login = async (loginForm) => {
    // 这里调用登录API，暂时使用mock
    const mockToken = 'mock-token-' + Date.now()
    setToken(mockToken)
    
    const mockUserInfo = {
      id: 1,
      username: loginForm.username,
      nickname: '管理员',
      avatar: '',
      email: 'admin@example.com',
      phone: '13800138000',
      roles: ['admin']
    }
    setUserInfo(mockUserInfo)
    
    const mockPermissions = ['*']
    setPermissions(mockPermissions)
    
    return { success: true }
  }

  // 登出
  const logout = () => {
    token.value = ''
    userInfo.value = {}
    permissions.value = []
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    localStorage.removeItem('permissions')
  }

  // 检查是否有权限
  const hasPermission = (permission) => {
    if (permissions.value.includes('*')) return true
    return permissions.value.includes(permission)
  }

  return {
    token,
    userInfo,
    permissions,
    setToken,
    setUserInfo,
    setPermissions,
    login,
    logout,
    hasPermission
  }
})
