<template>
  <div class="template-list">
    <!-- 搜索表单 -->
    <div class="search-form">
      <el-form :model="searchForm" inline>
        <el-form-item label="模板名称">
          <el-input v-model="searchForm.name" placeholder="请输入模板名称" clearable />
        </el-form-item>
        <el-form-item label="所属平台">
          <el-select v-model="searchForm.platformId" placeholder="全部平台" clearable style="width: 150px">
            <el-option v-for="item in platformOptions" :key="item.id" :label="item.name" :value="item.id" />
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
        创建模板
      </el-button>
      <el-button type="danger" :disabled="selectedRows.length === 0" @click="handleBatchDelete">
        <el-icon><Delete /></el-icon>
        批量删除
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="tableData" v-loading="loading" border stripe @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="50" />
      <el-table-column prop="name" label="模板名称" min-width="150" />
      <el-table-column prop="platformName" label="所属平台" min-width="120" />
      <el-table-column prop="osType" label="操作系统" min-width="150" />
      <el-table-column label="配置" min-width="150">
        <template #default="{ row }">
          {{ row.cpuCores }}核 / {{ row.memory }}GB / {{ row.disk }}GB
        </template>
      </el-table-column>
      <el-table-column prop="diskFormat" label="磁盘格式" min-width="100" />
      <el-table-column prop="size" label="大小(GB)" min-width="100" />
      <el-table-column prop="status" label="状态" min-width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="vmCount" label="创建虚拟机数" min-width="120" />
      <el-table-column prop="createTime" label="创建时间" min-width="180" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleClone(row)">克隆</el-button>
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

    <!-- 创建模板对话框 -->
    <el-dialog v-model="dialogVisible" title="创建模板" width="600px" @close="handleDialogClose">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="模板名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入模板名称" />
        </el-form-item>
        <el-form-item label="所属平台" prop="platformId">
          <el-select v-model="formData.platformId" placeholder="请选择平台">
            <el-option v-for="item in platformOptions" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="操作系统" prop="osType">
          <el-select v-model="formData.osType" placeholder="请选择操作系统">
            <el-option label="CentOS 7" value="CentOS 7" />
            <el-option label="CentOS 8" value="CentOS 8" />
            <el-option label="Ubuntu 20.04" value="Ubuntu 20.04" />
            <el-option label="Ubuntu 22.04" value="Ubuntu 22.04" />
            <el-option label="Windows Server 2019" value="Windows Server 2019" />
            <el-option label="Windows Server 2022" value="Windows Server 2022" />
            <el-option label="Windows 10" value="Windows 10" />
            <el-option label="Windows 11" value="Windows 11" />
          </el-select>
        </el-form-item>
        <el-form-item label="CPU核数" prop="cpuCores">
          <el-select v-model="formData.cpuCores" placeholder="请选择">
            <el-option label="2核" :value="2" />
            <el-option label="4核" :value="4" />
            <el-option label="8核" :value="8" />
          </el-select>
        </el-form-item>
        <el-form-item label="内存" prop="memory">
          <el-select v-model="formData.memory" placeholder="请选择">
            <el-option label="4GB" :value="4" />
            <el-option label="8GB" :value="8" />
            <el-option label="16GB" :value="16" />
            <el-option label="32GB" :value="32" />
          </el-select>
        </el-form-item>
        <el-form-item label="磁盘大小" prop="disk">
          <el-input-number v-model="formData.disk" :min="10" :max="500" />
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
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getTemplateList, createTemplate, deleteTemplate, cloneTemplate } from '@/api/template'
import { getPlatformList } from '@/api/platform'

const searchForm = reactive({ name: '', platformId: '' })
const pagination = reactive({ page: 1, pageSize: 10, total: 0 })
const tableData = ref([])
const loading = ref(false)
const platformOptions = ref([])
const dialogVisible = ref(false)
const formRef = ref(null)
const formData = reactive({
  name: '', platformId: '', osType: '', cpuCores: 4, memory: 8, disk: 100, description: ''
})
const formRules = {
  name: [{ required: true, message: '请输入模板名称', trigger: 'blur' }],
  platformId: [{ required: true, message: '请选择平台', trigger: 'change' }],
  osType: [{ required: true, message: '请选择操作系统', trigger: 'change' }]
}

const getStatusType = (status) => {
  const types = { '可用': 'success', '创建中': 'warning', '异常': 'danger' }
  return types[status] || 'info'
}

const fetchData = async () => {
  loading.value = true
  console.log(getTemplateList({ ...searchForm, ...pagination }))
  const res = await getTemplateList({ ...searchForm, ...pagination })
  console.log('getTemplateList res:', res)
  tableData.value = res.data.list
  pagination.total = res.data.total
  loading.value = false
}

const fetchOptions = async () => {
  const res = await getPlatformList({ pageSize: 100 })
  platformOptions.value = res.data.list
}

const handleSearch = () => { pagination.page = 1; fetchData() }
const handleReset = () => { searchForm.name = ''; searchForm.platformId = ''; handleSearch() }
const handleAdd = () => { dialogVisible.value = true }
const handleClone = async (row) => {
  await cloneTemplate(row.id)
  ElMessage.success('克隆成功')
  fetchData()
}
const selectedRows = ref([])
const handleSelectionChange = (selection) => { selectedRows.value = selection }
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该模板吗？', '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(async () => {
    await deleteTemplate(row.id)
    ElMessage.success('删除成功')
    fetchData()
  }).catch(() => {})
}
const handleBatchDelete = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要删除的模板')
    return
  }
  ElMessageBox.confirm(`确定要删除选中的 ${selectedRows.value.length} 个模板吗？`, '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(async () => {
    for (const row of selectedRows.value) {
      await deleteTemplate(row.id)
    }
    ElMessage.success('批量删除成功')
    fetchData()
  }).catch(() => {})
}
const handleDialogClose = () => {
  formRef.value?.resetFields()
  Object.assign(formData, { name: '', platformId: '', osType: '', cpuCores: 4, memory: 8, disk: 100, description: '' })
}
const handleSubmit = async () => {
  await formRef.value?.validate(async (valid) => {
    if (valid) {
      await createTemplate(formData)
      ElMessage.success('创建成功')
      dialogVisible.value = false
      fetchData()
    }
  })
}
const handleSizeChange = (size) => { pagination.pageSize = size; fetchData() }
const handleCurrentChange = (page) => { pagination.page = page; fetchData() }

onMounted(() => { fetchData(); fetchOptions() })
</script>
