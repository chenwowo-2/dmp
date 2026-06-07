<template>
  <div class="policy-deploy">
    <!-- 搜索表单 -->
    <div class="search-form">
      <el-form :model="searchForm" inline>
        <el-form-item label="部署目标">
          <el-select v-model="searchForm.targetType" placeholder="全部目标" clearable style="width: 120px">
            <el-option label="用户" value="用户" />
            <el-option label="用户组" value="用户组" />
          </el-select>
        </el-form-item>
        <el-form-item label="目标名称">
          <el-input v-model="searchForm.targetName" placeholder="请输入目标名称" clearable />
        </el-form-item>
        <el-form-item label="部署状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="全部成功" value="全部成功" />
            <el-option label="部分成功" value="部分成功" />
            <el-option label="全部失败" value="全部失败" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="table-operations">
      <el-button type="primary" @click="handleAdd">
        <el-icon><Plus /></el-icon>
        新建部署
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="tableData" v-loading="loading" border stripe>
      <el-table-column prop="targetType" label="目标类型" min-width="80" />
      <el-table-column prop="targetName" label="目标名称" min-width="100" />
      <el-table-column label="部署状态" min-width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.deployStatus)">{{ row.deployStatus }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="平台部署详情" min-width="200">
        <template #default="{ row }">
          <div class="platform-status">
            <el-tooltip v-for="platform in row.platformResults" :key="platform.name" :content="`${platform.name}: ${platform.status}`" placement="top">
              <el-tag :type="getPlatformStatusType(platform.status)" size="small" class="platform-tag">
                {{ platform.name.substring(0, 2) }}
              </el-tag>
            </el-tooltip>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="接入策略" min-width="100">
        <template #default="{ row }">
          <span>{{ row.policies.access || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="外设策略" min-width="100">
        <template #default="{ row }">
          <span>{{ row.policies.peripheral || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="文件剪切" min-width="100">
        <template #default="{ row }">
          <span>{{ row.policies.fileTransfer || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="带宽策略" min-width="100">
        <template #default="{ row }">
          <span>{{ row.policies.bandwidth || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="水印策略" min-width="100">
        <template #default="{ row }">
          <span>{{ row.policies.watermark || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="快照策略" min-width="100">
        <template #default="{ row }">
          <span>{{ row.policies.snapshot || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="deployUser" label="部署人" min-width="80" />
      <el-table-column prop="deployTime" label="部署时间" min-width="150" />
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleDetail(row)">详情</el-button>
          <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
          <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div class="pagination-container">
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[10, 20, 50]"
        :total="pagination.total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 部署策略对话框 -->
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="800px" @close="handleDialogClose">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="目标类型" prop="targetType">
              <el-radio-group v-model="formData.targetType" @change="handleTargetTypeChange">
                <el-radio label="用户">用户</el-radio>
                <el-radio label="用户组">用户组</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="选择目标" prop="targetId">
              <el-select v-model="formData.targetId" placeholder="请选择目标" style="width: 100%" @change="handleTargetChange">
                <el-option 
                  v-for="item in targetOptions" 
                  :key="item.id" 
                  :label="item.name || item.nickname" 
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">策略配置</el-divider>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="接入策略">
              <el-select v-model="formData.policies.access" placeholder="请选择接入策略" style="width: 100%">
                <el-option v-for="item in policyOptions['接入策略']" :key="item.id" :label="item.name" :value="item.name" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="外设策略">
              <el-select v-model="formData.policies.peripheral" placeholder="请选择外设策略" style="width: 100%">
                <el-option v-for="item in policyOptions['外设策略']" :key="item.id" :label="item.name" :value="item.name" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="文件剪切策略">
              <el-select v-model="formData.policies.fileTransfer" placeholder="请选择文件剪切策略" style="width: 100%">
                <el-option v-for="item in policyOptions['文件剪切策略']" :key="item.id" :label="item.name" :value="item.name" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="带宽策略">
              <el-select v-model="formData.policies.bandwidth" placeholder="请选择带宽策略" style="width: 100%">
                <el-option v-for="item in policyOptions['带宽策略']" :key="item.id" :label="item.name" :value="item.name" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="水印策略">
              <el-select v-model="formData.policies.watermark" placeholder="请选择水印策略" style="width: 100%">
                <el-option v-for="item in policyOptions['水印策略']" :key="item.id" :label="item.name" :value="item.name" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="快照策略">
              <el-select v-model="formData.policies.snapshot" placeholder="请选择快照策略" style="width: 100%">
                <el-option v-for="item in policyOptions['快照策略']" :key="item.id" :label="item.name" :value="item.name" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定部署</el-button>
      </template>
    </el-dialog>

    <!-- 部署详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="部署详情" width="700px">
      <el-descriptions :column="2" border v-if="currentDetail">
        <el-descriptions-item label="目标类型">{{ currentDetail.targetType }}</el-descriptions-item>
        <el-descriptions-item label="目标名称">{{ currentDetail.targetName }}</el-descriptions-item>
        <el-descriptions-item label="部署状态">
          <el-tag :type="getStatusType(currentDetail.deployStatus)">{{ currentDetail.deployStatus }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="部署人">{{ currentDetail.deployUser }}</el-descriptions-item>
        <el-descriptions-item label="部署时间" :span="2">{{ currentDetail.deployTime }}</el-descriptions-item>
      </el-descriptions>

      <el-divider content-position="left">平台部署结果</el-divider>
      
      <el-table :data="currentDetail?.platformResults" border stripe size="small">
        <el-table-column prop="name" label="平台名称" min-width="120" />
        <el-table-column label="部署状态" min-width="100">
          <template #default="{ row }">
            <el-tag :type="getPlatformStatusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="message" label="详细信息" min-width="200" show-overflow-tooltip />
        <el-table-column prop="time" label="完成时间" min-width="150" />
      </el-table>

      <el-divider content-position="left">策略配置</el-divider>
      
      <el-descriptions :column="2" border v-if="currentDetail">
        <el-descriptions-item label="接入策略">{{ currentDetail.policies.access || '-' }}</el-descriptions-item>
        <el-descriptions-item label="外设策略">{{ currentDetail.policies.peripheral || '-' }}</el-descriptions-item>
        <el-descriptions-item label="文件剪切策略">{{ currentDetail.policies.fileTransfer || '-' }}</el-descriptions-item>
        <el-descriptions-item label="带宽策略">{{ currentDetail.policies.bandwidth || '-' }}</el-descriptions-item>
        <el-descriptions-item label="水印策略">{{ currentDetail.policies.watermark || '-' }}</el-descriptions-item>
        <el-descriptions-item label="快照策略">{{ currentDetail.policies.snapshot || '-' }}</el-descriptions-item>
      </el-descriptions>

      <template #footer>
        <el-button type="primary" @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const searchForm = reactive({ targetType: '', targetName: '', status: '' })
const pagination = reactive({ page: 1, pageSize: 10, total: 0 })
const tableData = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const detailDialogVisible = ref(false)
const currentDetail = ref(null)
const dialogTitle = ref('新建部署')
const formRef = ref(null)

// 平台列表
const platforms = ['北京平台', '上海平台', '广州平台', '深圳平台', '成都平台']

// 所有策略选项
const policyOptions = reactive({
  '接入策略': [
    { id: 1, name: '默认接入策略', status: '启用' },
    { id: 2, name: '高管接入策略', status: '启用' },
    { id: 3, name: '临时接入策略', status: '禁用' }
  ],
  '外设策略': [
    { id: 1, name: '默认外设策略', status: '启用' },
    { id: 2, name: '安全外设策略', status: '启用' },
    { id: 3, name: '开发外设策略', status: '启用' }
  ],
  '文件剪切策略': [
    { id: 1, name: '默认文件策略', status: '启用' },
    { id: 2, name: '安全文件策略', status: '启用' }
  ],
  '带宽策略': [
    { id: 1, name: '默认带宽策略', status: '启用' },
    { id: 2, name: '高带宽策略', status: '启用' },
    { id: 3, name: '低带宽策略', status: '启用' }
  ],
  '水印策略': [
    { id: 1, name: '默认水印策略', status: '启用' },
    { id: 2, name: '保密水印策略', status: '启用' }
  ],
  '快照策略': [
    { id: 1, name: '默认快照策略', status: '启用' },
    { id: 2, name: '高频快照策略', status: '启用' },
    { id: 3, name: '周快照策略', status: '启用' }
  ]
})

// 用户和用户组数据
const userOptions = ref([
  { id: 1, nickname: '张三', department: '技术部' },
  { id: 2, nickname: '李四', department: '市场部' },
  { id: 3, nickname: '王五', department: '财务部' },
  { id: 4, nickname: '赵六', department: '人事部' },
  { id: 5, nickname: '钱七', department: '技术部' }
])

const userGroupOptions = ref([
  { id: 1, name: '技术部', memberCount: 15 },
  { id: 2, name: '市场部', memberCount: 8 },
  { id: 3, name: '财务部', memberCount: 5 },
  { id: 4, name: '人事部', memberCount: 4 },
  { id: 5, name: '高管组', memberCount: 3 }
])

// 生成随机平台部署结果
const generatePlatformResults = () => {
  return platforms.map(name => {
    const rand = Math.random()
    let status, message
    if (rand > 0.3) {
      status = '成功'
      message = '策略部署成功'
    } else if (rand > 0.1) {
      status = '失败'
      message = '平台连接超时，请稍后重试'
    } else {
      status = '部分成功'
      message = '部分策略部署失败，请检查配置'
    }
    return {
      name,
      status,
      message,
      time: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
    }
  })
}

// 计算部署状态
const calculateDeployStatus = (results) => {
  const successCount = results.filter(r => r.status === '成功').length
  const failCount = results.filter(r => r.status === '失败').length
  
  if (successCount === results.length) return '全部成功'
  if (failCount === results.length) return '全部失败'
  return '部分成功'
}

// 部署记录数据
const deployRecords = ref([
  { 
    id: 1, 
    targetType: '用户组', 
    targetId: 1,
    targetName: '技术部', 
    policies: {
      access: '默认接入策略',
      peripheral: '默认外设策略',
      fileTransfer: '默认文件策略',
      bandwidth: '默认带宽策略',
      watermark: '默认水印策略',
      snapshot: '默认快照策略'
    },
    platformResults: [
      { name: '北京平台', status: '成功', message: '策略部署成功', time: '2024-01-20 10:30:15' },
      { name: '上海平台', status: '成功', message: '策略部署成功', time: '2024-01-20 10:30:18' },
      { name: '广州平台', status: '成功', message: '策略部署成功', time: '2024-01-20 10:30:20' },
      { name: '深圳平台', status: '失败', message: '平台连接超时', time: '2024-01-20 10:30:25' },
      { name: '成都平台', status: '成功', message: '策略部署成功', time: '2024-01-20 10:30:22' }
    ],
    deployStatus: '部分成功',
    deployUser: 'admin', 
    deployTime: '2024-01-20 10:30:00' 
  },
  { 
    id: 2, 
    targetType: '用户组', 
    targetId: 5,
    targetName: '高管组', 
    policies: {
      access: '高管接入策略',
      peripheral: '默认外设策略',
      fileTransfer: '默认文件策略',
      bandwidth: '高带宽策略',
      watermark: '保密水印策略',
      snapshot: '默认快照策略'
    },
    platformResults: [
      { name: '北京平台', status: '成功', message: '策略部署成功', time: '2024-01-20 11:00:12' },
      { name: '上海平台', status: '成功', message: '策略部署成功', time: '2024-01-20 11:00:15' },
      { name: '广州平台', status: '成功', message: '策略部署成功', time: '2024-01-20 11:00:18' },
      { name: '深圳平台', status: '成功', message: '策略部署成功', time: '2024-01-20 11:00:20' },
      { name: '成都平台', status: '成功', message: '策略部署成功', time: '2024-01-20 11:00:22' }
    ],
    deployStatus: '全部成功',
    deployUser: 'admin', 
    deployTime: '2024-01-20 11:00:00' 
  },
  { 
    id: 3, 
    targetType: '用户', 
    targetId: 1,
    targetName: '张三', 
    policies: {
      access: '默认接入策略',
      peripheral: '开发外设策略',
      fileTransfer: '默认文件策略',
      bandwidth: '默认带宽策略',
      watermark: '默认水印策略',
      snapshot: '高频快照策略'
    },
    platformResults: [
      { name: '北京平台', status: '失败', message: '用户不存在', time: '2024-01-20 14:00:10' },
      { name: '上海平台', status: '成功', message: '策略部署成功', time: '2024-01-20 14:00:12' },
      { name: '广州平台', status: '成功', message: '策略部署成功', time: '2024-01-20 14:00:15' },
      { name: '深圳平台', status: '失败', message: '网络异常', time: '2024-01-20 14:00:18' },
      { name: '成都平台', status: '成功', message: '策略部署成功', time: '2024-01-20 14:00:20' }
    ],
    deployStatus: '部分成功',
    deployUser: 'admin', 
    deployTime: '2024-01-20 14:00:00' 
  }
])

// 表单数据
const formData = reactive({
  id: null,
  targetType: '用户',
  targetId: '',
  targetName: '',
  policies: {
    access: '默认接入策略',
    peripheral: '默认外设策略',
    fileTransfer: '默认文件策略',
    bandwidth: '默认带宽策略',
    watermark: '默认水印策略',
    snapshot: '默认快照策略'
  }
})

const formRules = {
  targetType: [{ required: true, message: '请选择目标类型', trigger: 'change' }],
  targetId: [{ required: true, message: '请选择目标', trigger: 'change' }]
}

// 目标选项
const targetOptions = computed(() => {
  return formData.targetType === '用户' ? userOptions.value : userGroupOptions.value
})

// 状态类型映射
const getStatusType = (status) => {
  const types = { '全部成功': 'success', '部分成功': 'warning', '全部失败': 'danger' }
  return types[status] || 'info'
}

const getPlatformStatusType = (status) => {
  const types = { '成功': 'success', '部分成功': 'warning', '失败': 'danger' }
  return types[status] || 'info'
}

// 获取表格数据
const fetchData = () => {
  loading.value = true
  try {
    let list = [...deployRecords.value]
    
    if (searchForm.targetType) {
      list = list.filter(item => item.targetType === searchForm.targetType)
    }
    if (searchForm.targetName) {
      list = list.filter(item => item.targetName.includes(searchForm.targetName))
    }
    if (searchForm.status) {
      list = list.filter(item => item.deployStatus === searchForm.status)
    }
    
    pagination.total = list.length
    const start = (pagination.page - 1) * pagination.pageSize
    tableData.value = list.slice(start, start + pagination.pageSize)
  } finally {
    loading.value = false
  }
}

const handleTargetTypeChange = () => {
  formData.targetId = ''
  formData.targetName = ''
}

const handleTargetChange = (val) => {
  const target = targetOptions.value.find(item => item.id === val)
  formData.targetName = target ? (target.name || target.nickname) : ''
}

const handleAdd = () => {
  dialogTitle.value = '新建部署'
  formData.id = null
  formData.targetType = '用户'
  formData.targetId = ''
  formData.targetName = ''
  formData.policies = {
    access: '默认接入策略',
    peripheral: '默认外设策略',
    fileTransfer: '默认文件策略',
    bandwidth: '默认带宽策略',
    watermark: '默认水印策略',
    snapshot: '默认快照策略'
  }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑部署'
  Object.assign(formData, {
    id: row.id,
    targetType: row.targetType,
    targetId: row.targetId,
    targetName: row.targetName,
    policies: { ...row.policies }
  })
  dialogVisible.value = true
}

const handleDetail = (row) => {
  currentDetail.value = row
  detailDialogVisible.value = true
}

const handleDelete = (row) => {
  ElMessageBox.confirm(`确定要删除对"${row.targetName}"的策略部署吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = deployRecords.value.findIndex(item => item.id === row.id)
    if (index > -1) {
      deployRecords.value.splice(index, 1)
      ElMessage.success('删除成功')
      fetchData()
    }
  }).catch(() => {})
}

const handleDialogClose = () => {
  formRef.value?.resetFields()
}

const handleSubmit = async () => {
  try {
    const valid = await formRef.value?.validate()
    if (valid) {
      // 模拟部署过程
      const platformResults = generatePlatformResults()
      const deployStatus = calculateDeployStatus(platformResults)
      const deployTime = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
      
      if (formData.id) {
        const record = deployRecords.value.find(item => item.id === formData.id)
        if (record) {
          Object.assign(record, {
            targetType: formData.targetType,
            targetId: formData.targetId,
            targetName: formData.targetName,
            policies: { ...formData.policies },
            platformResults,
            deployStatus,
            deployTime
          })
        }
        ElMessage.success('更新成功')
      } else {
        deployRecords.value.unshift({
          id: deployRecords.value.length + 1,
          targetType: formData.targetType,
          targetId: formData.targetId,
          targetName: formData.targetName,
          policies: { ...formData.policies },
          platformResults,
          deployStatus,
          deployUser: 'admin',
          deployTime
        })
        ElMessage.success('部署成功')
      }
      dialogVisible.value = false
      fetchData()
    }
  } catch (error) {
    console.log('表单验证失败', error)
  }
}

const handleSearch = () => { pagination.page = 1; fetchData() }
const handleReset = () => { 
  searchForm.targetType = ''
  searchForm.targetName = ''
  searchForm.status = ''
  handleSearch() 
}
const handleSizeChange = (size) => { pagination.pageSize = size; fetchData() }
const handleCurrentChange = (page) => { pagination.page = page; fetchData() }

onMounted(() => { fetchData() })
</script>

<style lang="scss" scoped>
.search-form {
  margin-bottom: 20px;
  padding: 20px;
  background: #fff;
  border-radius: 4px;
}

.table-operations {
  margin-bottom: 20px;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.platform-status {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;

  .platform-tag {
    cursor: pointer;
  }
}
</style>
