// import request from '@/utils/request'

// Mock 客户端版本数据
const clientVersionList = [
  { id: 1, version: 'v3.2.1', platform: 'Windows', status: '已发布', isLatest: true, downloadUrl: 'https://download.example.com/client/v3.2.1/windows/client.exe', packageSize: 85.5, packageSizeUnit: 'MB', checksum: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', releaseNote: '1. 新增多显示器支持\n2. 优化连接稳定性\n3. 修复已知问题', releaseTime: '2024-01-20 10:00:00', downloadCount: 5680, createTime: '2024-01-18 14:30:00', updateTime: '2024-01-20 10:00:00' },
  { id: 2, version: 'v3.2.1', platform: 'Linux', status: '已发布', isLatest: true, downloadUrl: 'https://download.example.com/client/v3.2.1/linux/client.tar.gz', packageSize: 72.3, packageSizeUnit: 'MB', checksum: 'b2c3d4e5-f6a7-8901-bcde-f12345678901', releaseNote: '1. 新增多显示器支持\n2. 优化连接稳定性\n3. 修复已知问题', releaseTime: '2024-01-20 10:00:00', downloadCount: 1250, createTime: '2024-01-18 14:35:00', updateTime: '2024-01-20 10:00:00' },
  { id: 3, version: 'v3.2.1', platform: 'macOS', status: '已发布', isLatest: true, downloadUrl: 'https://download.example.com/client/v3.2.1/macos/client.dmg', packageSize: 95.8, packageSizeUnit: 'MB', checksum: 'c3d4e5f6-a7b8-9012-cdef-123456789012', releaseNote: '1. 新增多显示器支持\n2. 优化连接稳定性\n3. 修复已知问题', releaseTime: '2024-01-20 10:00:00', downloadCount: 890, createTime: '2024-01-18 14:40:00', updateTime: '2024-01-20 10:00:00' },
  { id: 4, version: 'v3.2.0', platform: 'Windows', status: '已发布', isLatest: false, downloadUrl: 'https://download.example.com/client/v3.2.0/windows/client.exe', packageSize: 82.1, packageSizeUnit: 'MB', checksum: 'd4e5f6a7-b8c9-0123-def1-234567890123', releaseNote: '1. 优化性能\n2. 修复安全漏洞\n3. 改进用户界面', releaseTime: '2024-01-05 15:00:00', downloadCount: 8950, createTime: '2024-01-03 09:20:00', updateTime: '2024-01-05 15:00:00' },
  { id: 5, version: 'v3.2.0', platform: 'Linux', status: '已发布', isLatest: false, downloadUrl: 'https://download.example.com/client/v3.2.0/linux/client.tar.gz', packageSize: 70.5, packageSizeUnit: 'MB', checksum: 'e5f6a7b8-c9d0-1234-ef12-345678901234', releaseNote: '1. 优化性能\n2. 修复安全漏洞\n3. 改进用户界面', releaseTime: '2024-01-05 15:00:00', downloadCount: 2100, createTime: '2024-01-03 09:25:00', updateTime: '2024-01-05 15:00:00' },
  { id: 6, version: 'v3.1.5', platform: 'Windows', status: '已下线', isLatest: false, downloadUrl: 'https://download.example.com/client/v3.1.5/windows/client.exe', packageSize: 78.2, packageSizeUnit: 'MB', checksum: 'f6a7b8c9-d0e1-2345-f123-456789012345', releaseNote: '1. 修复连接问题\n2. 优化内存使用', releaseTime: '2023-12-15 11:00:00', downloadCount: 12500, createTime: '2023-12-13 16:00:00', updateTime: '2024-01-05 15:00:00' },
  { id: 7, version: 'v3.2.2', platform: 'Android', status: '测试中', isLatest: false, downloadUrl: 'https://download.example.com/client/v3.2.2/android/client.apk', packageSize: 45.6, packageSizeUnit: 'MB', checksum: 'a7b8c9d0-e1f2-3456-1234-567890123456', releaseNote: '1. 新增手势操作\n2. 优化触控体验', releaseTime: '2024-01-24 10:30:00', downloadCount: 120, createTime: '2024-01-24 10:30:00', updateTime: '2024-01-24 10:30:00' },
  { id: 8, version: 'v3.2.2', platform: 'iOS', status: '测试中', isLatest: false, downloadUrl: 'https://download.example.com/client/v3.2.2/ios/client.ipa', packageSize: 52.3, packageSizeUnit: 'MB', checksum: 'b8c9d0e1-f2a3-4567-2345-678901234567', releaseNote: '1. 新增手势操作\n2. 优化触控体验', releaseTime: '2024-01-24 10:35:00', downloadCount: 85, createTime: '2024-01-24 10:35:00', updateTime: '2024-01-24 10:35:00' },
  { id: 9, version: 'v3.1.0', platform: 'Windows', status: '已下线', isLatest: false, downloadUrl: 'https://download.example.com/client/v3.1.0/windows/client.exe', packageSize: 75.8, packageSizeUnit: 'MB', checksum: 'c9d0e1f2-a3b4-5678-3456-789012345678', releaseNote: '初始版本', releaseTime: '2023-11-20 09:00:00', downloadCount: 25000, createTime: '2023-11-18 14:00:00', updateTime: '2023-12-15 11:00:00' },
  { id: 10, version: 'v3.0.0', platform: 'Windows', status: '已下线', isLatest: false, downloadUrl: 'https://download.example.com/client/v3.0.0/windows/client.exe', packageSize: 68.5, packageSizeUnit: 'MB', checksum: 'd0e1f2a3-b4c5-6789-4567-890123456789', releaseNote: '重大版本更新', releaseTime: '2023-10-01 10:00:00', downloadCount: 35000, createTime: '2023-09-28 16:30:00', updateTime: '2023-11-20 09:00:00' }
]

// 获取客户端列表
// export function getClientList(params) {
//   return request.get('/client/list', params)
// }
export function getClientList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const platform = params?.platform || ''
  // const status = params?.status || ''
  
  // let filteredList = [...clientVersionList]
  
  // if (platform) {
  //   filteredList = filteredList.filter(item => item.platform === platform)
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
      list: clientVersionList,
      total: clientVersionList.length,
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

// 获取版本信息
// export function getClientVersion(params) {
//   return request.get('/client/version', params)
// }
export function getClientVersion(params) {
  // const platform = params?.platform || ''
  
  let latestVersions = clientVersionList.filter(item => item.isLatest)
  // if (platform) {
  //   latestVersions = latestVersions.filter(item => item.platform === platform)
  // }
  
  const result = {
    code: 200,
    message: 'success',
    data: latestVersions
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 发布新版本
// export function publishClientVersion(data) {
//   return request.post('/client/version', data)
// }
export function publishClientVersion(data) {
  const newVersion = {
    id: clientVersionList.length + 1,
    ...data,
    isLatest: false,
    downloadCount: 0,
    createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19)
  }
  clientVersionList.push(newVersion)
  
  const result = {
    code: 200,
    message: '发布成功',
    data: newVersion
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}
