// import request from '@/utils/request'

// Mock 虚拟机数据
const vmList = [
  { id: 1, name: 'vm-web-001', platformId: 1, platformName: '平台-北京数据中心', status: '运行中', osType: 'CentOS 7', cpuCores: 4, cpuUsage: 35, memory: 8, memoryUsage: 62, disk: 100, diskUsage: 45, ip: '192.168.10.101', mac: '00:50:56:AA:BB:01', networkId: 1, networkName: '网络-生产环境', templateId: 1, templateName: 'template-centos-7-base', userId: 2, userName: '张三', createTime: '2024-01-10 10:00:00', updateTime: '2024-01-25 15:30:00', description: 'Web服务器' },
  { id: 2, name: 'vm-db-001', platformId: 1, platformName: '平台-北京数据中心', status: '运行中', osType: 'Ubuntu 20.04', cpuCores: 8, cpuUsage: 55, memory: 16, memoryUsage: 78, disk: 200, diskUsage: 65, ip: '192.168.10.102', mac: '00:50:56:AA:BB:02', networkId: 1, networkName: '网络-生产环境', templateId: 10, templateName: 'template-ubuntu-20-db', userId: 3, userName: '李四', createTime: '2024-01-12 14:30:00', updateTime: '2024-01-25 14:20:00', description: '数据库服务器' },
  { id: 3, name: 'vm-app-001', platformId: 2, platformName: '平台-上海数据中心', status: '运行中', osType: 'Windows Server 2019', cpuCores: 4, cpuUsage: 42, memory: 8, memoryUsage: 55, disk: 100, diskUsage: 38, ip: '192.168.20.101', mac: '00:50:56:AA:BB:03', networkId: 2, networkName: '网络-测试环境', templateId: 3, templateName: 'template-win2019-sql', userId: 6, userName: '孙七', createTime: '2024-01-15 09:15:00', updateTime: '2024-01-25 11:45:00', description: '应用服务器' },
  { id: 4, name: 'vm-dev-001', platformId: 2, platformName: '平台-上海数据中心', status: '已停止', osType: 'Windows 10', cpuCores: 4, cpuUsage: 0, memory: 8, memoryUsage: 0, disk: 100, diskUsage: 25, ip: '192.168.20.102', mac: '00:50:56:AA:BB:04', networkId: 2, networkName: '网络-测试环境', templateId: 4, templateName: 'template-win10-office', userId: 7, userName: '周八', createTime: '2024-01-18 16:00:00', updateTime: '2024-01-24 18:30:00', description: '开发测试机' },
  { id: 5, name: 'vm-k8s-001', platformId: 1, platformName: '平台-北京数据中心', status: '运行中', osType: 'CentOS 7', cpuCores: 8, cpuUsage: 68, memory: 16, memoryUsage: 72, disk: 100, diskUsage: 55, ip: '192.168.10.103', mac: '00:50:56:AA:BB:05', networkId: 1, networkName: '网络-生产环境', templateId: 9, templateName: 'template-centos-7-k8s', userId: 9, userName: '郑十', createTime: '2024-01-08 11:20:00', updateTime: '2024-01-25 15:00:00', description: 'K8s Master节点' },
  { id: 6, name: 'vm-k8s-002', platformId: 1, platformName: '平台-北京数据中心', status: '运行中', osType: 'CentOS 7', cpuCores: 8, cpuUsage: 72, memory: 16, memoryUsage: 75, disk: 100, diskUsage: 58, ip: '192.168.10.104', mac: '00:50:56:AA:BB:06', networkId: 1, networkName: '网络-生产环境', templateId: 9, templateName: 'template-centos-7-k8s', userId: 9, userName: '郑十', createTime: '2024-01-08 11:45:00', updateTime: '2024-01-25 15:05:00', description: 'K8s Worker节点' },
  { id: 7, name: 'vm-cache-001', platformId: 3, platformName: '平台-深圳数据中心', status: '异常', osType: 'CentOS 8', cpuCores: 4, cpuUsage: 0, memory: 8, memoryUsage: 0, disk: 50, diskUsage: 30, ip: '192.168.30.101', mac: '00:50:56:AA:BB:07', networkId: 3, networkName: '网络-缓存服务', templateId: 5, templateName: 'template-centos-8-docker', userId: 2, userName: '张三', createTime: '2024-01-20 14:00:00', updateTime: '2024-01-25 10:30:00', description: 'Redis缓存服务器' },
  { id: 8, name: 'vm-mq-001', platformId: 2, platformName: '平台-上海数据中心', status: '运行中', osType: 'Ubuntu 22.04', cpuCores: 2, cpuUsage: 25, memory: 4, memoryUsage: 48, disk: 50, diskUsage: 22, ip: '192.168.20.103', mac: '00:50:56:AA:BB:08', networkId: 2, networkName: '网络-测试环境', templateId: 6, templateName: 'template-ubuntu-22-dev', userId: 3, userName: '李四', createTime: '2024-01-22 10:30:00', updateTime: '2024-01-25 12:15:00', description: '消息队列服务器' },
  { id: 9, name: 'vm-file-001', platformId: 1, platformName: '平台-北京数据中心', status: '运行中', osType: 'Windows Server 2022', cpuCores: 4, cpuUsage: 18, memory: 8, memoryUsage: 35, disk: 500, diskUsage: 72, ip: '192.168.10.105', mac: '00:50:56:AA:BB:09', networkId: 1, networkName: '网络-生产环境', templateId: 7, templateName: 'template-win2022-dc', userId: 8, userName: '吴九', createTime: '2024-01-05 15:45:00', updateTime: '2024-01-25 09:00:00', description: '文件服务器' },
  { id: 10, name: 'vm-backup-001', platformId: 4, platformName: '平台-广州测试环境', status: '创建中', osType: 'CentOS 7', cpuCores: 2, cpuUsage: 0, memory: 4, memoryUsage: 0, disk: 200, diskUsage: 0, ip: '192.168.40.101', mac: '00:50:56:AA:BB:10', networkId: 4, networkName: '网络-备份服务', templateId: 1, templateName: 'template-centos-7-base', userId: 9, userName: '郑十', createTime: '2024-01-25 16:00:00', updateTime: '2024-01-25 16:00:00', description: '备份服务器' }
]

