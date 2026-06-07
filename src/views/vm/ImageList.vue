<template>
  <div class="image-list">
    <!-- 搜索表单 -->
    <div class="search-form">
      <el-form :model="searchForm" inline>
        <el-form-item label="镜像名称">
          <el-input v-model="searchForm.name" placeholder="请输入镜像名称" clearable />
        </el-form-item>
        <el-form-item label="镜像类型">
          <el-select v-model="searchForm.type" placeholder="全部类型" clearable style="width: 120px">
            <el-option label="系统镜像" value="系统镜像" />
            <el-option label="应用镜像" value="应用镜像" />
            <el-option label="备份镜像" value="备份镜像" />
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
      <el-button type="primary" @click="handleUpload">
        <el-icon><Upload /></el-icon>
        上传镜像
      </el-button>
      <el-button type="danger" :disabled="selectedRows.length === 0" @click="handleBatchDelete">
        <el-icon><Delete /></el-icon>
        批量删除
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="tableData" v-loading="loading" border stripe @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="50" />
      <el-table-column prop="name" label="镜像名称" min-width="150" />
      <el-table-column prop="platformName" label="所属平台" min-width="120" />
      <el-table-column prop="type" label="类型" min-width="100" />
      <el-table-column prop="format" label="格式" min-width="80" />
      <el-table-column label="大小" min-width="100">
        <template #default="{ row }">
          {{ row.size }} {{ row.sizeUnit }}
        </template>
      </el-table-column>
      <el-table-column prop="osType" label="系统类型" min-width="100" />
      <el-table-column prop="osVersion" label="系统版本" min-width="150" />
      <el-table-column prop="status" label="状态" min-width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" min-width="180" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleExport(row)">导出</el-button>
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

    <!-- 上传对话框 -->
    <el-dialog v-model="uploadDialogVisible" title="上传镜像" width="500px">
      <el-form :model="uploadForm" label-width="100px">
        <el-form-item label="镜像文件">
          <el-upload
            ref="uploadRef"
            :auto-upload="false"
            :limit="1"
            accept=".qcow2,.vmdk,.vhd,.raw,.iso"
          >
            <el-button type="primary">选择文件</el-button>
            <template #tip>
              <div class="el-upload__tip">支持 qcow2, vmdk, vhd, raw, iso 格式</div>
            </template>
          </el-upload>
        </el-form-item>
        <el-form-item label="镜像类型">
          <el-select v-model="uploadForm.type" placeholder="请选择">
            <el-option label="系统镜像" value="系统镜像" />
            <el-option label="应用镜像" value="应用镜像" />
            <el-option label="备份镜像" value="备份镜像" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="uploadDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleUploadSubmit">上传</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getImageList, deleteImage, exportImage, uploadImage } from '@/api/image'

const searchForm = reactive({ name: '', type: '' })
const pagination = reactive({ page: 1, pageSize: 10, total: 0 })
const tableData = ref([])
const loading = ref(false)
const uploadDialogVisible = ref(false)
const uploadForm = reactive({ type: '系统镜像' })

const getStatusType = (status) => {
  const types = { '可用': 'success', '上传中': 'warning', '异常': 'danger' }
  return types[status] || 'info'
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getImageList({ ...searchForm, ...pagination })
    tableData.value = res.data.list
    pagination.total = res.data.total
  } finally {
    loading.value = false
  }
}

const handleSearch = () => { pagination.page = 1; fetchData() }
const handleReset = () => { searchForm.name = ''; searchForm.type = ''; handleSearch() }
const handleUpload = () => { uploadDialogVisible.value = true }
const handleUploadSubmit = async () => {
  ElMessage.success('上传成功')
  uploadDialogVisible.value = false
  fetchData()
}
const handleExport = async (row) => {
  await exportImage(row.id)
  ElMessage.success('导出成功')
}
const selectedRows = ref([])
const handleSelectionChange = (selection) => { selectedRows.value = selection }
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该镜像吗？', '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(async () => {
    await deleteImage(row.id)
    ElMessage.success('删除成功')
    fetchData()
  }).catch(() => {})
}
const handleBatchDelete = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要删除的镜像')
    return
  }
  ElMessageBox.confirm(`确定要删除选中的 ${selectedRows.value.length} 个镜像吗？`, '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(async () => {
    for (const row of selectedRows.value) {
      await deleteImage(row.id)
    }
    ElMessage.success('批量删除成功')
    fetchData()
  }).catch(() => {})
}
const handleSizeChange = (size) => { pagination.pageSize = size; fetchData() }
const handleCurrentChange = (page) => { pagination.page = page; fetchData() }

onMounted(() => { fetchData() })
</script>
