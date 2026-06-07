// import request from '@/utils/request'

// Mock 模板数据
const templateList = [
  { id: 1, name: 'template-centos-7-base', platformId: 1, platformName: '平台-1', osType: 'CentOS 7', cpuCores: 4, memory: 8, disk: 100, diskFormat: 'qcow2', size: 15.5, status: '可用', vmCount: 12, createTime: '2024-01-15 10:30:00', updateTime: '2024-01-20 14:20:00', description: 'CentOS 7基础模板' },
  { id: 2, name: 'template-ubuntu-20-web', platformId: 1, platformName: '平台-1', osType: 'Ubuntu 20.04', cpuCores: 2, memory: 4, disk: 50, diskFormat: 'qcow2', size: 8.2, status: '可用', vmCount: 8, createTime: '2024-01-16 09:15:00', updateTime: '2024-01-18 11:30:00', description: 'Ubuntu Web服务器模板' },
  { id: 3, name: 'template-win2019-sql', platformId: 2, platformName: '平台-2', osType: 'Windows Server 2019', cpuCores: 8, memory: 16, disk: 200, diskFormat: 'vmdk', size: 45.8, status: '可用', vmCount: 5, createTime: '2024-01-10 14:00:00', updateTime: '2024-01-22 16:45:00', description: 'Windows SQL服务器模板' },
  { id: 4, name: 'template-win10-office', platformId: 2, platformName: '平台-2', osType: 'Windows 10', cpuCores: 4, memory: 8, disk: 100, diskFormat: 'vhd', size: 32.1, status: '可用', vmCount: 20, createTime: '2024-01-12 11:20:00', updateTime: '2024-01-25 09:10:00', description: 'Windows 10办公模板' },
  { id: 5, name: 'template-centos-8-docker', platformId: 3, platformName: '平台-3', osType: 'CentOS 8', cpuCores: 4, memory: 8, disk: 100, diskFormat: 'qcow2', size: 12.3, status: '创建中', vmCount: 0, createTime: '2024-01-25 16:00:00', updateTime: '2024-01-25 16:00:00', description: 'CentOS 8 Docker模板' },
  { id: 6, name: 'template-ubuntu-22-dev', platformId: 1, platformName: '平台-1', osType: 'Ubuntu 22.04', cpuCores: 2, memory: 4, disk: 50, diskFormat: 'qcow2', size: 6.8, status: '异常', vmCount: 3, createTime: '2024-01-08 08:45:00', updateTime: '2024-01-23 10:15:00', description: 'Ubuntu开发环境模板' },
  { id: 7, name: 'template-win2022-dc', platformId: 3, platformName: '平台-3', osType: 'Windows Server 2022', cpuCores: 8, memory: 32, disk: 200, diskFormat: 'vmdk', size: 48.5, status: '可用', vmCount: 2, createTime: '2024-01-05 13:30:00', updateTime: '2024-01-20 15:40:00', description: 'Windows域控制器模板' },
  { id: 8, name: 'template-win11-dev', platformId: 2, platformName: '平台-2', osType: 'Windows 11', cpuCores: 4, memory: 16, disk: 100, diskFormat: 'vhd', size: 35.2, status: '可用', vmCount: 15, createTime: '2024-01-18 10:00:00', updateTime: '2024-01-24 14:30:00', description: 'Windows 11开发模板' },
  { id: 9, name: 'template-centos-7-k8s', platformId: 1, platformName: '平台-1', osType: 'CentOS 7', cpuCores: 8, memory: 16, disk: 100, diskFormat: 'qcow2', size: 18.9, status: '可用', vmCount: 6, createTime: '2024-01-14 15:20:00', updateTime: '2024-01-21 11:50:00', description: 'CentOS 7 K8s节点模板' },
  { id: 10, name: 'template-ubuntu-20-db', platformId: 3, platformName: '平台-3', osType: 'Ubuntu 20.04', cpuCores: 4, memory: 16, disk: 200, diskFormat: 'qcow2', size: 10.5, status: '可用', vmCount: 4, createTime: '2024-01-11 09:30:00', updateTime: '2024-01-19 16:20:00', description: 'Ubuntu数据库服务器模板' }
]

// 获取模板列表
// export function getTemplateList(params) {
//   return request.get('/template/list', params)
// }
export function getTemplateList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const name = params?.name || ''
  // const platformId = params?.platformId || ''
  
  // let filteredList = [...templateList]
  
  // if (name) {
  //   filteredList = filteredList.filter(item => item.name.includes(name))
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
      list: templateList,
      total: templateList.length,
      page: 1,
      pageSize: 10
    }
  }
  
  // 模拟异步请求
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 创建模板
// export function createTemplate(data) {
//   return request.post('/template', data)
// }
export function createTemplate(data) {
  const newTemplate = {
    id: templateList.length + 1,
    ...data,
    status: '创建中',
    vmCount: 0,
    createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
  }
  templateList.push(newTemplate)
  
  const result = {
    code: 200,
    message: '创建成功',
    data: newTemplate
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 删除模板
// export function deleteTemplate(id) {
//   return request.delete(`/template/${id}`)
// }
export function deleteTemplate(id) {
  const index = templateList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    templateList.splice(index, 1)
    result = {
      code: 200,
      message: '删除成功',
      data: null
    }
  } else {
    result = {
      code: 404,
      message: '模板不存在',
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

// 克隆模板
// export function cloneTemplate(id) {
//   return request.post(`/template/${id}/clone`)
// }
export function cloneTemplate(id) {
  const template = templateList.find(item => item.id === id)
  
  let result
  if (template) {
    const newTemplate = {
      ...template,
      id: templateList.length + 1,
      name: `${template.name}-clone`,
      vmCount: 0,
      createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
      updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
    }
    templateList.push(newTemplate)
    
    result = {
      code: 200,
      message: '克隆成功',
      data: newTemplate
    }
  } else {
    result = {
      code: 404,
      message: '模板不存在',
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
