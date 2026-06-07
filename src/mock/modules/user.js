import Mock from 'mockjs'

const Random = Mock.Random

// 生成用户列表
const generateUserList = (count = 30) => {
  const list = []
  const statuses = ['启用', '禁用']
  const roles = ['管理员', '普通用户', '访客']
  
  for (let i = 0; i < count; i++) {
    list.push({
      id: i + 1,
      username: `user_${Random.string('lower', 3, 6)}`,
      nickname: Random.cname(),
      email: Random.email(),
      phone: /^1[3-9]\d{9}$/,
      status: Random.pick(statuses),
      role: Random.pick(roles),
      groupId: Random.integer(1, 10),
      groupName: `用户组-${Random.integer(1, 10)}`,
      vmCount: Random.integer(0, 10),
      lastLoginTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      lastLoginIp: Random.ip(),
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      description: Random.csentence(5, 20)
    })
  }
  return list
}

let userList = generateUserList(30)

export default [
  // 获取用户列表
  {
    url: '/api/user/list',
    method: 'get',
    response: ({ query }) => {
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const username = query?.username || ''
      const status = query?.status || ''
      const groupId = query?.groupId || ''
      
      let filteredList = [...userList]
      
      if (username) {
        filteredList = filteredList.filter(item => item.username.includes(username) || item.nickname.includes(username))
      }
      if (status) {
        filteredList = filteredList.filter(item => item.status === status)
      }
      if (groupId) {
        filteredList = filteredList.filter(item => item.groupId === parseInt(groupId))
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
  
  // 获取用户详情
  {
    url: '/api/user/:id',
    method: 'get',
    response: (config) => {
      const id = parseInt(config.url.split('/').pop())
      const user = userList.find(item => item.id === id)
      
      if (user) {
        return {
          code: 200,
          message: 'success',
          data: user
        }
      } else {
        return {
          code: 404,
          message: '用户不存在',
          data: null
        }
      }
    }
  },
  
  // 创建用户
  {
    url: '/api/user',
    method: 'post',
    response: (config) => {
      const body = JSON.parse(config.body)
      const newUser = {
        id: userList.length + 1,
        ...body,
        status: '启用',
        vmCount: 0,
        lastLoginTime: null,
        lastLoginIp: null,
        createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
      }
      userList.push(newUser)
      
      return {
        code: 200,
        message: '创建成功',
        data: newUser
      }
    }
  },
  
  // 更新用户
  {
    url: '/api/user/:id',
    method: 'put',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const body = JSON.parse(config.body)
      const index = userList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        userList[index] = {
          ...userList[index],
          ...body,
          updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
        }
        return {
          code: 200,
          message: '更新成功',
          data: userList[index]
        }
      } else {
        return {
          code: 404,
          message: '用户不存在',
          data: null
        }
      }
    }
  },
  
  // 删除用户
  {
    url: '/api/user/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const index = userList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        userList.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null
        }
      } else {
        return {
          code: 404,
          message: '用户不存在',
          data: null
        }
      }
    }
  }
]
