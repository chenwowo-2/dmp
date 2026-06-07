<template>
  <div class="platform-detail">
    <el-page-header @back="goBack" title="返回">
      <template #content>
        <span class="text-large font-600 mr-3">{{ platformInfo.name }}</span>
        <el-tag :type="getStatusType(platformInfo.status)">{{ platformInfo.status }}</el-tag>
      </template>
    </el-page-header>

    <el-divider />

    <!-- 基本信息 -->
    <el-card class="info-card">
      <template #header>
        <span>基本信息</span>
      </template>
      <el-descriptions :column="3" border>
        <el-descriptions-item label="平台类型">{{ platformInfo.type }}</el-descriptions-item>
        <el-descriptions-item label="IP地址">{{ platformInfo.ip }}</el-descriptions-item>
        <el-descriptions-item label="端口">{{ platformInfo.port }}</el-descriptions-item>
        <el-descriptions-item label="版本">{{ platformInfo.version }}</el-descriptions-item>
        <el-descriptions-item label="虚拟机数量">{{ platformInfo.vmCount }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ platformInfo.createTime }}</el-descriptions-item>
        <el-descriptions-item label="最后连接时间">{{ platformInfo.lastConnectTime }}</el-descriptions-item>
        <el-descriptions-item label="描述" :span="2">{{ platformInfo.description }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <!-- 资源使用 -->
    <el-card class="info-card mt-20">
      <template #header>
        <span>资源使用</span>
      </template>
      <el-row :gutter="20">
        <el-col :span="8">
          <div class="resource-item">
            <div class="resource-label">CPU使用率</div>
            <el-progress type="dashboard" :percentage="platformInfo.cpuUsed" :color="getProgressColor(platformInfo.cpuUsed)">
              <template #default="{ percentage }">
                <span class="percentage-value">{{ percentage }}%</span>
              </template>
            </el-progress>
            <div class="resource-info">
              已使用 {{ Math.round(platformInfo.cpuCores * platformInfo.cpuUsed / 100) }} 核 / 共 {{ platformInfo.cpuCores }} 核
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="resource-item">
            <div class="resource-label">内存使用率</div>
            <el-progress type="dashboard" :percentage="platformInfo.memoryUsed" :color="getProgressColor(platformInfo.memoryUsed)">
              <template #default="{ percentage }">
                <span class="percentage-value">{{ percentage }}%</span>
              </template>
            </el-progress>
            <div class="resource-info">
              已使用 {{ Math.round(platformInfo.memoryTotal * platformInfo.memoryUsed / 100) }} GB / 共 {{ platformInfo.memoryTotal }} GB
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="resource-item">
            <div class="resource-label">存储使用率</div>
            <el-progress type="dashboard" :percentage="platformInfo.storageUsed" :color="getProgressColor(platformInfo.storageUsed)">
              <template #default="{ percentage }">
                <span class="percentage-value">{{ percentage }}%</span>
              </template>
            </el-progress>
            <div class="resource-info">
              已使用 {{ Math.round(platformInfo.storageTotal * platformInfo.storageUsed / 100) }} GB / 共 {{ platformInfo.storageTotal }} GB
            </div>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <!-- 虚拟机列表 -->
    <el-card class="info-card mt-20">
      <template #header>
        <div class="card-header">
          <span>虚拟机列表</span>
          <el-button type="primary" size="small" @click="goToVmList">查看全部</el-button>
        </div>
      </template>
      <el-table :data="vmList" border stripe style="width: 100%">
        <el-table-column prop="name" label="名称" min-width="150" />
        <el-table-column prop="status" label="状态" min-width="100">
          <template #default="{ row }">
            <el-tag :type="getVmStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="osType" label="操作系统" min-width="150" />
        <el-table-column prop="cpuCores" label="CPU" min-width="80" />
        <el-table-column prop="memory" label="内存(GB)" min-width="100" />
        <el-table-column prop="ip" label="IP地址" min-width="140" />
        <el-table-column prop="userName" label="所属用户" min-width="120" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getPlatformDetail } from '@/api/platform'

const route = useRoute()
const router = useRouter()

const platformInfo = ref({
  name: '',
  status: '',
  type: '',
  ip: '',
  port: '',
  version: '',
  vmCount: 0,
  createTime: '',
  lastConnectTime: '',
  description: '',
  cpuCores: 0,
  cpuUsed: 0,
  memoryTotal: 0,
  memoryUsed: 0,
  storageTotal: 0,
  storageUsed: 0
})

const vmList = ref([])

// 获取状态类型
const getStatusType = (status) => {
  const types = {
    '在线': 'success',
    '离线': 'danger',
    '维护中': 'warning'
  }
  return types[status] || 'info'
}

const getVmStatusType = (status) => {
  const types = {
    '运行中': 'success',
    '已停止': 'info',
    '异常': 'danger',
    '创建中': 'warning'
  }
  return types[status] || 'info'
}

// 获取进度条颜色
const getProgressColor = (percentage) => {
  if (percentage < 50) return '#67c23a'
  if (percentage < 80) return '#e6a23c'
  return '#f56c6c'
}

// 返回
const goBack = () => {
  router.push('/platform/list')
}

// 跳转到虚拟机列表
const goToVmList = () => {
  router.push('/vm/list')
}

// 获取详情
const fetchDetail = async () => {
  const id = parseInt(route.params.id)
  try {
    const res = await getPlatformDetail(id)
    if (res.data) {
      platformInfo.value = res.data
    } else {
      // 如果平台不存在，返回列表页
      ElMessage.error('平台不存在')
      goBack()
      return
    }
    
    // 模拟虚拟机列表数据
    vmList.value = [
      { name: 'vm-test-001', status: '运行中', osType: 'CentOS 7', cpuCores: 4, memory: 8, ip: '192.168.1.101', userName: '张三' },
      { name: 'vm-test-002', status: '已停止', osType: 'Windows 10', cpuCores: 2, memory: 4, ip: '192.168.1.102', userName: '李四' },
      { name: 'vm-test-003', status: '运行中', osType: 'Ubuntu 20.04', cpuCores: 8, memory: 16, ip: '192.168.1.103', userName: '王五' },
      { name: 'vm-test-004', status: '运行中', osType: 'CentOS 8', cpuCores: 4, memory: 8, ip: '192.168.1.104', userName: '赵六' },
      { name: 'vm-test-005', status: '异常', osType: 'Windows Server 2019', cpuCores: 8, memory: 32, ip: '192.168.1.105', userName: '钱七' },
      { name: 'vm-test-006', status: '运行中', osType: 'Debian 11', cpuCores: 2, memory: 4, ip: '192.168.1.106', userName: '孙八' },
      { name: 'vm-test-007', status: '已停止', osType: 'Ubuntu 22.04', cpuCores: 4, memory: 8, ip: '192.168.1.107', userName: '周九' },
      { name: 'vm-test-008', status: '运行中', osType: 'CentOS 7', cpuCores: 16, memory: 64, ip: '192.168.1.108', userName: '吴十' }
    ]
  } catch (error) {
    console.error(error)
    ElMessage.error('获取平台详情失败')
    goBack()
  }
}

onMounted(() => {
  fetchDetail()
})
</script>

<style lang="scss" scoped>
.platform-detail {
  .info-card {
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }

  .resource-item {
    text-align: center;
    padding: 20px;

    .resource-label {
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 15px;
      color: #303133;
    }

    .percentage-value {
      font-size: 24px;
      font-weight: bold;
    }

    .resource-info {
      margin-top: 15px;
      font-size: 14px;
      color: #909399;
    }
  }
}
</style>
