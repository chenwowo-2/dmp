// import request from '@/utils/request'

// Mock 平台数据
const platformList = [
  { id: 1, name: '平台-北京数据中心', type: 'VMware vSphere', ip: '192.168.1.100', port: 443, status: '在线', version: '7.0.3', cpuCores: 128, cpuUsed: 45, memoryTotal: 512, memoryUsed: 62, storageTotal: 5000, storageUsed: 58, vmCount: 85, createTime: '2023-06-15 10:00:00', lastConnectTime: '2024-01-25 15:30:00', description: '北京主数据中心虚拟化平台' },
  { id: 2, name: '平台-上海数据中心', type: 'Nutanix', ip: '192.168.2.100', port: 9440, status: '在线', version: '6.5.1', cpuCores: 96, cpuUsed: 38, memoryTotal: 384, memoryUsed: 45, storageTotal: 3000, storageUsed: 42, vmCount: 62, createTime: '2023-08-20 14:30:00', lastConnectTime: '2024-01-25 15:28:00', description: '上海数据中心虚拟化平台' },
  { id: 3, name: '平台-深圳数据中心', type: '华为FusionCompute', ip: '192.168.3.100', port: 7070, status: '维护中', version: '8.0.0', cpuCores: 64, cpuUsed: 25, memoryTotal: 256, memoryUsed: 30, storageTotal: 2000, storageUsed: 35, vmCount: 28, createTime: '2023-10-10 09:15:00', lastConnectTime: '2024-01-24 18:00:00', description: '深圳数据中心虚拟化平台' },
  { id: 4, name: '平台-广州测试环境', type: '深信服HCI', ip: '192.168.4.100', port: 443, status: '在线', version: '5.5.0', cpuCores: 48, cpuUsed: 55, memoryTotal: 192, memoryUsed: 68, storageTotal: 1500, storageUsed: 72, vmCount: 45, createTime: '2023-11-05 11:20:00', lastConnectTime: '2024-01-25 15:25:00', description: '广州测试环境虚拟化平台' },
  { id: 5, name: '平台-杭州研发中心', type: 'H3C CAS', ip: '192.168.5.100', port: 8080, status: '离线', version: '7.3.0', cpuCores: 32, cpuUsed: 0, memoryTotal: 128, memoryUsed: 0, storageTotal: 1000, storageUsed: 15, vmCount: 12, createTime: '2023-12-01 16:45:00', lastConnectTime: '2024-01-20 10:00:00', description: '杭州研发中心虚拟化平台' }
]

// 获取平台列表
// export function getPlatformList(params) {
//   return request.get('/platform/list', params)
// }
export function getPlatformList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const name = params?.name || ''
  // const status = params?.status || ''
  
  // let filteredList = [...platformList]
  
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
      list: platformList,
      total: platformList.length,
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

// 获取平台详情
// export function getPlatformDetail(id) {
//   return request.get(`/platform/${id}`)
// }
export function getPlatformDetail(id) {
  const platform = platformList.find(item => item.id === id)
  
  let result
  if (platform) {
    result = {
      code: 200,
      message: 'success',
      data: platform
    }
  } else {
    result = {
      code: 404,
      message: '平台不存在',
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

// 添加平台
// export function addPlatform(data) {
//   return request.post('/platform', data)
// }
export function addPlatform(data) {
  const newPlatform = {
    id: platformList.length + 1,
    ...data,
    status: '离线',
    cpuUsed: 0,
    memoryUsed: 0,
    storageUsed: 0,
    vmCount: 0,
    createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
    lastConnectTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
  }
  platformList.push(newPlatform)
  
  const result = {
    code: 200,
    message: '添加成功',
    data: newPlatform
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 更新平台
// export function updatePlatform(id, data) {
//   return request.put(`/platform/${id}`, data)
// }
export function updatePlatform(id, data) {
  const index = platformList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    platformList[index] = {
      ...platformList[index],
      ...data
    }
    result = {
      code: 200,
      message: '更新成功',
      data: platformList[index]
    }
  } else {
    result = {
      code: 404,
      message: '平台不存在',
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

// 删除平台
// export function deletePlatform(id) {
//   return request.delete(`/platform/${id}`)
// }
export function deletePlatform(id) {
  const index = platformList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    platformList.splice(index, 1)
    result = {
      code: 200,
      message: '删除成功',
      data: null
    }
  } else {
    result = {
      code: 404,
      message: '平台不存在',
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

// 获取平台状态
// export function getPlatformStatus(id) {
//   return request.get(`/platform/${id}/status`)
// }
export function getPlatformStatus(id) {
  const platform = platformList.find(item => item.id === id)
  
  let result
  if (platform) {
    result = {
      code: 200,
      message: 'success',
      data: {
        id: platform.id,
        status: platform.status,
        cpuUsed: platform.cpuUsed,
        memoryUsed: platform.memoryUsed,
        storageUsed: platform.storageUsed,
        vmCount: platform.vmCount,
        lastConnectTime: platform.lastConnectTime
      }
    }
  } else {
    result = {
      code: 404,
      message: '平台不存在',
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
