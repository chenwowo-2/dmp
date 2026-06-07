<template>
  <div class="platform-list">
    <!-- 搜索表单 -->
    <div class="search-form">
      <el-form :model="searchForm" inline>
        <el-form-item label="平台名称">
          <el-input v-model="searchForm.name" placeholder="请输入平台名称" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="在线" value="在线" />
            <el-option label="离线" value="离线" />
            <el-option label="维护中" value="维护中" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="handleReset">
            <el-icon><Refresh /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="table-operations">
      <el-button type="primary" @click="handleAdd">
        <el-icon><Plus /></el-icon>
        添加平台
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="tableData" v-loading="loading" border stripe style="width: 100%">
      <el-table-column prop="name" label="平台名称" min-width="180" />
      <el-table-column prop="type" label="平台类型" min-width="140" />
      <el-table-column prop="ip" label="IP地址" min-width="140" />
      <el-table-column prop="status" label="状态" min-width="80">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="vmCount" label="虚拟机数量" min-width="100" />
      <el-table-column label="资源使用" min-width="220">
        <template #default="{ row }">
          <div class="resource-usage">
            <div class="usage-item">
              <span>CPU:</span>
              <el-progress :percentage="row.cpuUsed" :stroke-width="8" />
            </div>
            <div class="usage-item">
              <span>内存:</span>
              <el-progress :percentage="row.memoryUsed" :stroke-width="8" />
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" min-width="150" />
      <el-table-column label="操作" width="200" fixed="right">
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
        :page-sizes="[10, 20, 50, 100]"
        :total="pagination.total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 添加/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="550px"
      @close="handleDialogClose"
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="100px"
      >
        <el-form-item label="平台名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入平台名称" />
        </el-form-item>
        <el-form-item label="平台类型" prop="type">
          <el-select v-model="formData.type" placeholder="请选择平台类型" :disabled="!!formData.id">
            <el-option label="VMware vSphere" value="VMware vSphere" />
            <el-option label="Nutanix" value="Nutanix" />
            <el-option label="华为FusionCompute" value="华为FusionCompute" />
            <el-option label="深信服HCI" value="深信服HCI" />
            <el-option label="H3C CAS" value="H3C CAS" />
          </el-select>
        </el-form-item>
        <el-form-item label="IP地址" prop="ip">
          <el-input v-model="formData.ip" placeholder="请输入IP地址" :disabled="!!formData.id" />
        </el-form-item>
        <el-form-item label="端口" prop="port">
          <el-input-number v-model="formData.port" :min="1" :max="65535" :disabled="!!formData.id" />
        </el-form-item>
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" :disabled="!!formData.id" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="formData.password" type="password" placeholder="请输入密码" show-password :disabled="!!formData.id" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="formData.description" type="textarea" rows="3" placeholder="请输入描述" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 创建结果对话框 -->
    <el-dialog v-model="resultDialogVisible" title="平台创建结果" width="600px">
      <div class="result-container">
        <div v-if="createResults.success.length > 0" class="result-section success">
          <div class="section-title">
            <el-icon style="color: #67c23a; margin-right: 5px;"><SuccessFilled /></el-icon>
            成功创建 ({{ createResults.success.length }})
          </div>
          <el-table :data="createResults.success" border size="small">
            <el-table-column prop="name" label="平台名称" />
            <el-table-column prop="type" label="平台类型" />
            <el-table-column prop="ip" label="IP地址" />
          </el-table>
        </div>
        <div v-if="createResults.failed.length > 0" class="result-section failed">
          <div class="section-title">
            <el-icon style="color: #f56c6c; margin-right: 5px;"><CircleCloseFilled /></el-icon>
            创建失败 ({{ createResults.failed.length }})
          </div>
          <el-table :data="createResults.failed" border size="small">
            <el-table-column prop="name" label="平台名称" />
            <el-table-column prop="type" label="平台类型" />
            <el-table-column prop="ip" label="IP地址" />
            <el-table-column prop="reason" label="失败原因" />
          </el-table>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="resultDialogVisible = false">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { SuccessFilled, CircleCloseFilled } from '@element-plus/icons-vue'
import { getPlatformList, addPlatform, updatePlatform, deletePlatform } from '@/api/platform'

const router = useRouter()

