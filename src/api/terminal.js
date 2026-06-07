// import request from '@/utils/request'

// Mock 终端数据
const terminalList = [
  { id: 1, name: 'terminal-win-001', type: 'PC客户端', osType: 'Windows 11', osVersion: '23H2', clientVersion: 'v3.2.1', ip: '192.168.100.101', mac: 'AA:BB:CC:DD:EE:01', status: '在线', userId: 2, userName: '张三', lastOnlineTime: '2024-01-25 15:45:00', location: '北京', cpu: 'Intel i7', memory: 16, disk: 512, createTime: '2024-01-10 09:00:00', updateTime: '2024-01-25 15:45:00', description: '研发部办公电脑' },
  { id: 2, name: 'terminal-win-002', type: 'PC客户端', osType: 'Windows 10', osVersion: '22H2', clientVersion: 'v3.2.1', ip: '192.168.100.102', mac: 'AA:BB:CC:DD:EE:02', status: '在线', userId: 3, userName: '李四', lastOnlineTime: '2024-01-25 15:30:00', location: '北京', cpu: 'Intel i5', memory: 8, disk: 256, createTime: '2024-01-11 10:30:00', updateTime: '2024-01-25 15:30:00', description: '研发部办公电脑' },
  { id: 3, name: 'terminal-thin-001', type: '瘦终端', osType: 'Linux', osVersion: '5.15.0', clientVersion: 'v3.2.0', ip: '192.168.100.103', mac: 'AA:BB:CC:DD:EE:03', status: '在线', userId: 6, userName: '孙七', lastOnlineTime: '2024-01-25 14:20:00', location: '上海', cpu: 'AMD Ryzen 5', memory: 8, disk: 128, createTime: '2024-01-12 14:00:00', updateTime: '2024-01-25 14:20:00', description: '测试部瘦终端' },
  { id: 4, name: 'terminal-mac-001', type: 'PC客户端', osType: 'macOS', osVersion: '14.2', clientVersion: 'v3.2.1', ip: '192.168.100.104', mac: 'AA:BB:CC:DD:EE:04', status: '离线', userId: 7, userName: '周八', lastOnlineTime: '2024-01-24 18:00:00', location: '上海', cpu: 'Apple M2', memory: 16, disk: 512, createTime: '2024-01-13 11:15:00', updateTime: '2024-01-24 18:00:00', description: '研发部Mac电脑' },
  { id: 5, name: 'terminal-mobile-001', type: '移动端', osType: 'Android', osVersion: '14.0', clientVersion: 'v3.2.2', ip: '192.168.100.105', mac: 'AA:BB:CC:DD:EE:05', status: '在线', userId: 9, userName: '郑十', lastOnlineTime: '2024-01-25 12:30:00', location: '广州', cpu: 'Snapdragon 8 Gen2', memory: 12, disk: 256, createTime: '2024-01-15 16:45:00', updateTime: '2024-01-25 12:30:00', description: '运维部测试手机' },
  { id: 6, name: 'terminal-web-001', type: 'Web端', osType: 'Windows 10', osVersion: '22H2', clientVersion: 'v3.2.1', ip: '192.168.100.106', mac: null, status: '在线', userId: 8, userName: '吴九', lastOnlineTime: '2024-01-25 15:50:00', location: '北京', cpu: 'Intel i7', memory: 32, disk: 1024, createTime: '2024-01-16 09:30:00', updateTime: '2024-01-25 15:50:00', description: '管理员Web访问' },
  { id: 7, name: 'terminal-win-003', type: 'PC客户端', osType: 'Windows 11', osVersion: '23H2', clientVersion: 'v3.2.1', ip: '192.168.100.107', mac: 'AA:BB:CC:DD:EE:07', status: '异常', userId: 2, userName: '张三', lastOnlineTime: '2024-01-25 10:15:00', location: '北京', cpu: 'Intel i5', memory: 8, disk: 256, createTime: '2024-01-17 14:20:00', updateTime: '2024-01-25 10:15:00', description: '研发部备用电脑' },
  { id: 8, name: 'terminal-thin-002', type: '瘦终端', osType: 'Linux', osVersion: '5.15.0', clientVersion: 'v3.2.0', ip: '192.168.100.108', mac: 'AA:BB:CC:DD:EE:08', status: '在线', userId: 4, userName: '王五', lastOnlineTime: '2024-01-25 15:00:00', location: '深圳', cpu: 'AMD Ryzen 5', memory: 8, disk: 128, createTime: '2024-01-18 10:00:00', updateTime: '2024-01-25 15:00:00', description: '测试部瘦终端' },
  { id: 9, name: 'terminal-ios-001', type: '移动端', osType: 'iOS', osVersion: '17.2', clientVersion: 'v3.2.2', ip: '192.168.100.109', mac: 'AA:BB:CC:DD:EE:09', status: '离线', userId: 5, userName: '赵六', lastOnlineTime: '2024-01-23 16:30:00', location: '杭州', cpu: 'Apple A16', memory: 6, disk: 128, createTime: '2024-01-19 15:30:00', updateTime: '2024-01-23 16:30:00', description: '访客iPhone' },
  { id: 10, name: 'terminal-win-004', type: 'PC客户端', osType: 'Windows 10', osVersion: '21H2', clientVersion: 'v3.1.5', ip: '192.168.100.110', mac: 'AA:BB:CC:DD:EE:10', status: '离线', userId: 3, userName: '李四', lastOnlineTime: '2024-01-22 11:45:00', location: '北京', cpu: 'Intel i3', memory: 4, disk: 128, createTime: '2024-01-20 08:45:00', updateTime: '2024-01-22 11:45:00', description: '旧版客户端测试机' }
]

