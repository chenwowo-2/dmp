import Mock from 'mockjs'

const Random = Mock.Random

// 生成镜像列表
const generateImageList = (count = 15) => {
  const list = []
  const types = ['系统镜像', '应用镜像', '备份镜像']
  const formats = ['qcow2', 'vmdk', 'vhd', 'raw', 'iso']
  const statuses = ['可用', '上传中', '异常']
  
  for (let i = 0; i < count; i++) {
    list.push({
      id: i + 1,
      name: `image-${Random.string('lower', 3, 5)}-${Random.integer(10, 99)}`,
      type: Random.pick(types),
      format: Random.pick(formats),
      size: Random.float(0.5, 20, 2, 2),
      sizeUnit: 'GB',
      platformId: Random.integer(1, 5),
      platformName: `平台-${Random.integer(1, 5)}`,
      status: Random.pick(statuses),
      uploadProgress: Random.integer(0, 100),
      osType: Random.pick(['Linux', 'Windows']),
      osVersion: Random.pick(['CentOS 7', 'Ubuntu 20.04', 'Windows Server 2019', 'Windows 10']),
      checksum: Random.guid(),
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      description: Random.csentence(5, 20)
    })
  }
  return list
}

let imageList = generateImageList(15)

export default [
  // 获取镜像列表
  {
    url: '/api/image/list',
    method: 'get',
    response: ({ query }) => {
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const name = query?.name || ''
      const type = query?.type || ''
      const platformId = query?.platformId || ''
      
      let filteredList = [...imageList]
      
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
  
  // 上传镜像
  {
    url: '/api/image/upload',
    method: 'post',
    response: (config) => {
      const newImage = {
        id: imageList.length + 1,
        name: `image-${Random.string('lower', 3, 5)}-${Random.integer(10, 99)}`,
        type: '系统镜像',
        format: 'qcow2',
        size: Random.float(0.5, 20, 2, 2),
        sizeUnit: 'GB',
        platformId: 1,
        platformName: '平台-1',
        status: '上传中',
        uploadProgress: 0,
        osType: 'Linux',
        osVersion: 'CentOS 7',
        checksum: Random.guid(),
        createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        description: '上传的镜像'
      }
      imageList.push(newImage)
      
      return {
        code: 200,
        message: '上传成功',
        data: newImage
      }
    }
  },
  
  // 删除镜像
  {
    url: '/api/image/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const index = imageList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        imageList.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null
        }
      } else {
        return {
          code: 404,
          message: '镜像不存在',
          data: null
        }
      }
    }
  },
  
  // 导出镜像
  {
    url: '/api/image/:id/export',
    method: 'post',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const image = imageList.find(item => item.id === id)
      
      if (image) {
        return {
          code: 200,
          message: '导出成功',
          data: {
            downloadUrl: `/download/image/${id}`
          }
        }
      } else {
        return {
          code: 404,
          message: '镜像不存在',
          data: null
        }
      }
    }
  }
]
