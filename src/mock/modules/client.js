import Mock from 'mockjs'

const Random = Mock.Random

// 生成客户端版本列表
const generateClientVersionList = (count = 10) => {
  const list = []
  const platforms = ['Windows', 'Linux', 'macOS', 'Android', 'iOS']
  const statuses = ['已发布', '测试中', '已下线']
  
  for (let i = 0; i < count; i++) {
    list.push({
      id: i + 1,
      version: `v${Random.integer(1, 5)}.${Random.integer(0, 9)}.${Random.integer(0, 99)}`,
      platform: Random.pick(platforms),
      status: Random.pick(statuses),
      isLatest: i < 3,
      downloadUrl: `https://download.example.com/client/${Random.string('lower', 8)}.exe`,
      packageSize: Random.float(10, 200, 2, 2),
      packageSizeUnit: 'MB',
      checksum: Random.guid(),
      releaseNote: Random.csentence(20, 50),
      releaseTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      downloadCount: Random.integer(100, 10000),
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
    })
  }
  return list
}

let clientVersionList = generateClientVersionList(10)

export default [
  // 获取客户端列表
  {
    url: '/api/client/list',
    method: 'get',
    response: ({ query }) => {
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const platform = query?.platform || ''
      const status = query?.status || ''
      
      let filteredList = [...clientVersionList]
      
      if (platform) {
        filteredList = filteredList.filter(item => item.platform === platform)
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
  
  // 获取版本信息
  {
    url: '/api/client/version',
    method: 'get',
    response: ({ query }) => {
      const platform = query?.platform || ''
      
      let latestVersions = clientVersionList.filter(item => item.isLatest)
      if (platform) {
        latestVersions = latestVersions.filter(item => item.platform === platform)
      }
      
      return {
        code: 200,
        message: 'success',
        data: latestVersions
      }
    }
  },
  
  // 添加客户端版本
  {
    url: '/api/client',
    method: 'post',
    response: (config) => {
      const body = JSON.parse(config.body)
      const newVersion = {
        id: clientVersionList.length + 1,
        ...body,
        isLatest: false,
        downloadCount: 0,
        createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
      }
      clientVersionList.push(newVersion)
      
      return {
        code: 200,
        message: '添加成功',
        data: newVersion
      }
    }
  },
  
  // 更新客户端版本
  {
    url: '/api/client/:id',
    method: 'put',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const body = JSON.parse(config.body)
      const index = clientVersionList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        clientVersionList[index] = {
          ...clientVersionList[index],
          ...body,
          updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
        }
        return {
          code: 200,
          message: '更新成功',
          data: clientVersionList[index]
        }
      } else {
        return {
          code: 404,
          message: '版本不存在',
          data: null
        }
      }
    }
  },
  
  // 删除客户端版本
  {
    url: '/api/client/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const index = clientVersionList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        clientVersionList.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null
        }
      } else {
        return {
          code: 404,
          message: '版本不存在',
          data: null
        }
      }
    }
  }
]
