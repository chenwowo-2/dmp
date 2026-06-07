import Mock from 'mockjs'

const Random = Mock.Random

// 生成策略列表
const generatePolicyList = (count = 20) => {
  const list = []
  const types = ['接入策略', '外设策略', '文件剪切策略', '带宽策略', '水印策略', '快照策略']
  const statuses = ['启用', '禁用']
  
  for (let i = 0; i < count; i++) {
    const type = Random.pick(types)
    list.push({
      id: i + 1,
      name: `策略-${Random.cword(2, 4)}-${Random.integer(10, 99)}`,
      type,
      status: Random.pick(statuses),
      priority: Random.integer(1, 100),
      config: generatePolicyConfig(type),
      deployCount: Random.integer(0, 50),
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      description: Random.csentence(5, 20)
    })
  }
  return list
}

// 根据策略类型生成配置
const generatePolicyConfig = (type) => {
  const configs = {
    '接入策略': {
      allowTime: '08:00-18:00',
      allowDays: ['周一', '周二', '周三', '周四', '周五'],
      maxSessions: 3,
      authType: '密码认证',
      allowRemember: true
    },
    '外设策略': {
      usb: { enable: true, readonly: false },
      printer: { enable: true },
      camera: { enable: false },
      audio: { enable: true },
      storage: { enable: true, readonly: true }
    },
    '文件剪切策略': {
      upload: { enable: true, maxSize: 100 },
      download: { enable: true, maxSize: 100 },
      allowedTypes: ['doc', 'docx', 'pdf', 'xls', 'xlsx'],
      forbiddenTypes: ['exe', 'bat', 'sh']
    },
    '带宽策略': {
      uploadLimit: Random.integer(100, 1000),
      downloadLimit: Random.integer(100, 1000),
      unit: 'KB/s',
      priority: Random.pick(['高', '中', '低'])
    },
    '水印策略': {
      enable: true,
      type: Random.pick(['文字水印', '图片水印']),
      content: '内部资料 请勿外传',
      position: Random.pick(['左上角', '右上角', '左下角', '右下角', '居中']),
      opacity: Random.integer(10, 50),
      fontSize: Random.integer(12, 24)
    },
    '快照策略': {
      enable: true,
      autoSnapshot: true,
      interval: Random.pick(['每小时', '每天', '每周']),
      retention: Random.integer(7, 30),
      maxSnapshots: Random.integer(5, 20)
    }
  }
  return configs[type] || {}
}

let policyList = generatePolicyList(20)

// 生成部署记录
const generateDeployList = (count = 15) => {
  const list = []
  const targetTypes = ['用户', '用户组']
  
  for (let i = 0; i < count; i++) {
    list.push({
      id: i + 1,
      policyId: Random.integer(1, 20),
      policyName: `策略-${Random.integer(10, 99)}`,
      policyType: Random.pick(['接入策略', '外设策略', '文件剪切策略', '带宽策略', '水印策略', '快照策略']),
      targetType: Random.pick(targetTypes),
      targetId: Random.integer(1, 50),
      targetName: Random.pick(['用户组-A', '用户组-B', '张三', '李四', '王五']),
      deployTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      deployUser: Random.cname(),
      status: Random.pick(['成功', '失败']),
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
    })
  }
  return list
}

let deployList = generateDeployList(15)

export default [
  // 获取策略列表
  {
    url: '/api/policy/list',
    method: 'get',
    response: ({ query }) => {
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const name = query?.name || ''
      const type = query?.type || ''
      const status = query?.status || ''
      
      let filteredList = [...policyList]
      
      if (name) {
        filteredList = filteredList.filter(item => item.name.includes(name))
      }
      if (type) {
        filteredList = filteredList.filter(item => item.type === type)
      }
      if (status) {
        filteredList = filteredList.filter(item => item.status === status)
      }
      
      const total = filteredList.length
      const start = (page - 1) * pageSize
      const end = start + pageSize
      const list = filteredList.slice(start, end)
      
      return {
        code: 200,
        message: 'success',
        data: {
          list,
          total,
          page,
          pageSize
        }
      }
    }
  },
  
  // 获取指定类型策略
  {
    url: '/api/policy/:type',
    method: 'get',
    response: (config) => {
      const type = decodeURIComponent(config.url.split('/').pop())
      const filteredList = policyList.filter(item => item.type === type)
      
      return {
        code: 200,
        message: 'success',
        data: filteredList
      }
    }
  },
  
  // 创建策略
  {
    url: '/api/policy',
    method: 'post',
    response: (config) => {
      const body = JSON.parse(config.body)
      const newPolicy = {
        id: policyList.length + 1,
        ...body,
        status: '启用',
        deployCount: 0,
        createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
      }
      policyList.push(newPolicy)
      
      return {
        code: 200,
        message: '创建成功',
        data: newPolicy
      }
    }
  },
  
  // 更新策略
  {
    url: '/api/policy/:id',
    method: 'put',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const body = JSON.parse(config.body)
      const index = policyList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        policyList[index] = {
          ...policyList[index],
          ...body,
          updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
        }
        return {
          code: 200,
          message: '更新成功',
          data: policyList[index]
        }
      } else {
        return {
          code: 404,
          message: '策略不存在',
          data: null
        }
      }
    }
  },
  
  // 删除策略
  {
    url: '/api/policy/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const index = policyList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        policyList.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null
        }
      } else {
        return {
          code: 404,
          message: '策略不存在',
          data: null
        }
      }
    }
  },
  
  // 部署策略
  {
    url: '/api/policy/deploy',
    method: 'post',
    response: (config) => {
      const body = JSON.parse(config.body)
      const newDeploy = {
        id: deployList.length + 1,
        policyId: body.policyId,
        policyName: policyList.find(p => p.id === body.policyId)?.name || '',
        policyType: policyList.find(p => p.id === body.policyId)?.type || '',
        targetType: body.targetType,
        targetId: body.targetId,
        targetName: body.targetName,
        deployTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        deployUser: 'admin',
        status: '成功',
        createTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
      }
      deployList.push(newDeploy)
      
      return {
        code: 200,
        message: '部署成功',
        data: newDeploy
      }
    }
  },
  
  // 获取部署记录
  {
    url: '/api/policy/deploy/list',
    method: 'get',
    response: ({ query }) => {
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const policyId = query?.policyId || ''
      const targetType = query?.targetType || ''
      
      let filteredList = [...deployList]
      
      if (policyId) {
        filteredList = filteredList.filter(item => item.policyId === parseInt(policyId))
      }
      if (targetType) {
        filteredList = filteredList.filter(item => item.targetType === targetType)
      }
      
      const total = filteredList.length
      const start = (page - 1) * pageSize
      const end = start + pageSize
      const list = filteredList.slice(start, end)
      
      return {
        code: 200,
        message: 'success',
        data: {
          list,
          total,
          page,
          pageSize
        }
      }
    }
  }
]
