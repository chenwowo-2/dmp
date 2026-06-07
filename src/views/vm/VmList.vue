<template>
  <div class="vm-list">
    <!-- 搜索表单 -->
    <div class="search-form">
      <el-form :model="searchForm" inline>
        <el-form-item label="虚拟机名称">
          <el-input v-model="searchForm.name" placeholder="请输入虚拟机名称" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="运行中" value="运行中" />
            <el-option label="已停止" value="已停止" />
            <el-option label="异常" value="异常" />
            <el-option label="创建中" value="创建中" />
          </el-select>
        </el-form-item>
        <el-form-item label="所属平台">
          <el-select v-model="searchForm.platformId" placeholder="全部平台" clearable style="width: 150px">
            <el-option v-for="item in platformOptions" :key="item.id" :label="item.name" :value="item.id" />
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
        创建虚拟机
      </el-button>
      <el-button type="success" @click="handleBatchStart" :disabled="!selectedRows.length">
        <el-icon><VideoPlay /></el-icon>
        批量启动
      </el-button>
      <el-button type="warning" @click="handleBatchStop" :disabled="!selectedRows.length">
        <el-icon><VideoPause /></el-icon>
        批量停止
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table
      :data="tableData"
      v-loading="loading"
      border
      stripe
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" />
      <el-table-column prop="name" label="名称" min-width="150" />
      <el-table-column prop="platformName" label="所属平台" min-width="120" />
      <el-table-column prop="status" label="状态" min-width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="osType" label="操作系统" min-width="150" />
      <el-table-column label="配置" min-width="150">
        <template #default="{ row }">
          {{ row.cpuCores }}核 / {{ row.memory }}GB
        </template>
      </el-table-column>
      <el-table-column prop="ip" label="IP地址" min-width="140" />
      <el-table-column prop="userName" label="所属用户" min-width="120" />
      <el-table-column prop="createTime" label="创建时间" min-width="180" />
      <el-table-column label="操作" width="340" fixed="right">
        <template #default="{ row }">
          <el-button type="success" link @click="handleStart(row)" :disabled="row.status !== '已停止'">启动</el-button>
          <el-button type="warning" link @click="handleStop(row)" :disabled="row.status !== '运行中'">停止</el-button>
          <el-button type="primary" link @click="handleRestart(row)" :disabled="row.status !== '运行中'">重启</el-button>
          <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
          <el-button type="info" link @click="handleBindUser(row)">绑定用户</el-button>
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

    <!-- 创建/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
      @close="handleDialogClose"
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="100px"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="虚拟机名称" prop="name">
              <el-input v-model="formData.name" placeholder="请输入虚拟机名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属平台" prop="platformId">
              <el-select v-model="formData.platformId" placeholder="请选择平台">
                <el-option v-for="item in platformOptions" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="模板" prop="templateId">
              <el-select v-model="formData.templateId" placeholder="请选择模板">
                <el-option v-for="item in templateOptions" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="网络" prop="networkId">
              <el-select v-model="formData.networkId" placeholder="请选择网络">
                <el-option v-for="item in networkOptions" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="CPU核数" prop="cpuCores">
              <el-select v-model="formData.cpuCores" placeholder="请选择CPU核数">
                <el-option label="2核" :value="2" />
                <el-option label="4核" :value="4" />
                <el-option label="8核" :value="8" />
                <el-option label="16核" :value="16" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="内存" prop="memory">
              <el-select v-model="formData.memory" placeholder="请选择内存">
                <el-option label="4GB" :value="4" />
                <el-option label="8GB" :value="8" />
                <el-option label="16GB" :value="16" />
                <el-option label="32GB" :value="32" />
                <el-option label="64GB" :value="64" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="磁盘大小" prop="disk">
              <el-input-number v-model="formData.disk" :min="10" :max="2000" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属用户" prop="userId">
              <el-select v-model="formData.userId" placeholder="请选择用户">
                <el-option v-for="item in userOptions" :key="item.id" :label="item.nickname" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="描述" prop="description">
              <el-input v-model="formData.description" type="textarea" rows="3" placeholder="请输入描述" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 绑定用户对话框 -->
    <el-dialog v-model="bindUserDialogVisible" title="绑定用户" width="500px" @close="handleBindUserDialogClose">
      <el-form ref="bindUserFormRef" :model="bindUserFormData" :rules="bindUserFormRules" label-width="100px">
        <el-form-item label="虚拟机" prop="vmName">
          <el-input v-model="bindUserFormData.vmName" disabled />
        </el-form-item>
        <el-form-item label="所属平台" prop="platformName">
          <el-input v-model="bindUserFormData.platformName" disabled />
        </el-form-item>
        <el-form-item label="绑定用户" prop="userId">
          <el-select v-model="bindUserFormData.userId" placeholder="请选择要绑定的用户" style="width: 100%">
            <el-option v-for="item in userOptions" :key="item.id" :label="item.nickname" :value="item.id" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="bindUserDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleBindUserSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getVmList, createVm, updateVm, deleteVm, startVm, stopVm, restartVm } from '@/api/vm'
import { getPlatformList } from '@/api/platform'
import { getTemplateList } from '@/api/template'
import { getNetworkList } from '@/api/network'
import { getUserList } from '@/api/user'

