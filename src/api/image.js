// import request from '@/utils/request'

// Mock 镜像数据
const imageList = [
  { id: 1, name: 'image-centos-7-base', type: '系统镜像', format: 'qcow2', size: 5.2, sizeUnit: 'GB', platformId: 1, platformName: '平台-北京数据中心', status: '可用', uploadProgress: 100, osType: 'Linux', osVersion: 'CentOS 7', checksum: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', createTime: '2024-01-10 10:00:00', updateTime: '2024-01-10 10:30:00', description: 'CentOS 7基础系统镜像' },
  { id: 2, name: 'image-ubuntu-20-web', type: '系统镜像', format: 'qcow2', size: 3.8, sizeUnit: 'GB', platformId: 1, platformName: '平台-北京数据中心', status: '可用', uploadProgress: 100, osType: 'Linux', osVersion: 'Ubuntu 20.04', checksum: 'b2c3d4e5-f6a7-8901-bcde-f12345678901', createTime: '2024-01-12 14:30:00', updateTime: '2024-01-12 15:00:00', description: 'Ubuntu Web服务器镜像' },
  { id: 3, name: 'image-win2019-sql', type: '应用镜像', format: 'vmdk', size: 15.5, sizeUnit: 'GB', platformId: 2, platformName: '平台-上海数据中心', status: '可用', uploadProgress: 100, osType: 'Windows', osVersion: 'Windows Server 2019', checksum: 'c3d4e5f6-a7b8-9012-cdef-123456789012', createTime: '2024-01-15 09:00:00', updateTime: '2024-01-15 10:00:00', description: 'Windows SQL服务器镜像' },
  { id: 4, name: 'image-win10-office', type: '应用镜像', format: 'vhd', size: 12.8, sizeUnit: 'GB', platformId: 2, platformName: '平台-上海数据中心', status: '可用', uploadProgress: 100, osType: 'Windows', osVersion: 'Windows 10', checksum: 'd4e5f6a7-b8c9-0123-def1-234567890123', createTime: '2024-01-16 11:20:00', updateTime: '2024-01-16 12:00:00', description: 'Windows 10办公镜像' },
  { id: 5, name: 'image-centos-8-docker', type: '应用镜像', format: 'qcow2', size: 6.5, sizeUnit: 'GB', platformId: 3, platformName: '平台-深圳数据中心', status: '上传中', uploadProgress: 65, osType: 'Linux', osVersion: 'CentOS 8', checksum: null, createTime: '2024-01-25 14:00:00', updateTime: '2024-01-25 14:30:00', description: 'CentOS 8 Docker镜像' },
  { id: 6, name: 'image-ubuntu-22-dev', type: '系统镜像', format: 'qcow2', size: 4.2, sizeUnit: 'GB', platformId: 1, platformName: '平台-北京数据中心', status: '异常', uploadProgress: 100, osType: 'Linux', osVersion: 'Ubuntu 22.04', checksum: 'e5f6a7b8-c9d0-1234-ef12-345678901234', createTime: '2024-01-18 16:00:00', updateTime: '2024-01-20 10:00:00', description: 'Ubuntu开发环境镜像' },
  { id: 7, name: 'image-win2022-dc', type: '系统镜像', format: 'vmdk', size: 18.2, sizeUnit: 'GB', platformId: 3, platformName: '平台-深圳数据中心', status: '可用', uploadProgress: 100, osType: 'Windows', osVersion: 'Windows Server 2022', checksum: 'f6a7b8c9-d0e1-2345-f123-456789012345', createTime: '2024-01-08 13:30:00', updateTime: '2024-01-08 14:30:00', description: 'Windows域控制器镜像' },
  { id: 8, name: 'image-backup-001', type: '备份镜像', format: 'qcow2', size: 8.5, sizeUnit: 'GB', platformId: 1, platformName: '平台-北京数据中心', status: '可用', uploadProgress: 100, osType: 'Linux', osVersion: 'CentOS 7', checksum: 'a7b8c9d0-e1f2-3456-1234-567890123456', createTime: '2024-01-22 15:00:00', updateTime: '2024-01-22 15:30:00', description: '系统备份镜像' },
  { id: 9, name: 'image-win11-dev', type: '应用镜像', format: 'vhd', size: 14.2, sizeUnit: 'GB', platformId: 2, platformName: '平台-上海数据中心', status: '可用', uploadProgress: 100, osType: 'Windows', osVersion: 'Windows 11', checksum: 'b8c9d0e1-f2a3-4567-2345-678901234567', createTime: '2024-01-20 10:00:00', updateTime: '2024-01-20 11:00:00', description: 'Windows 11开发镜像' },
  { id: 10, name: 'image-centos-7-k8s', type: '应用镜像', format: 'qcow2', size: 7.8, sizeUnit: 'GB', platformId: 1, platformName: '平台-北京数据中心', status: '可用', uploadProgress: 100, osType: 'Linux', osVersion: 'CentOS 7', checksum: 'c9d0e1f2-a3b4-5678-3456-789012345678', createTime: '2024-01-14 09:00:00', updateTime: '2024-01-14 10:00:00', description: 'CentOS 7 K8s镜像' },
  { id: 11, name: 'image-ubuntu-20-db', type: '应用镜像', format: 'qcow2', size: 5.5, sizeUnit: 'GB', platformId: 3, platformName: '平台-深圳数据中心', status: '可用', uploadProgress: 100, osType: 'Linux', osVersion: 'Ubuntu 20.04', checksum: 'd0e1f2a3-b4c5-6789-4567-890123456789', createTime: '2024-01-11 14:00:00', updateTime: '2024-01-11 15:00:00', description: 'Ubuntu数据库镜像' },
  { id: 12, name: 'image-win2019-iis', type: '应用镜像', format: 'vmdk', size: 13.5, sizeUnit: 'GB', platformId: 2, platformName: '平台-上海数据中心', status: '可用', uploadProgress: 100, osType: 'Windows', osVersion: 'Windows Server 2019', checksum: 'e1f2a3b4-c5d6-7890-5678-901234567890', createTime: '2024-01-17 11:00:00', updateTime: '2024-01-17 12:00:00', description: 'Windows IIS服务器镜像' }
]

// 获取镜像列表
// export function getImageList(params) {
//   return request.get('/image/list', params)
// }
export function getImageList(params) {
  // const page = params?.page || 1
  // const pageSize = params?.pageSize || 10
  // const name = params?.name || ''
  // const type = params?.type || ''
  // const platformId = params?.platformId || ''
  
  // let filteredList = [...imageList]
  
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
      list: imageList,
      total: imageList.length,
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

// 上传镜像
// export function uploadImage(data) {
//   return request.post('/image/upload', data)
// }
export function uploadImage(data) {
  const newImage = {
    id: imageList.length + 1,
    name: `image-${Date.now()}`,
    type: '系统镜像',
    format: 'qcow2',
    size: 0,
    sizeUnit: 'GB',
    platformId: 1,
    platformName: '平台-北京数据中心',
    status: '上传中',
    uploadProgress: 0,
    osType: 'Linux',
    osVersion: 'CentOS 7',
    checksum: null,
    createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updateTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
    description: '上传的镜像'
  }
  imageList.push(newImage)
  
  const result = {
    code: 200,
    message: '上传成功',
    data: newImage
  }
  
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve(result)
  //   }, 100)
  // })
  
  return result
}

// 删除镜像
// export function deleteImage(id) {
//   return request.delete(`/image/${id}`)
// }
export function deleteImage(id) {
  const index = imageList.findIndex(item => item.id === id)
  
  let result
  if (index !== -1) {
    imageList.splice(index, 1)
    result = {
      code: 200,
      message: '删除成功',
      data: null
    }
  } else {
    result = {
      code: 404,
      message: '镜像不存在',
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

// 导出镜像
// export function exportImage(id) {
//   return request.post(`/image/${id}/export`)
// }
export function exportImage(id) {
  const image = imageList.find(item => item.id === id)
  
  let result
  if (image) {
    result = {
      code: 200,
      message: '导出成功',
      data: {
        downloadUrl: `/download/image/${id}`
      }
    }
  } else {
    result = {
      code: 404,
      message: '镜像不存在',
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
