// import request from '@/utils/request'

// Mock 网络数据
const networkList = [
  { id: 1, name: 'network-prod-main', type: '桥接网络', vlanId: 100, subnet: '192.168.10.0', netmask: '255.255.255.0', gateway: '192.168.10.1', dhcp: true, dhcpStart: '192.168.10.100', dhcpEnd: '192.168.10.200', platformId: 1, platformName: '平台-北京数据中心', status: '可用', vmCount: 35, bandwidth: 1000, bandwidthUnit: 'Mbps', createTime: '2024-01-05 10:00:00', updateTime: '2024-01-20 15:30:00', description: '生产环境主网络' },
  { id: 2, name: 'network-test-main', type: 'NAT网络', vlanId: 200, subnet: '192.168.20.0', netmask: '255.255.255.0', gateway: '192.168.20.1', dhcp: true, dhcpStart: '192.168.20.100', dhcpEnd: '192.168.20.200', platformId: 2, platformName: '平台-上海数据中心', status: '可用', vmCount: 20, bandwidth: 1000, bandwidthUnit: 'Mbps', createTime: '2024-01-10 14:30:00', updateTime: '2024-01-18 11:20:00', description: '测试环境主网络' },
  { id: 3, name: 'network-cache-service', type: '隔离网络', vlanId: 300, subnet: '192.168.30.0', netmask: '255.255.255.0', gateway: '192.168.30.1', dhcp: false, dhcpStart: null, dhcpEnd: null, platformId: 3, platformName: '平台-深圳数据中心', status: '可用', vmCount: 5, bandwidth: 10000, bandwidthUnit: 'Mbps', createTime: '2024-01-15 09:00:00', updateTime: '2024-01-22 16:45:00', description: '缓存服务专用网络' },
  { id: 4, name: 'network-backup-service', type: 'VLAN网络', vlanId: 400, subnet: '192.168.40.0', netmask: '255.255.255.0', gateway: '192.168.40.1', dhcp: false, dhcpStart: null, dhcpEnd: null, platformId: 4, platformName: '平台-广州测试环境', status: '可用', vmCount: 8, bandwidth: 1000, bandwidthUnit: 'Mbps', createTime: '2024-01-18 11:20:00', updateTime: '2024-01-24 09:10:00', description: '备份服务专用网络' },
  { id: 5, name: 'network-dev-team', type: 'NAT网络', vlanId: 501, subnet: '192.168.50.0', netmask: '255.255.255.0', gateway: '192.168.50.1', dhcp: true, dhcpStart: '192.168.50.50', dhcpEnd: '192.168.50.100', platformId: 1, platformName: '平台-北京数据中心', status: '可用', vmCount: 15, bandwidth: 100, bandwidthUnit: 'Mbps', createTime: '2024-01-20 16:00:00', updateTime: '2024-01-25 16:00:00', description: '研发团队网络' },
  { id: 6, name: 'network-mgmt-vlan', type: 'VLAN网络', vlanId: 10, subnet: '10.0.0.0', netmask: '255.255.255.0', gateway: '10.0.0.1', dhcp: false, dhcpStart: null, dhcpEnd: null, platformId: 1, platformName: '平台-北京数据中心', status: '可用', vmCount: 12, bandwidth: 1000, bandwidthUnit: 'Mbps', createTime: '2024-01-02 08:30:00', updateTime: '2024-01-15 10:15:00', description: '管理网络VLAN' },
  { id: 7, name: 'network-internal-comm', type: '隔离网络', vlanId: 600, subnet: '192.168.60.0', netmask: '255.255.255.0', gateway: '192.168.60.1', dhcp: false, dhcpStart: null, dhcpEnd: null, platformId: 2, platformName: '平台-上海数据中心', status: '异常', vmCount: 3, bandwidth: 1000, bandwidthUnit: 'Mbps', createTime: '2024-01-12 13:20:00', updateTime: '2024-01-23 10:15:00', description: '内部通信网络' },
  { id: 8, name: 'network-public-access', type: '桥接网络', vlanId: 700, subnet: '192.168.70.0', netmask: '255.255.255.0', gateway: '192.168.70.1', dhcp: true, dhcpStart: '192.168.70.150', dhcpEnd: '192.168.70.250', platformId: 3, platformName: '平台-深圳数据中心', status: '可用', vmCount: 10, bandwidth: 10000, bandwidthUnit: 'Mbps', createTime: '2024-01-08 15:45:00', updateTime: '2024-01-21 11:50:00', description: '公网访问网络' },
  { id: 9, name: 'network-storage-net', type: '隔离网络', vlanId: 800, subnet: '192.168.80.0', netmask: '255.255.255.0', gateway: '192.168.80.1', dhcp: false, dhcpStart: null, dhcpEnd: null, platformId: 1, platformName: '平台-北京数据中心', status: '可用', vmCount: 6, bandwidth: 10000, bandwidthUnit: 'Mbps', createTime: '2024-01-06 12:00:00', updateTime: '2024-01-19 16:20:00', description: '存储网络' },
  { id: 10, name: 'network-guest-access', type: 'NAT网络', vlanId: 900, subnet: '192.168.90.0', netmask: '255.255.255.0', gateway: '192.168.90.1', dhcp: true, dhcpStart: '192.168.90.10', dhcpEnd: '192.168.90.50', platformId: 5, platformName: '平台-杭州研发中心', status: '可用', vmCount: 2, bandwidth: 100, bandwidthUnit: 'Mbps', createTime: '2024-01-22 10:00:00', updateTime: '2024-01-25 09:30:00', description: '访客网络' }
]

// 获取网络列表
// export function getNetworkList(params) {
//   return request.get('/network/list', params)
// }
export function getNetworkList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const name = params?.name || ''
  // const type = params?.type || ''
  // const platformId = params?.platformId || ''
  
  // let filteredList = [...networkList]
  
  // if (name) {
  //   filteredList = filteredList.filter(item => item.name.includes(name))
  // }
  // if (type) {
  //   filteredList = filteredList.filter(item => item.type === type)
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
      list: networkList,
      total: networkList.length,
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

// 创建网络
// export function createNetwork(data) {
//   return request.post('/network', data)
// }
export function createNetwork(data) {
  const newNetwork = {
    id: networkList.length + 1,
    ...data,
    status: '可用',
    vmCount: 0,
    createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
  }
  networkList.push(newNetwork)
  
  const result = {
    code: 200,
    message: '创建成功',
    data: newNetwork
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 更新网络
// export function updateNetwork(id, data) {
//   return request.put(`/network/${id}`, data)
// }
export function updateNetwork(id, data) {
  const index = networkList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    networkList[index] = {
      ...networkList[index],
      ...data,
      updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
    }
    result = {
      code: 200,
      message: '更新成功',
      data: networkList[index]
    }
  } else {
    result = {
      code: 404,
      message: '网络不存在',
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

// 删除网络
// export function deleteNetwork(id) {
//   return request.delete(`/network/${id}`)
// }
export function deleteNetwork(id) {
  const index = networkList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    networkList.splice(index, 1)
    result = {
      code: 200,
      message: '删除成功',
      data: null
    }
  } else {
    result = {
      code: 404,
      message: '网络不存在',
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