// 搜索表单
const searchForm = reactive({
  name: '',
  status: '',
  platformId: ''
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
const selectedRows = ref([])

// 下拉选项
const platformOptions = ref([])
const templateOptions = ref([])
const networkOptions = ref([])
const userOptions = ref([])

// 对话框
const dialogVisible = ref(false)
const dialogTitle = ref('创建虚拟机')
const formRef = ref(null)
const formData = reactive({
  id: null,
  name: '',
  platformId: '',
  templateId: '',
  networkId: '',
  cpuCores: 4,
  memory: 8,
  disk: 100,
  userId: '',
  description: ''
})

// 绑定用户对话框
const bindUserDialogVisible = ref(false)
const bindUserFormRef = ref(null)
const bindUserFormData = reactive({
  vmId: null,
  vmName: '',
  platformName: '',
  userId: ''
})

const bindUserFormRules = {
  userId: [{ required: true, message: '请选择要绑定的用户', trigger: 'change' }]
}

const formRules = {
  name: [{ required: true, message: '请输入虚拟机名称', trigger: 'blur' }],
  platformId: [{ required: true, message: '请选择平台', trigger: 'change' }],
  templateId: [{ required: true, message: '请选择模板', trigger: 'change' }],
  networkId: [{ required: true, message: '请选择网络', trigger: 'change' }],
  cpuCores: [{ required: true, message: '请选择CPU核数', trigger: 'change' }],
  memory: [{ required: true, message: '请选择内存', trigger: 'change' }],
  disk: [{ required: true, message: '请输入磁盘大小', trigger: 'blur' }]
}

// 获取状态类型
const getStatusType = (status) => {
  const types = {
    '运行中': 'success',
    '已停止': 'info',
    '异常': 'danger',
    '创建中': 'warning'
  }
  return types[status] || 'info'
}

// 获取列表数据
const fetchData = async () => {
  loading.value = true
  try {
    const res = await getVmList({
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

// 获取下拉选项
const fetchOptions = async () => {
  try {
    const [platformRes, templateRes, networkRes, userRes] = await Promise.all([
      getPlatformList({ pageSize: 100 }),
      getTemplateList({ pageSize: 100 }),
      getNetworkList({ pageSize: 100 }),
      getUserList({ pageSize: 100 })
    ])
    platformOptions.value = platformRes.data.list
    templateOptions.value = templateRes.data.list
    networkOptions.value = networkRes.data.list
    userOptions.value = userRes.data.list
  } catch (error) {
    console.error(error)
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
  searchForm.platformId = ''
  handleSearch()
}

// 选择变化
const handleSelectionChange = (rows) => {
  selectedRows.value = rows
}

// 添加
const handleAdd = () => {
  dialogTitle.value = '创建虚拟机'
  dialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  dialogTitle.value = '编辑虚拟机'
  Object.assign(formData, row)
  dialogVisible.value = true
}

// 启动
const handleStart = async (row) => {
  try {
    await startVm(row.id)
    ElMessage.success('启动成功')
    fetchData()
  } catch (error) {
    console.error(error)
  }
}

// 停止
const handleStop = async (row) => {
  try {
    await stopVm(row.id)
    ElMessage.success('停止成功')
    fetchData()
  } catch (error) {
    console.error(error)
  }
}

// 重启
const handleRestart = async (row) => {
  try {
    await restartVm(row.id)
    ElMessage.success('重启成功')
    fetchData()
  } catch (error) {
    console.error(error)
  }
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该虚拟机吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    await deleteVm(row.id)
    ElMessage.success('删除成功')
    fetchData()
  }).catch(() => {})
}

// 批量启动
const handleBatchStart = () => {
  const ids = selectedRows.value.map(row => row.id)
  ElMessage.info(`批量启动: ${ids.join(',')}`)
}

// 批量停止
const handleBatchStop = () => {
  const ids = selectedRows.value.map(row => row.id)
  ElMessage.info(`批量停止: ${ids.join(',')}`)
}

// 绑定用户
const handleBindUser = (row) => {
  bindUserFormData.vmId = row.id
  bindUserFormData.vmName = row.name
  bindUserFormData.platformName = row.platformName
  bindUserFormData.userId = row.userId || ''
  bindUserDialogVisible.value = true
}

// 绑定用户对话框关闭
const handleBindUserDialogClose = () => {
  bindUserFormRef.value?.resetFields()
  Object.assign(bindUserFormData, {
    vmId: null,
    vmName: '',
    platformName: '',
    userId: ''
  })
}

// 绑定用户提交
const handleBindUserSubmit = async () => {
  if (!bindUserFormRef.value) return
  
  await bindUserFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        // 找到选中的用户
        const selectedUser = userOptions.value.find(u => u.id === bindUserFormData.userId)
        // 更新虚拟机的用户绑定
        const vmIndex = tableData.value.findIndex(vm => vm.id === bindUserFormData.vmId)
        if (vmIndex !== -1) {
          tableData.value[vmIndex].userId = bindUserFormData.userId
          tableData.value[vmIndex].userName = selectedUser ? selectedUser.nickname : ''
        }
        ElMessage.success('绑定用户成功，将在平台创建用户')
        bindUserDialogVisible.value = false
      } catch (error) {
        console.error(error)
      }
    }
  })
}

// 对话框关闭
const handleDialogClose = () => {
  formRef.value?.resetFields()
  Object.assign(formData, {
    id: null,
    name: '',
    platformId: '',
    templateId: '',
    networkId: '',
    cpuCores: 4,
    memory: 8,
    disk: 100,
    userId: '',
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
          await updateVm(formData.id, formData)
          ElMessage.success('更新成功')
        } else {
          await createVm(formData)
          ElMessage.success('创建成功')
        }
        dialogVisible.value = false
        fetchData()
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
  fetchOptions()
})
</script>
