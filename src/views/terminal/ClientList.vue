<template>
  <div class="client-list">
    <!-- 搜索表单 -->
    <div class="search-form">
      <el-form :model="searchForm" inline>
        <el-form-item label="平台">
          <el-select v-model="searchForm.platform" placeholder="请选择平台" clearable>
            <el-option label="Windows" value="Windows" />
            <el-option label="Linux" value="Linux" />
            <el-option label="macOS" value="macOS" />
            <el-option label="Android" value="Android" />
            <el-option label="iOS" value="iOS" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
            <el-option label="已发布" value="已发布" />
            <el-option label="测试中" value="测试中" />
            <el-option label="已下线" value="已下线" />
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
      <el-button type="primary" @click="handlePublish">
        <el-icon><Upload /></el-icon>
        发布新版本
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="tableData" v-loading="loading" border stripe style="width: 100%">
      <el-table-column prop="version" label="版本号" min-width="120" />
      <el-table-column prop="platform" label="平台" min-width="100" />
      <el-table-column label="包大小" min-width="100">
        <template #default="{ row }">
          {{ row.packageSize }} {{ row.packageSizeUnit }}
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" min-width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="最新版本" min-width="90">
        <template #default="{ row }">
          <el-tag v-if="row.isLatest" type="success">是</el-tag>
          <el-tag v-else type="info">否</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="downloadCount" label="下载次数" min-width="100" />
      <el-table-column prop="releaseTime" label="发布时间" min-width="140" />
      <el-table-column prop="releaseNote" label="更新说明" min-width="200" show-overflow-tooltip />
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleDownload(row)">下载</el-button>
          <el-button type="info" link @click="handleOffline(row)" v-if="row.status === '已发布'">下线</el-button>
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

    <!-- 发布对话框 -->
    <el-dialog v-model="publishDialogVisible" title="发布新版本" width="600px">
      <el-form ref="formRef" :model="publishForm" :rules="formRules" label-width="100px">
        <el-form-item label="版本号" prop="version">
          <el-input v-model="publishForm.version" placeholder="例如: v1.0.0" />
        </el-form-item>
        <el-form-item label="平台" prop="platform">
          <el-select v-model="publishForm.platform" placeholder="请选择平台">
            <el-option label="Windows" value="Windows" />
            <el-option label="Linux" value="Linux" />
            <el-option label="macOS" value="macOS" />
            <el-option label="Android" value="Android" />
            <el-option label="iOS" value="iOS" />
          </el-select>
        </el-form-item>
        <el-form-item label="安装包">
          <el-upload
            ref="uploadRef"
            :auto-upload="false"
            :limit="1"
          >
            <el-button type="primary">选择文件</el-button>
          </el-upload>
        </el-form-item>
        <el-form-item label="更新说明" prop="releaseNote">
          <el-input v-model="publishForm.releaseNote" type="textarea" rows="5" placeholder="请输入更新说明" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="publishDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handlePublishSubmit">发布</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getClientList, publishClientVersion } from '@/api/client'

const searchForm = reactive({ platform: '', status: '' })
const pagination = reactive({ page: 1, pageSize: 10, total: 0 })
const tableData = ref([])
const loading = ref(false)
const publishDialogVisible = ref(false)
const formRef = ref(null)
const publishForm = reactive({
  version: '', platform: '', releaseNote: ''
})
const formRules = {
  version: [{ required: true, message: '请输入版本号', trigger: 'blur' }],
  platform: [{ required: true, message: '请选择平台', trigger: 'change' }],
  releaseNote: [{ required: true, message: '请输入更新说明', trigger: 'blur' }]
}

const getStatusType = (status) => {
  const types = { '已发布': 'success', '测试中': 'warning', '已下线': 'info' }
  return types[status] || 'info'
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getClientList({ ...searchForm, ...pagination })
    tableData.value = res.data.list
    pagination.total = res.data.total
  } finally {
    loading.value = false
  }
}

const handleSearch = () => { pagination.page = 1; fetchData() }
const handleReset = () => { searchForm.platform = ''; searchForm.status = ''; handleSearch() }
const handlePublish = () => { publishDialogVisible.value = true }
const handlePublishSubmit = async () => {
  await formRef.value?.validate(async (valid) => {
    if (valid) {
      await publishClientVersion(publishForm)
      ElMessage.success('发布成功')
      publishDialogVisible.value = false
      fetchData()
    }
  })
}
const handleDownload = (row) => {
  ElMessage.success('开始下载: ' + row.downloadUrl)
}
const handleOffline = (row) => {
  ElMessageBox.confirm('确定要下线该版本吗？', '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(() => {
    ElMessage.success('已下线')
    fetchData()
  }).catch(() => {})
}
const handleSizeChange = (size) => { pagination.pageSize = size; fetchData() }
const handleCurrentChange = (page) => { pagination.page = page; fetchData() }

onMounted(() => { fetchData() })
</script>
