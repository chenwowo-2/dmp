// import request from '@/utils/request'

// Mock 策略数据
const policyList = [
  { id: 1, name: '策略-工作时间接入', type: '接入策略', status: '启用', priority: 10, config: { allowTime: '08:00-18:00', allowDays: ['周一', '周二', '周三', '周四', '周五'], maxSessions: 3, authType: '密码认证', allowRemember: true }, deployCount: 15, createTime: '2024-01-05 10:00:00', updateTime: '2024-01-20 15:30:00', description: '工作时间接入控制策略' },
  { id: 2, name: '策略-全时段接入', type: '接入策略', status: '启用', priority: 5, config: { allowTime: '00:00-23:59', allowDays: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'], maxSessions: 5, authType: '双因素认证', allowRemember: false }, deployCount: 8, createTime: '2024-01-08 14:30:00', updateTime: '2024-01-18 11:20:00', description: '全时段接入控制策略' },
  { id: 3, name: '策略-标准外设', type: '外设策略', status: '启用', priority: 20, config: { usb: { enable: true, readonly: false }, printer: { enable: true }, camera: { enable: false }, audio: { enable: true }, storage: { enable: true, readonly: true } }, deployCount: 25, createTime: '2024-01-10 09:00:00', updateTime: '2024-01-22 16:45:00', description: '标准外设控制策略' },
  { id: 4, name: '策略-严格外设', type: '外设策略', status: '启用', priority: 30, config: { usb: { enable: false, readonly: true }, printer: { enable: false }, camera: { enable: false }, audio: { enable: false }, storage: { enable: false, readonly: true } }, deployCount: 10, createTime: '2024-01-12 11:20:00', updateTime: '2024-01-24 09:10:00', description: '严格外设控制策略' },
  { id: 5, name: '策略-标准文件传输', type: '文件剪切策略', status: '启用', priority: 15, config: { upload: { enable: true, maxSize: 100 }, download: { enable: true, maxSize: 100 }, allowedTypes: ['doc', 'docx', 'pdf', 'xls', 'xlsx', 'ppt', 'pptx'], forbiddenTypes: ['exe', 'bat', 'sh', 'cmd'] }, deployCount: 20, createTime: '2024-01-15 16:00:00', updateTime: '2024-01-25 16:00:00', description: '标准文件传输策略' },
  { id: 6, name: '策略-禁止文件传输', type: '文件剪切策略', status: '启用', priority: 25, config: { upload: { enable: false, maxSize: 0 }, download: { enable: false, maxSize: 0 }, allowedTypes: [], forbiddenTypes: ['*'] }, deployCount: 5, createTime: '2024-01-18 10:00:00', updateTime: '2024-01-23 14:30:00', description: '禁止文件传输策略' },
  { id: 7, name: '策略-标准带宽', type: '带宽策略', status: '启用', priority: 12, config: { uploadLimit: 500, downloadLimit: 1000, unit: 'KB/s', priority: '中' }, deployCount: 30, createTime: '2024-01-08 13:30:00', updateTime: '2024-01-21 11:50:00', description: '标准带宽限制策略' },
  { id: 8, name: '策略-高带宽', type: '带宽策略', status: '启用', priority: 8, config: { uploadLimit: 2000, downloadLimit: 5000, unit: 'KB/s', priority: '高' }, deployCount: 12, createTime: '2024-01-14 09:00:00', updateTime: '2024-01-19 16:20:00', description: '高带宽限制策略' },
  { id: 9, name: '策略-标准水印', type: '水印策略', status: '启用', priority: 18, config: { enable: true, type: '文字水印', content: '内部资料 请勿外传', position: '右下角', opacity: 30, fontSize: 16 }, deployCount: 35, createTime: '2024-01-06 12:00:00', updateTime: '2024-01-20 10:15:00', description: '标准水印策略' },
  { id: 10, name: '策略-无水印', type: '水印策略', status: '启用', priority: 5, config: { enable: false, type: null, content: null, position: null, opacity: 0, fontSize: 0 }, deployCount: 3, createTime: '2024-01-22 10:00:00', updateTime: '2024-01-25 09:30:00', description: '无水印策略' },
  { id: 11, name: '策略-每日快照', type: '快照策略', status: '启用', priority: 22, config: { enable: true, autoSnapshot: true, interval: '每天', retention: 7, maxSnapshots: 10 }, deployCount: 18, createTime: '2024-01-11 15:20:00', updateTime: '2024-01-24 11:45:00', description: '每日自动快照策略' },
  { id: 12, name: '策略-每周快照', type: '快照策略', status: '启用', priority: 15, config: { enable: true, autoSnapshot: true, interval: '每周', retention: 30, maxSnapshots: 5 }, deployCount: 10, createTime: '2024-01-16 14:00:00', updateTime: '2024-01-23 10:30:00', description: '每周自动快照策略' }
]

// Mock 部署记录数据
const deployList = [
  { id: 1, policyId: 1, policyName: '策略-工作时间接入', policyType: '接入策略', targetType: '用户组', targetId: 2, targetName: '用户组-研发部', deployTime: '2024-01-20 15:30:00', deployUser: '系统管理员', status: '成功', createTime: '2024-01-20 15:30:00' },
  { id: 2, policyId: 3, policyName: '策略-标准外设', policyType: '外设策略', targetType: '用户组', targetId: 3, targetName: '用户组-测试部', deployTime: '2024-01-22 16:45:00', deployUser: '系统管理员', status: '成功', createTime: '2024-01-22 16:45:00' },
  { id: 3, policyId: 5, policyName: '策略-标准文件传输', policyType: '文件剪切策略', targetType: '用户', targetId: 2, targetName: '张三', deployTime: '2024-01-25 16:00:00', deployUser: '系统管理员', status: '成功', createTime: '2024-01-25 16:00:00' },
  { id: 4, policyId: 7, policyName: '策略-标准带宽', policyType: '带宽策略', targetType: '用户组', targetId: 5, targetName: '用户组-运维部', deployTime: '2024-01-21 11:50:00', deployUser: '系统管理员', status: '成功', createTime: '2024-01-21 11:50:00' },
  { id: 5, policyId: 9, policyName: '策略-标准水印', policyType: '水印策略', targetType: '用户组', targetId: 2, targetName: '用户组-研发部', deployTime: '2024-01-20 10:15:00', deployUser: '系统管理员', status: '成功', createTime: '2024-01-20 10:15:00' },
  { id: 6, policyId: 11, policyName: '策略-每日快照', policyType: '快照策略', targetType: '用户组', targetId: 1, targetName: '用户组-管理员', deployTime: '2024-01-24 11:45:00', deployUser: '系统管理员', status: '成功', createTime: '2024-01-24 11:45:00' },
  { id: 7, policyId: 2, policyName: '策略-全时段接入', policyType: '接入策略', targetType: '用户', targetId: 8, targetName: '吴九', deployTime: '2024-01-18 11:20:00', deployUser: '系统管理员', status: '成功', createTime: '2024-01-18 11:20:00' },
  { id: 8, policyId: 4, policyName: '策略-严格外设', policyType: '外设策略', targetType: '用户组', targetId: 4, targetName: '用户组-访客', deployTime: '2024-01-24 09:10:00', deployUser: '系统管理员', status: '成功', createTime: '2024-01-24 09:10:00' },
  { id: 9, policyId: 8, policyName: '策略-高带宽', policyType: '带宽策略', targetType: '用户', targetId: 9, targetName: '郑十', deployTime: '2024-01-19 16:20:00', deployUser: '系统管理员', status: '成功', createTime: '2024-01-19 16:20:00' },
  { id: 10, policyId: 12, policyName: '策略-每周快照', policyType: '快照策略', targetType: '用户组', targetId: 3, targetName: '用户组-测试部', deployTime: '2024-01-23 10:30:00', deployUser: '系统管理员', status: '失败', createTime: '2024-01-23 10:30:00' }
]

// 获取策略列表
// export function getPolicyList(params) {
//   return request.get('/policy/list', params)
// }
export function getPolicyList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const name = params?.name || ''
  // const type = params?.type || ''
  // const status = params?.status || ''
  
  // let filteredList = [...policyList]
  
  // if (name) {
  //   filteredList = filteredList.filter(item => item.name.includes(name))
  // }
  // if (type) {
  //   filteredList = filteredList.filter(item => item.type === type)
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
      list: policyList,
      total: policyList.length,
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

// 获取指定类型策略
// export function getPolicyByType(type) {
//   return request.get(`/policy/${encodeURIComponent(type)}`)
// }
export function getPolicyByType(type) {
  const decodedType = decodeURIComponent(type)
  const filteredList = policyList.filter(item => item.type === decodedType)
  
  const result = {
    code: 200,
    message: 'success',
    data: filteredList
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 创建策略
// export function createPolicy(data) {
//   return request.post('/policy', data)
// }
export function createPolicy(data) {
  const newPolicy = {
    id: policyList.length + 1,
    ...data,
    status: '启用',
    deployCount: 0,
    createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
  }
  policyList.push(newPolicy)
  
  const result = {
    code: 200,
    message: '创建成功',
    data: newPolicy
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 更新策略
// export function updatePolicy(id, data) {
//   return request.put(`/policy/${id}`, data)
// }
export function updatePolicy(id, data) {
  const index = policyList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    policyList[index] = {
      ...policyList[index],
      ...data,
      updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
    }
    result = {
      code: 200,
      message: '更新成功',
      data: policyList[index]
    }
  } else {
    result = {
      code: 404,
      message: '策略不存在',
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

// 删除策略
// export function deletePolicy(id) {
//   return request.delete(`/policy/${id}`)
// }
export function deletePolicy(id) {
  const index = policyList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    policyList.splice(index, 1)
    result = {
      code: 200,
      message: '删除成功',
      data: null
    }
  } else {
    result = {
      code: 404,
      message: '策略不存在',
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

// 部署策略
// export function deployPolicy(data) {
//   return request.post('/policy/deploy', data)
// }
export function deployPolicy(data) {
  const policy = policyList.find(item => item.id === data.policyId)
  
  let result
  if (policy) {
    const newDeploy = {
      id: deployList.length + 1,
      policyId: data.policyId,
      policyName: policy.name,
      policyType: policy.type,
      targetType: data.targetType,
      targetId: data.targetId,
      targetName: data.targetName,
      deployTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
      deployUser: '系统管理员',
      status: '成功',
      createTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
    }
    deployList.push(newDeploy)
    policy.deployCount++
    
    result = {
      code: 200,
      message: '部署成功',
      data: newDeploy
    }
  } else {
    result = {
      code: 404,
      message: '策略不存在',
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

// 获取部署记录
// export function getDeployList(params) {
//   return request.get('/policy/deploy/list', params)
// }
export function getDeployList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const policyId = params?.policyId || ''
  // const targetType = params?.targetType || ''
  
  // let filteredList = [...deployList]
  
  // if (policyId) {
  //   filteredList = filteredList.filter(item => item.policyId === parseInt(policyId))
  // }
  // if (targetType) {
  //   filteredList = filteredList.filter(item => item.targetType === targetType)
  // }
  
  // const total = filteredList.length
  // const start = (page - 1) * pageSize
  // const end = start + pageSize
  // const list = filteredList.slice(start, end)
  
  const result = {
    code: 200,
    message: 'success',
    data: {
      list: deployList,
      total: deployList.length,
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
