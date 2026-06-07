// import request from '@/utils/request'

// Mock 用户组数据
const userGroupList = [
  { id: 1, name: '用户组-管理员', code: 'GROUP_ADMIN', memberCount: 5, vmCount: 15, policyCount: 3, status: '启用', parentId: 0, parentName: null, createTime: '2023-01-01 00:00:00', updateTime: '2024-01-20 10:00:00', description: '系统管理员组' },
  { id: 2, name: '用户组-研发部', code: 'GROUP_DEV', memberCount: 25, vmCount: 45, policyCount: 5, status: '启用', parentId: 0, parentName: null, createTime: '2023-06-15 09:30:00', updateTime: '2024-01-22 14:30:00', description: '研发部门用户组' },
  { id: 3, name: '用户组-测试部', code: 'GROUP_TEST', memberCount: 15, vmCount: 20, policyCount: 4, status: '启用', parentId: 0, parentName: null, createTime: '2023-07-20 14:00:00', updateTime: '2024-01-18 11:20:00', description: '测试部门用户组' },
  { id: 4, name: '用户组-访客', code: 'GROUP_GUEST', memberCount: 10, vmCount: 2, policyCount: 1, status: '启用', parentId: 0, parentName: null, createTime: '2023-08-10 10:15:00', updateTime: '2024-01-15 16:45:00', description: '访客用户组' },
  { id: 5, name: '用户组-运维部', code: 'GROUP_OPS', memberCount: 12, vmCount: 30, policyCount: 6, status: '启用', parentId: 0, parentName: null, createTime: '2023-05-08 13:10:00', updateTime: '2024-01-23 09:30:00', description: '运维部门用户组' },
  { id: 6, name: '用户组-前端组', code: 'GROUP_FRONTEND', memberCount: 10, vmCount: 15, policyCount: 2, status: '启用', parentId: 2, parentName: '用户组-研发部', createTime: '2023-09-05 15:20:00', updateTime: '2024-01-19 14:30:00', description: '前端开发组' },
  { id: 7, name: '用户组-后端组', code: 'GROUP_BACKEND', memberCount: 12, vmCount: 20, policyCount: 2, status: '启用', parentId: 2, parentName: '用户组-研发部', createTime: '2023-09-05 15:25:00', updateTime: '2024-01-20 10:15:00', description: '后端开发组' },
  { id: 8, name: '用户组-功能测试', code: 'GROUP_FUNC_TEST', memberCount: 8, vmCount: 10, policyCount: 2, status: '启用', parentId: 3, parentName: '用户组-测试部', createTime: '2023-10-12 08:45:00', updateTime: '2024-01-17 17:15:00', description: '功能测试组' },
  { id: 9, name: '用户组-性能测试', code: 'GROUP_PERF_TEST', memberCount: 5, vmCount: 8, policyCount: 2, status: '启用', parentId: 3, parentName: '用户组-测试部', createTime: '2023-10-12 08:50:00', updateTime: '2024-01-21 11:50:00', description: '性能测试组' },
  { id: 10, name: '用户组-临时项目', code: 'GROUP_TEMP', memberCount: 3, vmCount: 5, policyCount: 1, status: '禁用', parentId: 0, parentName: null, createTime: '2024-01-15 14:20:00', updateTime: '2024-01-24 16:00:00', description: '临时项目组' }
]

// 获取用户组列表
// export function getUserGroupList(params) {
//   return request.get('/user-group/list', params)
// }
export function getUserGroupList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const name = params?.name || ''
  // const status = params?.status || ''
  
  // let filteredList = [...userGroupList]
  
  // if (name) {
  //   filteredList = filteredList.filter(item => item.name.includes(name))
  // }
  // if (status) {
  //   filteredList = filteredList.filter(item => item.status === status)
  // }
  
  // const total = filteredList.length
  // const start = (page - 1) * pageSize
  // const end = start + pageSize
  // const list = filteredList.slice(start, end)
  
  const result = {
    code: 200,
    message: 'success',
    data: {
      list: userGroupList,
      total: userGroupList.length,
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

// 创建用户组
// export function createUserGroup(data) {
//   return request.post('/user-group', data)
// }
export function createUserGroup(data) {
  const newGroup = {
    id: userGroupList.length + 1,
    ...data,
    memberCount: 0,
    vmCount: 0,
    policyCount: 0,
    createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
  }
  userGroupList.push(newGroup)
  
  const result = {
    code: 200,
    message: '创建成功',
    data: newGroup
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 更新用户组
// export function updateUserGroup(id, data) {
//   return request.put(`/user-group/${id}`, data)
// }
export function updateUserGroup(id, data) {
  const index = userGroupList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    userGroupList[index] = {
      ...userGroupList[index],
      ...data,
      updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
    }
    result = {
      code: 200,
      message: '更新成功',
      data: userGroupList[index]
    }
  } else {
    result = {
      code: 404,
      message: '用户组不存在',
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

// 删除用户组
// export function deleteUserGroup(id) {
//   return request.delete(`/user-group/${id}`)
// }
export function deleteUserGroup(id) {
  const index = userGroupList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    userGroupList.splice(index, 1)
    result = {
      code: 200,
      message: '删除成功',
      data: null
    }
  } else {
    result = {
      code: 404,
      message: '用户组不存在',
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

// 添加成员
// export function addGroupMembers(id, data) {
//   return request.post(`/user-group/${id}/members`, data)
// }
export function addGroupMembers(id, data) {
  const group = userGroupList.find(item => item.id === id)
  
  let result
  if (group) {
    group.memberCount += data?.userIds?.length || 1
    group.updateTime = new Date().toISOString().replace('T', ' ').slice(0, 19)
    
    result = {
      code: 200,
      message: '添加成功',
      data: group
    }
  } else {
    result = {
      code: 404,
      message: '用户组不存在',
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