// 获取虚拟机列表
// export function getVmList(params) {
//   return request.get('/vm/list', params)
// }
export function getVmList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const name = params?.name || ''
  // const status = params?.status || ''
  // const platformId = params?.platformId || ''
  
  // let filteredList = [...vmList]
  
  // if (name) {
  //   filteredList = filteredList.filter(item => item.name.includes(name))
  // }
  // if (status) {
  //   filteredList = filteredList.filter(item => item.status === status)
  // }
  // if (platformId) {
  //   filteredList = filteredList.filter(item => item.platformId === parseInt(platformId))
  // }
  
  // const total = filteredList.length
  // const start = (page - 1) * pageSize
  // const end = start + pageSize
  // const list = filteredList.slice(start, end)
  
  const result = {
    code: 200,
    message: 'success',
    data: {
      list: vmList,
      total: vmList.length,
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

// 获取虚拟机详情
// export function getVmDetail(id) {
//   return request.get(`/vm/${id}`)
// }
export function getVmDetail(id) {
  const vm = vmList.find(item => item.id === id)
  
  let result
  if (vm) {
    result = {
      code: 200,
      message: 'success',
      data: vm
    }
  } else {
    result = {
      code: 404,
      message: '虚拟机不存在',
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

// 创建虚拟机
// export function createVm(data) {
//   return request.post('/vm', data)
// }
export function createVm(data) {
  const newVm = {
    id: vmList.length + 1,
    ...data,
    status: '创建中',
    cpuUsage: 0,
    memoryUsage: 0,
    diskUsage: 0,
    ip: '192.168.50.' + (vmList.length + 100),
    mac: '00:50:56:AA:BB:' + String(vmList.length + 11).padStart(2, '0'),
    createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
  }
  vmList.push(newVm)
  
  const result = {
    code: 200,
    message: '创建成功',
    data: newVm
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 更新虚拟机
// export function updateVm(id, data) {
//   return request.put(`/vm/${id}`, data)
// }
export function updateVm(id, data) {
  const index = vmList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    vmList[index] = {
      ...vmList[index],
      ...data,
      updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
    }
    result = {
      code: 200,
      message: '更新成功',
      data: vmList[index]
    }
  } else {
    result = {
      code: 404,
      message: '虚拟机不存在',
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

// 删除虚拟机
// export function deleteVm(id) {
//   return request.delete(`/vm/${id}`)
// }
export function deleteVm(id) {
  const index = vmList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    vmList.splice(index, 1)
    result = {
      code: 200,
      message: '删除成功',
      data: null
    }
  } else {
    result = {
      code: 404,
      message: '虚拟机不存在',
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

// 启动虚拟机
// export function startVm(id) {
//   return request.post(`/vm/${id}/start`)
// }
export function startVm(id) {
  const vm = vmList.find(item => item.id === id)
  
  let result
  if (vm) {
    vm.status = '运行中'
    vm.updateTime = new Date().toISOString().replace('T', ' ').slice(0, 19)
    result = {
      code: 200,
      message: '启动成功',
      data: vm
    }
  } else {
    result = {
      code: 404,
      message: '虚拟机不存在',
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

// 停止虚拟机
// export function stopVm(id) {
//   return request.post(`/vm/${id}/stop`)
// }
export function stopVm(id) {
  const vm = vmList.find(item => item.id === id)
  
  let result
  if (vm) {
    vm.status = '已停止'
    vm.cpuUsage = 0
    vm.memoryUsage = 0
    vm.updateTime = new Date().toISOString().replace('T', ' ').slice(0, 19)
    result = {
      code: 200,
      message: '停止成功',
      data: vm
    }
  } else {
    result = {
      code: 404,
      message: '虚拟机不存在',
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

// 重启虚拟机
// export function restartVm(id) {
//   return request.post(`/vm/${id}/restart`)
// }
export function restartVm(id) {
  const vm = vmList.find(item => item.id === id)
  
  let result
  if (vm) {
    vm.status = '运行中'
    vm.updateTime = new Date().toISOString().replace('T', ' ').slice(0, 19)
    result = {
      code: 200,
      message: '重启成功',
      data: vm
    }
  } else {
    result = {
      code: 404,
      message: '虚拟机不存在',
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
