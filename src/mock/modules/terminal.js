import Mock from 'mockjs'

const Random = Mock.Random

// 生成终端列表
const generateTerminalList = (count = 30) => {
  const list = []
  const statuses = ['在线', '离线', '异常']
  const types = ['瘦终端', 'PC客户端', '移动端', 'Web端']
  const osTypes = ['Windows 10', 'Windows 11', 'Linux', 'Android', 'iOS', 'macOS']
  
  for (let i = 0; i < count; i++) {
    list.push({
      id: i + 1,
      name: `terminal-${Random.string('lower', 3, 5)}-${Random.integer(100, 999)}`,
      type: Random.pick(types),
      osType: Random.pick(osTypes),
      osVersion: `${Random.integer(1, 20)}.${Random.integer(0, 9)}`,
      clientVersion: `v${Random.integer(1, 5)}.${Random.integer(0, 9)}.${Random.integer(0, 99)}`,
      ip: Random.ip(),
      mac: Random.mac(),
      status: Random.pick(statuses),
      userId: Random.integer(1, 50),
      userName: `用户${Random.cname()}`,
      lastOnlineTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      location: Random.city(),
      cpu: Random.pick(['Intel i5', 'Intel i7', 'AMD Ryzen 5', 'AMD Ryzen 7']),
      memory: Random.pick(4, 8, 16, 32),
      disk: Random.pick(128, 256, 512, 1024),
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      description: Random.csentence(5, 20)
    })
  }
  return list
}

let terminalList = generateTerminalList(30)

export default [
  // 获取终端列表
  {
    url: '/api/terminal/list',
    method: 'get',
    response: ({ query }) => {
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const name = query?.name || ''
      const status = query?.status || ''
      const type = query?.type || ''
      
      let filteredList = [...terminalList]
      
      if (name) {
        filteredList = filteredList.filter(item => item.name.includes(name))
      }
      if (status) {
        filteredList = filteredList.filter(item => item.status === status)
      }
      if (type) {
        filteredList = filteredList.filter(item => item.type === type)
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
  
  // 获取终端详情
  {
    url: '/api/terminal/:id',
    method: 'get',
    response: (config) => {
      const id = parseInt(config.url.split('/').pop())
      const terminal = terminalList.find(item => item.id === id)
      
      if (terminal) {
        return {
          code: 200,
          message: 'success',
          data: terminal
        }
      } else {
        return {
          code: 404,
          message: '终端不存在',
          data: null
        }
      }
    }
  },
  
  // 更新终端配置
  {
    url: '/api/terminal/:id',
    method: 'put',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const body = JSON.parse(config.body)
      const index = terminalList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        terminalList[index] = {
          ...terminalList[index],
          ...body,
          updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
        }
        return {
          code: 200,
          message: '更新成功',
          data: terminalList[index]
        }
      } else {
        return {
          code: 404,
          message: '终端不存在',
          data: null
        }
      }
    }
  },
  
  // 删除终端
  {
    url: '/api/terminal/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const index = terminalList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        terminalList.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null
        }
      } else {
        return {
          code: 404,
          message: '终端不存在',
          data: null
        }
      }
    }
  }
]
