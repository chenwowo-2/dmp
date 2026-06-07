# 超融合平台管理系统 - Mock API 接口文档

## 基础信息

- **Base URL**: `/api`
- **数据格式**: JSON
- **字符编码**: UTF-8

## 通用响应格式

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

## 分页参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| page | number | 否 | 页码，默认1 |
| pageSize | number | 否 | 每页条数，默认10 |

## 分页响应格式

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [],
    "total": 100,
    "page": 1,
    "pageSize": 10
  }
}
```

---

## 一、平台接入 API

### 1.1 获取平台列表

- **URL**: `/api/platform/list`
- **Method**: `GET`
- **描述**: 获取平台列表，支持分页和搜索

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | string | 否 | 平台名称，模糊搜索 |
| status | string | 否 | 状态：在线/离线/维护中 |
| page | number | 否 | 页码 |
| pageSize | number | 否 | 每页条数 |

**响应示例**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": 1,
        "name": "平台-测试平台",
        "type": "VMware vSphere",
        "ip": "192.168.1.100",
        "port": 443,
        "status": "在线",
        "version": "7.0.3",
        "cpuCores": 128,
        "cpuUsed": 45,
        "memoryTotal": 512,
        "memoryUsed": 60,
        "storageTotal": 5000,
        "storageUsed": 55,
        "vmCount": 50,
        "createTime": "2024-01-01 10:00:00",
        "lastConnectTime": "2024-01-15 10:30:00",
        "description": "测试环境平台"
      }
    ],
    "total": 5,
    "page": 1,
    "pageSize": 10
  }
}
```

### 1.2 获取平台详情

- **URL**: `/api/platform/:id`
- **Method**: `GET`
- **描述**: 根据ID获取平台详情

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 平台ID |

### 1.3 添加平台

- **URL**: `/api/platform`
- **Method**: `POST`
- **描述**: 添加新平台

**请求体**:

```json
{
  "name": "新平台",
  "type": "VMware vSphere",
  "ip": "192.168.1.100",
  "port": 443,
  "username": "admin",
  "password": "password",
  "description": "平台描述"
}
```

### 1.4 更新平台

- **URL**: `/api/platform/:id`
- **Method**: `PUT`
- **描述**: 更新平台信息

### 1.5 删除平台

- **URL**: `/api/platform/:id`
- **Method**: `DELETE`
- **描述**: 删除平台

### 1.6 获取平台状态

- **URL**: `/api/platform/:id/status`
- **Method**: `GET`
- **描述**: 获取平台实时状态

---

## 二、虚拟机管理 API

### 2.1 获取虚拟机列表

- **URL**: `/api/vm/list`
- **Method**: `GET`
- **描述**: 获取虚拟机列表

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | string | 否 | 虚拟机名称 |
| status | string | 否 | 状态：运行中/已停止/异常/创建中 |
| platformId | number | 否 | 平台ID |

### 2.2 获取虚拟机详情

- **URL**: `/api/vm/:id`
- **Method**: `GET`

### 2.3 创建虚拟机

- **URL**: `/api/vm`
- **Method**: `POST`

**请求体**:

```json
{
  "name": "vm-test-001",
  "platformId": 1,
  "templateId": 1,
  "networkId": 1,
  "cpuCores": 4,
  "memory": 8,
  "disk": 100,
  "userId": 1,
  "description": "测试虚拟机"
}
```

### 2.4 更新虚拟机

- **URL**: `/api/vm/:id`
- **Method**: `PUT`

### 2.5 删除虚拟机

- **URL**: `/api/vm/:id`
- **Method**: `DELETE`

### 2.6 启动虚拟机

- **URL**: `/api/vm/:id/start`
- **Method**: `POST`

### 2.7 停止虚拟机

- **URL**: `/api/vm/:id/stop`
- **Method**: `POST`

### 2.8 重启虚拟机

- **URL**: `/api/vm/:id/restart`
- **Method**: `POST`

---

## 三、模板机管理 API

### 3.1 获取模板列表

- **URL**: `/api/template/list`
- **Method**: `GET`

### 3.2 创建模板

- **URL**: `/api/template`
- **Method**: `POST`

### 3.3 删除模板

- **URL**: `/api/template/:id`
- **Method**: `DELETE`

### 3.4 克隆模板

- **URL**: `/api/template/:id/clone`
- **Method**: `POST`

---

## 四、镜像管理 API

### 4.1 获取镜像列表

- **URL**: `/api/image/list`
- **Method**: `GET`

### 4.2 上传镜像

- **URL**: `/api/image/upload`
- **Method**: `POST`
- **Content-Type**: `multipart/form-data`

### 4.3 删除镜像

- **URL**: `/api/image/:id`
- **Method**: `DELETE`

### 4.4 导出镜像

- **URL**: `/api/image/:id/export`
- **Method**: `POST`

---

## 五、网络管理 API

### 5.1 获取网络列表

- **URL**: `/api/network/list`
- **Method**: `GET`

