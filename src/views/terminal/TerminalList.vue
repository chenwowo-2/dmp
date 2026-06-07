<template>
  <div class="terminal-list">
    <!-- 搜索表单 -->
    <div class="search-form">
      <el-form :model="searchForm" inline>
        <el-form-item label="终端名称">
          <el-input v-model="searchForm.name" placeholder="请输入终端名称" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="在线" value="在线" />
            <el-option label="离线" value="离线" />
            <el-option label="异常" value="异常" />
          </el-select>
        </el-form-item>
        <el-form-item label="终端类型">
          <el-select v-model="searchForm.type" placeholder="全部类型" clearable style="width: 120px">
            <el-option label="瘦终端" value="瘦终端" />
            <el-option label="PC客户端" value="PC客户端" />
            <el-option label="移动端" value="移动端" />
            <el-option label="Web端" value="Web端" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 数据表格 -->
    <el-table :data="tableData" v-loading="loading" border stripe>
      <el-table-column prop="name" label="终端名称" min-width="150" />
      <el-table-column prop="type" label="类型" min-width="100" />
      <el-table-column prop="osType" label="操作系统" min-width="120" />
      <el-table-column prop="ip" label="IP地址" min-width="140" />
      <el-table-column prop="mac" label="MAC地址" min-width="150" />
      <el-table-column prop="status" label="状态" min-width="80">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="userName" label="绑定用户" min-width="100" />
      <el-table-column prop="clientVersion" label="客户端版本" min-width="120" />
      <el-table-column prop="lastOnlineTime" label="最后在线时间" min-width="180" />
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleDetail(row)">详情</el-button>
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

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="终端详情" width="600px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="终端名称">{{ terminalDetail.name }}</el-descriptions-item>
        <el-descriptions-item label="终端类型">{{ terminalDetail.type }}</el-descriptions-item>
        <el-descriptions-item label="操作系统">{{ terminalDetail.osType }}</el-descriptions-item>
        <el-descriptions-item label="系统版本">{{ terminalDetail.osVersion }}</el-descriptions-item>
        <el-descriptions-item label="IP地址">{{ terminalDetail.ip }}</el-descriptions-item>
        <el-descriptions-item label="MAC地址">{{ terminalDetail.mac }}</el-descriptions-item>
        <el-descriptions-item label="客户端版本">{{ terminalDetail.clientVersion }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(terminalDetail.status)">{{ terminalDetail.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="绑定用户">{{ terminalDetail.userName }}</el-descriptions-item>
        <el-descriptions-item label="位置">{{ terminalDetail.location }}</el-descriptions-item>
        <el-descriptions-item label="CPU">{{ terminalDetail.cpu }}</el-descriptions-item>
        <el-descriptions-item label="内存">{{ terminalDetail.memory }} GB</el-descriptions-item>
        <el-descriptions-item label="磁盘">{{ terminalDetail.disk }} GB</el-descriptions-item>
        <el-descriptions-item label="最后在线时间">{{ terminalDetail.lastOnlineTime }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ terminalDetail.createTime }}</el-descriptions-item>
        <el-descriptions-item label="描述" :span="2">{{ terminalDetail.description }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getTerminalList, getTerminalDetail, deleteTerminal } from '@/api/terminal'

const searchForm = reactive({ name: '', status: '', type: '' })
const pagination = reactive({ page: 1, pageSize: 10, total: 0 })
const tableData = ref([])
const loading = ref(false)
const detailDialogVisible = ref(false)
const terminalDetail = ref({})

const getStatusType = (status) => {
  const types = { '在线': 'success', '离线': 'info', '异常': 'danger' }
  return types[status] || 'info'
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getTerminalList({ ...searchForm, ...pagination })
    tableData.value = res.data.list
    pagination.total = res.data.total
  } finally {
    loading.value = false
  }
}

const handleSearch = () => { pagination.page = 1; fetchData() }
const handleReset = () => { searchForm.name = ''; searchForm.status = ''; searchForm.type = ''; handleSearch() }
const handleDetail = async (row) => {
  const res = await getTerminalDetail(row.id)
  terminalDetail.value = res.data
  detailDialogVisible.value = true
}
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该终端吗？', '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(async () => {
    await deleteTerminal(row.id)
    ElMessage.success('删除成功')
    fetchData()
  }).catch(() => {})
}
const handleSizeChange = (size) => { pagination.pageSize = size; fetchData() }
const handleCurrentChange = (page) => { pagination.page = page; fetchData() }

onMounted(() => { fetchData() })
</script>
