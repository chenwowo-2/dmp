<template>
  <div class="dashboard">
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stat-cards">
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon platform">
              <el-icon><Monitor /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.platformCount }}</div>
              <div class="stat-label">接入平台</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon vm">
              <el-icon><Cpu /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.vmCount }}</div>
              <div class="stat-label">虚拟机总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon user">
              <el-icon><User /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.userCount }}</div>
              <div class="stat-label">用户总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon terminal">
              <el-icon><Iphone /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.terminalCount }}</div>
              <div class="stat-label">终端总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 图表区域 -->
    <el-row :gutter="20" class="chart-row">
      <el-col :span="16">
        <el-card shadow="hover" class="chart-card">
          <template #header>
            <div class="card-header">
              <span>虚拟机资源使用趋势</span>
              <el-tooltip content="展示所有接入平台的虚拟机资源使用情况" placement="top">
                <el-icon style="cursor: pointer;"><QuestionFilled /></el-icon>
              </el-tooltip>
            </div>
          </template>
          <div ref="lineChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover" class="chart-card">
          <template #header>
            <div class="card-header">
              <span>虚拟机状态分布</span>
            </div>
          </template>
          <div ref="pieChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 最近活动 -->
    <el-row :gutter="20">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>最近操作日志</span>
              <el-button type="primary" link>查看更多</el-button>
            </div>
          </template>
          <el-table :data="recentLogs" style="width: 100%">
            <el-table-column prop="time" label="时间" min-width="160" />
            <el-table-column prop="user" label="操作人" min-width="80" />
            <el-table-column prop="action" label="操作" min-width="150" />
            <el-table-column prop="result" label="结果" min-width="70">
              <template #default="{ row }">
                <el-tag :type="row.result === '成功' ? 'success' : 'danger'" size="small">
                  {{ row.result }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>系统告警</span>
              <el-button type="primary" link>查看更多</el-button>
            </div>
          </template>
          <el-table :data="alerts" style="width: 100%">
            <el-table-column prop="time" label="时间" min-width="160" />
            <el-table-column prop="level" label="级别" min-width="70">
              <template #default="{ row }">
                <el-tag :type="getAlertType(row.level)" size="small">
                  {{ row.level }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="message" label="告警信息" min-width="150" />
            <el-table-column prop="status" label="状态" min-width="70">
              <template #default="{ row }">
                <el-tag :type="row.status === '已处理' ? 'info' : 'warning'" size="small">
                  {{ row.status }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

// 统计数据
const stats = ref({
  platformCount: 5,
  vmCount: 128,
  userCount: 256,
  terminalCount: 512
})

// 最近日志
const recentLogs = ref([
  { time: '2024-01-15 10:30:00', user: 'admin', action: '创建虚拟机 vm-001', result: '成功' },
  { time: '2024-01-15 10:25:00', user: 'admin', action: '部署策略到用户组 A', result: '成功' },
  { time: '2024-01-15 10:20:00', user: 'user1', action: '启动虚拟机 vm-002', result: '成功' },
  { time: '2024-01-15 10:15:00', user: 'admin', action: '添加平台 Platform-01', result: '成功' },
  { time: '2024-01-15 10:10:00', user: 'user2', action: '修改用户密码', result: '失败' },
  { time: '2024-01-15 10:05:00', user: 'admin', action: '删除镜像 image-001', result: '成功' },
  { time: '2024-01-15 10:00:00', user: 'user1', action: '重启虚拟机 vm-003', result: '成功' },
  { time: '2024-01-15 09:55:00', user: 'admin', action: '创建用户组 Group-B', result: '成功' },
  { time: '2024-01-15 09:50:00', user: 'user3', action: '登录系统', result: '成功' },
  { time: '2024-01-15 09:45:00', user: 'admin', action: '更新策略配置', result: '成功' }
])

// 告警信息
const alerts = ref([
  { time: '2024-01-15 10:30:00', level: '严重', message: '平台 Platform-02 连接异常', status: '未处理' },
  { time: '2024-01-15 10:20:00', level: '警告', message: '虚拟机 vm-003 CPU使用率超过90%', status: '未处理' },
  { time: '2024-01-15 10:10:00', level: '信息', message: '终端 Terminal-001 离线', status: '已处理' },
  { time: '2024-01-15 10:00:00', level: '警告', message: '存储空间不足，剩余10%', status: '已处理' },
  { time: '2024-01-15 09:50:00', level: '严重', message: '虚拟机 vm-005 内存溢出', status: '未处理' },
  { time: '2024-01-15 09:40:00', level: '警告', message: '网络延迟过高', status: '已处理' },
  { time: '2024-01-15 09:30:00', level: '信息', message: '终端 Terminal-005 上线', status: '已处理' },
  { time: '2024-01-15 09:20:00', level: '警告', message: '平台 Platform-03 证书即将过期', status: '未处理' },
  { time: '2024-01-15 09:10:00', level: '信息', message: '系统备份完成', status: '已处理' },
  { time: '2024-01-15 09:00:00', level: '警告', message: '用户登录失败次数过多', status: '已处理' }
])

const getAlertType = (level) => {
  const types = {
    '严重': 'danger',
    '警告': 'warning',
    '信息': 'info'
  }
  return types[level] || 'info'
}

// 图表
const lineChartRef = ref(null)
const pieChartRef = ref(null)
let lineChart = null
let pieChart = null

const initCharts = () => {
  // 折线图
  lineChart = echarts.init(lineChartRef.value)
  const lineOption = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['CPU使用率', '内存使用率', '存储使用率']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00']
    },
    yAxis: {
      type: 'value',
      max: 100,
      axisLabel: {
        formatter: '{value}%'
      }
    },
    series: [
      {
        name: 'CPU使用率',
        type: 'line',
        smooth: true,
        data: [30, 25, 35, 55, 65, 50, 40]
      },
      {
        name: '内存使用率',
        type: 'line',
        smooth: true,
        data: [45, 42, 50, 60, 70, 65, 55]
      },
      {
        name: '存储使用率',
        type: 'line',
        smooth: true,
        data: [60, 60, 62, 65, 68, 70, 72]
      }
    ]
  }
  lineChart.setOption(lineOption)

  // 饼图
  pieChart = echarts.init(pieChartRef.value)
  const pieOption = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: '虚拟机状态',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: true,
          formatter: '{b}: {c} ({d}%)'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold'
          }
        },
        data: [
          { value: 80, name: '运行中', itemStyle: { color: '#67c23a' } },
          { value: 30, name: '已停止', itemStyle: { color: '#909399' } },
          { value: 10, name: '异常', itemStyle: { color: '#f56c6c' } },
          { value: 8, name: '创建中', itemStyle: { color: '#409eff' } }
        ]
      }
    ]
  }
  pieChart.setOption(pieOption)
}

// 窗口大小变化时重新渲染图表
const handleResize = () => {
  lineChart?.resize()
  pieChart?.resize()
}

onMounted(() => {
  initCharts()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  lineChart?.dispose()
  pieChart?.dispose()
})
</script>

<style lang="scss" scoped>
.dashboard {
  .stat-cards {
    margin-bottom: 20px;
  }

  .stat-card {
    .stat-content {
      display: flex;
      align-items: center;
    }

    .stat-icon {
      width: 60px;
      height: 60px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 15px;

      .el-icon {
        font-size: 28px;
        color: #fff;
      }

      &.platform {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      }

      &.vm {
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      }

      &.user {
        background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      }

      &.terminal {
        background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
      }
    }

    .stat-info {
      .stat-value {
        font-size: 28px;
        font-weight: bold;
        color: #303133;
      }

      .stat-label {
        font-size: 14px;
        color: #909399;
        margin-top: 5px;
      }
    }
  }

  .chart-row {
    margin-bottom: 20px;
  }

  .chart-card {
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .chart-container {
      height: 300px;
    }
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