// 获取终端列表
// export function getTerminalList(params) {
//   return request.get('/terminal/list', params)
// }
export function getTerminalList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const name = params?.name || ''
  // const status = params?.status || ''
  // const type = params?.type || ''
  
  // let filteredList = [...terminalList]
  
  // if (name) {
  //   filteredList = filteredList.filter(item => item.name.includes(name))
  // }
  // if (status) {
  //   filteredList = filteredList.filter(item => item.status === status)
  // }
  // if (type) {
  //   filteredList = filteredList.filter(item => item.type === type)
  // }
  
  // const total = filteredList.length
  // const start = (page - 1) * pageSize
  // const end = start + pageSize
  // const list = filteredList.slice(start, end)
  
  const result = {
    code: 200,
    message: 'success',
    data: {
      list: terminalList,
      total: terminalList.length,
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

// 获取终端详情
// export function getTerminalDetail(id) {
//   return request.get(`/terminal/${id}`)
// }
export function getTerminalDetail(id) {
  const terminal = terminalList.find(item => item.id === id)
  
  let result
  if (terminal) {
    result = {
      code: 200,
      message: 'success',
      data: terminal
    }
  } else {
    result = {
      code: 404,
      message: '终端不存在',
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

// 更新终端配置
// export function updateTerminal(id, data) {
//   return request.put(`/terminal/${id}`, data)
// }
export function updateTerminal(id, data) {
  const index = terminalList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    terminalList[index] = {
      ...terminalList[index],
      ...data,
      updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
    }
    result = {
      code: 200,
      message: '更新成功',
      data: terminalList[index]
    }
  } else {
    result = {
      code: 404,
      message: '终端不存在',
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

// 删除终端
// export function deleteTerminal(id) {
//   return request.delete(`/terminal/${id}`)
// }
export function deleteTerminal(id) {
  const index = terminalList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    terminalList.splice(index, 1)
    result = {
      code: 200,
      message: '删除成功',
      data: null
    }
  } else {
    result = {
      code: 404,
      message: '终端不存在',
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
