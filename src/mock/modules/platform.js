import Mock from 'mockjs'

const Random = Mock.Random

// 生成平台列表数据
const generatePlatformList = (count = 10) => {
  const list = []
  const platformTypes = ['VMware vSphere', 'Nutanix', '华为FusionCompute', '深信服HCI', 'H3C CAS']
  const statuses = ['在线', '离线', '维护中']
  
  for (let i = 0; i < count; i++) {
    list.push({
      id: i + 1,
      name: `平台-${Random.cword(3, 5)}`,
      type: Random.pick(platformTypes),
      ip: Random.ip(),
      port: Random.integer(80, 443),
      status: Random.pick(statuses),
      version: `${Random.integer(1, 10)}.${Random.integer(0, 9)}.${Random.integer(0, 9)}`,
      cpuCores: Random.integer(32, 256),
      cpuUsed: Random.integer(10, 90),
      memoryTotal: Random.integer(128, 1024),
      memoryUsed: Random.integer(20, 80),
      storageTotal: Random.integer(1000, 10000),
      storageUsed: Random.integer(20, 90),
      vmCount: Random.integer(10, 100),
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      lastConnectTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      description: Random.csentence(10, 30)
    })
  }
  return list
}

let platformList = generatePlatformList(5)

export default [
  // 获取平台列表
  {
    url: '/api/platform/list',
    method: 'get',
    response: ({ query }) => {
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const name = query?.name || ''
      const status = query?.status || ''
      
      let filteredList = [...platformList]
      
      // 搜索过滤
      if (name) {
        filteredList = filteredList.filter(item => item.name.includes(name))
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
  
  // 获取平台详情
  {
    url: '/api/platform/:id',
    method: 'get',
    response: (config) => {
      const id = parseInt(config.url.split('/').pop())
      const platform = platformList.find(item => item.id === id)
      
      if (platform) {
        return {
          code: 200,
          message: 'success',
          data: platform
        }
      } else {
        return {
          code: 404,
          message: '平台不存在',
          data: null
        }
      }
    }
  },
  
  // 添加平台
  {
    url: '/api/platform',
    method: 'post',
    response: (config) => {
      const body = JSON.parse(config.body)
      const newPlatform = {
        id: platformList.length + 1,
        ...body,
        status: '离线',
        cpuUsed: 0,
        memoryUsed: 0,
        storageUsed: 0,
        vmCount: 0,
        createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        lastConnectTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
      }
      platformList.push(newPlatform)
      
      return {
        code: 200,
        message: '添加成功',
        data: newPlatform
      }
    }
  },
  
  // 更新平台
  {
    url: '/api/platform/:id',
    method: 'put',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const body = JSON.parse(config.body)
      const index = platformList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        platformList[index] = {
          ...platformList[index],
          ...body
        }
        return {
          code: 200,
          message: '更新成功',
          data: platformList[index]
        }
      } else {
        return {
          code: 404,
          message: '平台不存在',
          data: null
        }
      }
    }
  },
  
  // 删除平台
  {
    url: '/api/platform/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const index = platformList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        platformList.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null
        }
      } else {
        return {
          code: 404,
          message: '平台不存在',
          data: null
        }
      }
    }
  },
  
  // 获取平台状态
  {
    url: '/api/platform/:id/status',
    method: 'get',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const platform = platformList.find(item => item.id === id)
      
      if (platform) {
        return {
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
        return {
          code: 404,
          message: '平台不存在',
          data: null
        }
      }
    }
  }
]