### 5.2 创建网络

- **URL**: `/api/network`
- **Method**: `POST`

**请求体**:

```json
{
  "name": "network-001",
  "type": "NAT网络",
  "vlanId": 100,
  "subnet": "192.168.1.0",
  "netmask": "255.255.255.0",
  "gateway": "192.168.1.1",
  "dhcp": true,
  "dhcpStart": "192.168.1.100",
  "dhcpEnd": "192.168.1.200",
  "bandwidth": 1000,
  "description": "网络描述"
}
```

### 5.3 更新网络

- **URL**: `/api/network/:id`
- **Method**: `PUT`

### 5.4 删除网络

- **URL**: `/api/network/:id`
- **Method**: `DELETE`

---

## 六、用户管理 API

### 6.1 获取用户列表

- **URL**: `/api/user/list`
- **Method**: `GET`

### 6.2 获取用户详情

- **URL**: `/api/user/:id`
- **Method**: `GET`

### 6.3 创建用户

- **URL**: `/api/user`
- **Method**: `POST`

**请求体**:

```json
{
  "username": "testuser",
  "nickname": "测试用户",
  "password": "123456",
  "email": "test@example.com",
  "phone": "13800138000",
  "role": "普通用户",
  "groupId": 1,
  "status": "启用",
  "description": "用户描述"
}
```

### 6.4 更新用户

- **URL**: `/api/user/:id`
- **Method**: `PUT`

### 6.5 删除用户

- **URL**: `/api/user/:id`
- **Method**: `DELETE`

---

## 七、用户组管理 API

### 7.1 获取用户组列表

- **URL**: `/api/user-group/list`
- **Method**: `GET`

### 7.2 创建用户组

- **URL**: `/api/user-group`
- **Method**: `POST`

### 7.3 更新用户组

- **URL**: `/api/user-group/:id`
- **Method**: `PUT`

### 7.4 删除用户组

- **URL**: `/api/user-group/:id`
- **Method**: `DELETE`

### 7.5 添加成员

- **URL**: `/api/user-group/:id/members`
- **Method**: `POST`

**请求体**:

```json
{
  "userIds": [1, 2, 3]
}
```

---

## 八、策略管理 API

### 8.1 获取策略列表

- **URL**: `/api/policy/list`
- **Method**: `GET`

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | string | 否 | 策略名称 |
| type | string | 否 | 策略类型 |
| status | string | 否 | 状态 |

### 8.2 获取指定类型策略

- **URL**: `/api/policy/:type`
- **Method**: `GET`

### 8.3 创建策略

- **URL**: `/api/policy`
- **Method**: `POST`

**请求体**:

```json
{
  "name": "接入策略-工作日",
  "type": "接入策略",
  "priority": 50,
  "status": "启用",
  "config": {
    "allowTime": "08:00-18:00",
    "allowDays": ["周一", "周二", "周三", "周四", "周五"],
    "maxSessions": 3
  },
  "description": "工作日接入策略"
}
```

### 8.4 更新策略

- **URL**: `/api/policy/:id`
- **Method**: `PUT`

### 8.5 删除策略

- **URL**: `/api/policy/:id`
- **Method**: `DELETE`

### 8.6 部署策略

- **URL**: `/api/policy/deploy`
- **Method**: `POST`

**请求体**:

```json
{
  "policyId": 1,
  "targetType": "用户组",
  "targetId": 1,
  "targetName": "用户组-A"
}
```

### 8.7 获取部署记录

- **URL**: `/api/policy/deploy/list`
- **Method**: `GET`

---

## 九、终端管理 API

### 9.1 获取终端列表

- **URL**: `/api/terminal/list`
- **Method**: `GET`

### 9.2 获取终端详情

- **URL**: `/api/terminal/:id`
- **Method**: `GET`

### 9.3 更新终端配置

- **URL**: `/api/terminal/:id`
- **Method**: `PUT`

### 9.4 删除终端

- **URL**: `/api/terminal/:id`
- **Method**: `DELETE`

---

## 十、客户端管理 API

### 10.1 获取客户端列表

- **URL**: `/api/client/list`
- **Method**: `GET`

### 10.2 获取版本信息

- **URL**: `/api/client/version`
- **Method**: `GET`

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| platform | string | 否 | 平台类型 |

### 10.3 发布新版本

- **URL**: `/api/client/version`
- **Method**: `POST`

**请求体**:

```json
{
  "version": "v1.0.0",
  "platform": "Windows",
  "downloadUrl": "https://download.example.com/client.exe",
  "packageSize": 50.5,
  "packageSizeUnit": "MB",
  "releaseNote": "1. 新增功能A\n2. 修复问题B"
}
```

---

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

---

## 注意事项

1. 所有接口均使用Mock数据，数据存储在内存中，刷新页面后数据会重置
2. 分页参数为可选，不传时使用默认值
3. 删除操作会返回成功消息，但数据仅从内存中删除
4. 上传接口为模拟上传，不会真正保存文件
