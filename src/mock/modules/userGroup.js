import Mock from 'mockjs'

const Random = Mock.Random

// 生成用户组列表
const generateUserGroupList = (count = 10) => {
  const list = []
  
  for (let i = 0; i < count; i++) {
    list.push({
      id: i + 1,
      name: `用户组-${Random.cword(2, 4)}`,
      code: `GROUP_${Random.string('upper', 3, 6)}`,
      memberCount: Random.integer(5, 50),
      vmCount: Random.integer(10, 100),
      policyCount: Random.integer(1, 10),
      status: Random.pick(['启用', '禁用']),
      parentId: i < 3 ? 0 : Random.integer(1, 3),
      parentName: i < 3 ? null : `用户组-${Random.integer(1, 3)}`,
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      description: Random.csentence(5, 20)
    })
  }
  return list
}

let userGroupList = generateUserGroupList(10)

export default [
  // 获取用户组列表
  {
    url: '/api/user-group/list',
    method: 'get',
    response: ({ query }) => {
      const page = parseInt(query?.page) || 1
      const pageSize = parseInt(query?.pageSize) || 10
      const name = query?.name || ''
      const status = query?.status || ''
      
      let filteredList = [...userGroupList]
      
      if (name) {
        filteredList = filteredList.filter(item => item.name.includes(name))
      }
      if (status) {
        filteredList = filteredList.filter(item => item.status === status)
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
  
  // 创建用户组
  {
    url: '/api/user-group',
    method: 'post',
    response: (config) => {
      const body = JSON.parse(config.body)
      const newGroup = {
        id: userGroupList.length + 1,
        ...body,
        memberCount: 0,
        vmCount: 0,
        policyCount: 0,
        createTime: Random.datetime('yyyy-MM-dd HH:mm:ss'),
        updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
      }
      userGroupList.push(newGroup)
      
      return {
        code: 200,
        message: '创建成功',
        data: newGroup
      }
    }
  },
  
  // 更新用户组
  {
    url: '/api/user-group/:id',
    method: 'put',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const body = JSON.parse(config.body)
      const index = userGroupList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        userGroupList[index] = {
          ...userGroupList[index],
          ...body,
          updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
        }
        return {
          code: 200,
          message: '更新成功',
          data: userGroupList[index]
        }
      } else {
        return {
          code: 404,
          message: '用户组不存在',
          data: null
        }
      }
    }
  },
  
  // 删除用户组
  {
    url: '/api/user-group/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const index = userGroupList.findIndex(item => item.id === id)
      
      if (index !== -1) {
        userGroupList.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null
        }
      } else {
        return {
          code: 404,
          message: '用户组不存在',
          data: null
        }
      }
    }
  },
  
  // 添加成员
  {
    url: '/api/user-group/:id/members',
    method: 'post',
    response: (config) => {
      const id = parseInt(config.url.split('/')[3])
      const group = userGroupList.find(item => item.id === id)
      
      if (group) {
        const body = JSON.parse(config.body)
        group.memberCount += body.userIds?.length || 1
        group.updateTime = Random.datetime('yyyy-MM-dd HH:mm:ss')
        
        return {
          code: 200,
          message: '添加成功',
          data: group
        }
      } else {
        return {
          code: 404,
          message: '用户组不存在',
          data: null
        }
      }
    }
  }
]
