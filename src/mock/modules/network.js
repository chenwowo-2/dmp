import Mock from 'mockjs'

const Random = Mock.Random

// 生成网络列表
const generateNetworkList = (count = 10) => {
  const list = []
  const types = ['桥接网络', 'NAT网络', '隔离网络', 'VLAN网络']
  const statuses = ['可用', '异常']
  
  for (let i = 0; i < count; i++) {
    list.push({
      id: i + 1,
      name: `network-${Random.string('lower', 3, 5)}-${Random.integer(10, 99)}`,
      type: Random.pick(types),
      vlanId: Random.integer(1, 4094),
      subnet: `${Random.integer(1, 254)}.${Random.integer(0, 255)}.${Random.integer(0, 255)}.0`,
      netmask: '255.255.255.0',
      gateway: `${Random.integer(1, 254)}.${Random.integer(0, 255)}.${Random.integer(0, 255)}.1`,
      dhcp: Random.boolean(),
      dhcpStart: `${Random.integer(1, 254)}.${Random.integer(0, 255)}.${Random.integer(0, 255)}.100`,
      dhcpEnd: `${Random.integer(1, 254)}.${Random.integer(0, 255)}.${Random.integer(0, 255)}.200`,
      platformId: Random.integer(1, 5),
      platformName: `平台-${Random.integer(1, 5)}`,
      status: Random.pick(statuses),
      vmCount: Random.integer(0, 50),
      bandwidth: Random.pick(100, 1000, 10000),
      bandwidthUnit: 'Mbps',
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      description: Random.csentence(5, 20)
    })
  }
  return list
}

let networkList = generateNetworkList(10)

export default [
  // 获取网络列表
  {
    url: '/api/network/list',
    method: 'get',
    response: ({ query }) => {
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const name = query?.name || ''
      const type = query?.type || ''
      const platformId = query?.platformId || ''
      
      let filteredList = [...networkList]
      
      if (name) {
        filteredList = filteredList.filter(item => item.name.includes(name))
      }
      if (type) {
        filteredList = filteredList.filter(item => item.type === type)
      }
      if (platformId) {
        filteredList = filteredList.filter(item => item.platformId === parseInt(platformId))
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
  
  // 创建网络
  {
    url: '/api/network',
    method: 'post',
    response: (config) => {
      const body = JSON.parse(config.body)
      const newNetwork = {
        id: networkList.length + 1,
        ...body,
        status: '可用',
        vmCount: 0,
        createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
      }
      networkList.push(newNetwork)
      
      return {
        code: 200,
        message: '创建成功',
        data: newNetwork
      }
    }
  },
  
  // 更新网络
  {
    url: '/api/network/:id',
    method: 'put',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const body = JSON.parse(config.body)
      const index = networkList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        networkList[index] = {
          ...networkList[index],
          ...body,
          updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
        }
        return {
          code: 200,
          message: '更新成功',
          data: networkList[index]
        }
      } else {
        return {
          code: 404,
          message: '网络不存在',
          data: null
        }
      }
    }
  },
  
  // 删除网络
  {
    url: '/api/network/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const index = networkList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        networkList.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null
        }
      } else {
        return {
          code: 404,
          message: '网络不存在',
          data: null
        }
      }
    }
  }
]
