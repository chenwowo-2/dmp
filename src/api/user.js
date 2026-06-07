// import request from '@/utils/request'

// Mock 用户数据
const userList = [
  { id: 1, username: 'admin', nickname: '系统管理员', email: 'admin@example.com', phone: '13800138001', status: '启用', role: '管理员', groupId: 1, groupName: '用户组-管理员', vmCount: 5, lastLoginTime: '2024-01-25 15:30:00', lastLoginIp: '192.168.1.100', createTime: '2023-01-01 00:00:00', updateTime: '2024-01-20 10:00:00', description: '系统超级管理员' },
  { id: 2, username: 'zhangsan', nickname: '张三', email: 'zhangsan@example.com', phone: '13800138002', status: '启用', role: '普通用户', groupId: 2, groupName: '用户组-研发部', vmCount: 3, lastLoginTime: '2024-01-25 14:20:00', lastLoginIp: '192.168.1.101', createTime: '2023-06-15 09:30:00', updateTime: '2024-01-18 16:45:00', description: '研发部员工' },
  { id: 3, username: 'lisi', nickname: '李四', email: 'lisi@example.com', phone: '13800138003', status: '启用', role: '普通用户', groupId: 2, groupName: '用户组-研发部', vmCount: 2, lastLoginTime: '2024-01-25 11:15:00', lastLoginIp: '192.168.1.102', createTime: '2023-07-20 14:00:00', updateTime: '2024-01-15 09:20:00', description: '研发部员工' },
  { id: 4, username: 'wangwu', nickname: '王五', email: 'wangwu@example.com', phone: '13800138004', status: '禁用', role: '普通用户', groupId: 3, groupName: '用户组-测试部', vmCount: 1, lastLoginTime: '2024-01-20 16:30:00', lastLoginIp: '192.168.1.103', createTime: '2023-08-10 10:15:00', updateTime: '2024-01-22 11:00:00', description: '测试部员工' },
  { id: 5, username: 'zhaoliu', nickname: '赵六', email: 'zhaoliu@example.com', phone: '13800138005', status: '启用', role: '访客', groupId: 4, groupName: '用户组-访客', vmCount: 0, lastLoginTime: '2024-01-24 09:45:00', lastLoginIp: '192.168.1.104', createTime: '2024-01-10 11:30:00', updateTime: '2024-01-10 11:30:00', description: '临时访客账号' },
  { id: 6, username: 'sunqi', nickname: '孙七', email: 'sunqi@example.com', phone: '13800138006', status: '启用', role: '普通用户', groupId: 3, groupName: '用户组-测试部', vmCount: 4, lastLoginTime: '2024-01-25 10:00:00', lastLoginIp: '192.168.1.105', createTime: '2023-09-05 15:20:00', updateTime: '2024-01-19 14:30:00', description: '测试部员工' },
  { id: 7, username: 'zhouba', nickname: '周八', email: 'zhouba@example.com', phone: '13800138007', status: '启用', role: '普通用户', groupId: 2, groupName: '用户组-研发部', vmCount: 2, lastLoginTime: '2024-01-25 13:40:00', lastLoginIp: '192.168.1.106', createTime: '2023-10-12 08:45:00', updateTime: '2024-01-17 17:15:00', description: '研发部员工' },
  { id: 8, username: 'wujiu', nickname: '吴九', email: 'wujiu@example.com', phone: '13800138008', status: '启用', role: '管理员', groupId: 1, groupName: '用户组-管理员', vmCount: 8, lastLoginTime: '2024-01-25 09:30:00', lastLoginIp: '192.168.1.107', createTime: '2023-03-20 16:00:00', updateTime: '2024-01-21 10:45:00', description: '系统管理员' },
  { id: 9, username: 'zhengshi', nickname: '郑十', email: 'zhengshi@example.com', phone: '13800138009', status: '启用', role: '普通用户', groupId: 5, groupName: '用户组-运维部', vmCount: 6, lastLoginTime: '2024-01-25 15:00:00', lastLoginIp: '192.168.1.108', createTime: '2023-05-08 13:10:00', updateTime: '2024-01-23 09:30:00', description: '运维部员工' },
  { id: 10, username: 'qianyi', nickname: '钱一', email: 'qianyi@example.com', phone: '13800138010', status: '禁用', role: '访客', groupId: 4, groupName: '用户组-访客', vmCount: 0, lastLoginTime: null, lastLoginIp: null, createTime: '2024-01-15 14:20:00', updateTime: '2024-01-15 14:20:00', description: '临时访客账号' }
]

// 获取用户列表
// export function getUserList(params) {
//   return request.get('/user/list', params)
// }
export function getUserList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const username = params?.username || ''
  // const status = params?.status || ''
  // const groupId = params?.groupId || ''
  
  // let filteredList = [...userList]
  
  // if (username) {
  //   filteredList = filteredList.filter(item => item.username.includes(username) || item.nickname.includes(username))
  // }
  // if (status) {
  //   filteredList = filteredList.filter(item => item.status === status)
  // }
  // if (groupId) {
  //   filteredList = filteredList.filter(item => item.groupId === parseInt(groupId))
  // }
  
  // const total = filteredList.length
  // const start = (page - 1) * pageSize
  // const end = start + pageSize
  // const list = filteredList.slice(start, end)
  
  const result = {
    code: 200,
    message: 'success',
    data: {
      list: userList,
      total: userList.length,
      page: 1,
      pageSize: 10
    }
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 获取用户详情
// export function getUserDetail(id) {
//   return request.get(`/user/${id}`)
// }
export function getUserDetail(id) {
  const user = userList.find(item => item.id === id)
  
  let result
  if (user) {
    result = {
      code: 200,
      message: 'success',
      data: user
    }
  } else {
    result = {
      code: 404,
      message: '用户不存在',
      data: null
    }
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 创建用户
// export function createUser(data) {
//   return request.post('/user', data)
// }
export function createUser(data) {
  const newUser = {
    id: userList.length + 1,
    ...data,
    status: '启用',
    vmCount: 0,
    lastLoginTime: null,
    lastLoginIp: null,
    createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
  }
  userList.push(newUser)
  
  const result = {
    code: 200,
    message: '创建成功',
    data: newUser
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 更新用户
// export function updateUser(id, data) {
//   return request.put(`/user/${id}`, data)
// }
export function updateUser(id, data) {
  const index = userList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    userList[index] = {
      ...userList[index],
      ...data,
      updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
    }
    result = {
      code: 200,
      message: '更新成功',
      data: userList[index]
    }
  } else {
    result = {
      code: 404,
      message: '用户不存在',
      data: null
    }
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 删除用户
// export function deleteUser(id) {
//   return request.delete(`/user/${id}`)
// }
export function deleteUser(id) {
  const index = userList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    userList.splice(index, 1)
    result = {
      code: 200,
      message: '删除成功',
      data: null
    }
  } else {
    result = {
      code: 404,
      message: '用户不存在',
      data: null
    }
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}