// 搜索表单
const searchForm = reactive({
  name: '',
  status: ''
})

// 分页
const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

// 表格数据
const tableData = ref([])
const loading = ref(false)

// 对话框
const dialogVisible = ref(false)
const dialogTitle = ref('添加平台')
const formRef = ref(null)
const formData = reactive({
  id: null,
  name: '',
  type: '',
  ip: '',
  port: 443,
  username: '',
  password: '',
  description: ''
})

// 创建结果对话框
const resultDialogVisible = ref(false)
const createResults = reactive({
  success: [],
  failed: []
})

const formRules = {
  name: [{ required: true, message: '请输入平台名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择平台类型', trigger: 'change' }],
  ip: [{ required: true, message: '请输入IP地址', trigger: 'blur' }],
  port: [{ required: true, message: '请输入端口', trigger: 'blur' }],
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

// 获取状态类型
const getStatusType = (status) => {
  const types = {
    '在线': 'success',
    '离线': 'danger',
    '维护中': 'warning'
  }
  return types[status] || 'info'
}

// 获取列表数据
const fetchData = async () => {
  loading.value = true
  try {
    const res = await getPlatformList({
      ...searchForm,
      ...pagination
    })
    tableData.value = res.data.list
    pagination.total = res.data.total
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  pagination.page = 1
  fetchData()
}

// 重置
const handleReset = () => {
  searchForm.name = ''
  searchForm.status = ''
  handleSearch()
}

// 添加
const handleAdd = () => {
  dialogTitle.value = '添加平台'
  dialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  dialogTitle.value = '编辑平台'
  Object.assign(formData, row)
  dialogVisible.value = true
}

// 详情
const handleDetail = (row) => {
  router.push(`/platform/detail/${row.id}`)
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该平台吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    await deletePlatform(row.id)
    ElMessage.success('删除成功')
    fetchData()
  }).catch(() => {})
}

// 对话框关闭
const handleDialogClose = () => {
  formRef.value?.resetFields()
  Object.assign(formData, {
    id: null,
    name: '',
    type: '',
    ip: '',
    port: 443,
    username: '',
    password: '',
    description: ''
  })
}

// 提交
const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      try {
        if (formData.id) {
          await updatePlatform(formData.id, formData)
          ElMessage.success('更新成功')
          dialogVisible.value = false
          fetchData()
        } else {
          // 模拟多平台创建，部分成功部分失败的情况
          const result = await addPlatform(formData)
          
          // 模拟创建结果（实际项目中应该从API返回）
          createResults.success = []
          createResults.failed = []
          
          // 随机模拟成功或失败（演示用）
          const isSuccess = Math.random() > 0.3 // 70%成功率
          if (isSuccess) {
            createResults.success.push({
              name: formData.name,
              type: formData.type,
              ip: formData.ip
            })
          } else {
            createResults.failed.push({
              name: formData.name,
              type: formData.type,
              ip: formData.ip,
              reason: '连接超时，请检查网络配置'
            })
          }
          
          dialogVisible.value = false
          
          // 如果有失败的情况，显示结果对话框
          if (createResults.failed.length > 0 || createResults.success.length > 0) {
            resultDialogVisible.value = true
          }
          
          fetchData()
        }
      } catch (error) {
        console.error(error)
      }
    }
  })
}

// 分页
const handleSizeChange = (size) => {
  pagination.pageSize = size
  fetchData()
}

const handleCurrentChange = (page) => {
  pagination.page = page
  fetchData()
}

onMounted(() => {
  fetchData()
})
</script>

<style lang="scss" scoped>
.platform-list {
  .resource-usage {
    .usage-item {
      display: flex;
      align-items: center;
      margin-bottom: 5px;
      
      span {
        width: 40px;
        font-size: 12px;
        color: #606266;
      }
      
      .el-progress {
        flex: 1;
      }
    }
  }
  
  .result-container {
    .result-section {
      margin-bottom: 20px;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .section-title {
        display: flex;
        align-items: center;
        font-size: 14px;
        font-weight: bold;
        margin-bottom: 10px;
        padding: 8px 12px;
        background: #f5f7fa;
        border-radius: 4px;
      }
      
      &.success .section-title {
        background: #f0f9eb;
      }
      
      &.failed .section-title {
        background: #fef0f0;
      }
    }
  }
}
</style>
