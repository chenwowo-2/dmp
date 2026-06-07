import Mock from 'mockjs'

const Random = Mock.Random

// 生成模板列表
const generateTemplateList = (count = 10) => {
  const list = []
  const osTypes = ['CentOS 7', 'CentOS 8', 'Ubuntu 20.04', 'Ubuntu 22.04', 'Windows Server 2019', 'Windows Server 2022', 'Windows 10', 'Windows 11']
  
  for (let i = 0; i < count; i++) {
    list.push({
      id: i + 1,
      name: `template-${Random.string('lower', 3, 5)}-${Random.integer(10, 99)}`,
      platformId: Random.integer(1, 5),
      platformName: `平台-${Random.integer(1, 5)}`,
      osType: Random.pick(osTypes),
      cpuCores: Random.pick(2, 4, 8),
      memory: Random.pick(4, 8, 16, 32),
      disk: Random.pick(50, 100, 200),
      diskFormat: Random.pick('qcow2', 'vmdk', 'vhd', 'raw'),
      size: Random.float(1, 50, 2, 2),
      status: Random.pick('可用', '创建中', '异常'),
      vmCount: Random.integer(0, 50),
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      description: Random.csentence(5, 20)
    })
  }
  return list
}

let templateList = generateTemplateList(10)

export default [
  // 获取模板列表
  {
    url: '/api/template/list',
    method: 'get',
    response: ({ query }) => {
      console.log('mock template query:', query)
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const name = query?.name || ''
      const platformId = query?.platformId || ''
      
      let filteredList = [...templateList]
      
      if (name) {
        filteredList = filteredList.filter(item => item.name.includes(name))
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
  
  // 创建模板
  {
    url: '/api/template',
    method: 'post',
    response: (config) => {
      const body = JSON.parse(config.body)
      const newTemplate = {
        id: templateList.length + 1,
        ...body,
        status: '创建中',
        vmCount: 0,
        createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
      }
      templateList.push(newTemplate)
      
      return {
        code: 200,
        message: '创建成功',
        data: newTemplate
      }
    }
  },
  
  // 删除模板
  {
    url: '/api/template/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const index = templateList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        templateList.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null
        }
      } else {
        return {
          code: 404,
          message: '模板不存在',
          data: null
        }
      }
    }
  },
  
  // 克隆模板
  {
    url: '/api/template/:id/clone',
    method: 'post',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const template = templateList.find(item => item.id === id)
      
      if (template) {
        const newTemplate = {
          ...template,
          id: templateList.length + 1,
          name: `${template.name}-clone-${Random.integer(10, 99)}`,
          vmCount: 0,
          createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
          updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
        }
        templateList.push(newTemplate)
        
        return {
          code: 200,
          message: '克隆成功',
          data: newTemplate
        }
      } else {
        return {
          code: 404,
          message: '模板不存在',
          data: null
        }
      }
    }
  }
]
