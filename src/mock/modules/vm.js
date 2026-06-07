import Mock from 'mockjs'

const Random = Mock.Random

// 生成虚拟机列表
const generateVmList = (count = 20) => {
  const list = []
  const statuses = ['运行中', '已停止', '异常', '创建中']
  const osTypes = ['CentOS 7', 'CentOS 8', 'Ubuntu 20.04', 'Ubuntu 22.04', 'Windows Server 2019', 'Windows Server 2022', 'Windows 10', 'Windows 11']
  
  for (let i = 0; i < count; i++) {
    list.push({
      id: i + 1,
      name: `vm-${Random.string('lower', 3, 5)}-${Random.integer(100, 999)}`,
      platformId: Random.integer(1, 5),
      platformName: `平台-${Random.integer(1, 5)}`,
      status: Random.pick(statuses),
      osType: Random.pick(osTypes),
      cpuCores: Random.pick(2, 4, 8, 16),
      cpuUsage: Random.integer(0, 100),
      memory: Random.pick(4, 8, 16, 32, 64),
      memoryUsage: Random.integer(0, 100),
      disk: Random.pick(50, 100, 200, 500, 1000),
      diskUsage: Random.integer(0, 100),
      ip: Random.ip(),
      mac: Random.mac(),
      networkId: Random.integer(1, 10),
      networkName: `网络-${Random.integer(1, 10)}`,
      templateId: Random.integer(1, 10),
      templateName: `模板-${Random.integer(1, 10)}`,
      userId: Random.integer(1, 50),
      userName: `用户${Random.cname()}`,
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      description: Random.csentence(5, 20)
    })
  }
  return list
}

let vmList = generateVmList(20)

export default [
  // 获取虚拟机列表
  {
    url: '/api/vm/list',
    method: 'get',
    response: ({ query }) => {
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const name = query?.name || ''
      const status = query?.status || ''
      const platformId = query?.platformId || ''
      
      let filteredList = [...vmList]
      
      if (name) {
        filteredList = filteredList.filter(item => item.name.includes(name))
      }
      if (status) {
        filteredList = filteredList.filter(item => item.status === status)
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
  
  // 获取虚拟机详情
  {
    url: '/api/vm/:id',
    method: 'get',
    response: (config) => {
      const id = parseInt(config.url.split('/').pop())
      const vm = vmList.find(item => item.id === id)
      
      if (vm) {
        return {
          code: 200,
          message: 'success',
          data: vm
        }
      } else {
        return {
          code: 404,
          message: '虚拟机不存在',
          data: null
        }
      }
    }
  },
  
  // 创建虚拟机
  {
    url: '/api/vm',
    method: 'post',
    response: (config) => {
      const body = JSON.parse(config.body)
      const newVm = {
        id: vmList.length + 1,
        ...body,
        status: '创建中',
        cpuUsage: 0,
        memoryUsage: 0,
        diskUsage: 0,
        ip: Random.ip(),
        mac: Random.mac(),
        createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
      }
      vmList.push(newVm)
      
      return {
        code: 200,
        message: '创建成功',
        data: newVm
      }
    }
  },
  
  // 更新虚拟机
  {
    url: '/api/vm/:id',
    method: 'put',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const body = JSON.parse(config.body)
      const index = vmList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        vmList[index] = {
          ...vmList[index],
          ...body,
          updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
        }
        return {
          code: 200,
          message: '更新成功',
          data: vmList[index]
        }
      } else {
        return {
          code: 404,
          message: '虚拟机不存在',
          data: null
        }
      }
    }
  },
  
  // 删除虚拟机
  {
    url: '/api/vm/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const index = vmList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        vmList.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null
        }
      } else {
        return {
          code: 404,
          message: '虚拟机不存在',
          data: null
        }
      }
    }
  },
  
  // 启动虚拟机
  {
    url: '/api/vm/:id/start',
    method: 'post',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const vm = vmList.find(item => item.id === id)
      
      if (vm) {
        vm.status = '运行中'
        vm.updateTime = Random.datetime('yyyy-MM-dd HH:mm:ss')
        return {
          code: 200,
          message: '启动成功',
          data: vm
        }
      } else {
        return {
          code: 404,
          message: '虚拟机不存在',
          data: null
        }
      }
    }
  },
  
  // 停止虚拟机
  {
    url: '/api/vm/:id/stop',
    method: 'post',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const vm = vmList.find(item => item.id === id)
      
      if (vm) {
        vm.status = '已停止'
        vm.updateTime = Random.datetime('yyyy-MM-dd HH:mm:ss')
        return {
          code: 200,
          message: '停止成功',
          data: vm
        }
      } else {
        return {
          code: 404,
          message: '虚拟机不存在',
          data: null
        }
      }
    }
  },
  
  // 重启虚拟机
  {
    url: '/api/vm/:id/restart',
    method: 'post',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const vm = vmList.find(item => item.id === id)
      
      if (vm) {
        vm.updateTime = Random.datetime('yyyy-MM-dd HH:mm:ss')
        return {
          code: 200,
          message: '重启成功',
          data: vm
        }
      } else {
        return {
          code: 404,
          message: '虚拟机不存在',
          data: null
        }
      }
    }
  }
]
