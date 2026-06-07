<template>
  <div class="network-list">
    <!-- 搜索表单 -->
    <div class="search-form">
      <el-form :model="searchForm" inline>
        <el-form-item label="网络名称">
          <el-input v-model="searchForm.name" placeholder="请输入网络名称" clearable />
        </el-form-item>
        <el-form-item label="网络类型">
          <el-select v-model="searchForm.type" placeholder="全部类型" clearable style="width: 120px">
            <el-option label="桥接网络" value="桥接网络" />
            <el-option label="NAT网络" value="NAT网络" />
            <el-option label="隔离网络" value="隔离网络" />
            <el-option label="VLAN网络" value="VLAN网络" />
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
        创建网络
      </el-button>
      <el-button type="danger" :disabled="selectedRows.length === 0" @click="handleBatchDelete">
        <el-icon><Delete /></el-icon>
        批量删除
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="tableData" v-loading="loading" border stripe @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="50" />
      <el-table-column prop="name" label="网络名称" min-width="150" />
      <el-table-column prop="type" label="类型" min-width="100" />
      <el-table-column prop="vlanId" label="VLAN ID" min-width="100" />
      <el-table-column prop="subnet" label="子网" min-width="140" />
      <el-table-column prop="gateway" label="网关" min-width="140" />
      <el-table-column prop="dhcp" label="DHCP" min-width="80">
        <template #default="{ row }">
          <el-tag :type="row.dhcp ? 'success' : 'info'">{{ row.dhcp ? '开启' : '关闭' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="vmCount" label="虚拟机数" min-width="100" />
      <el-table-column prop="status" label="状态" min-width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === '可用' ? 'success' : 'danger'">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" min-width="180" />
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="{ row }">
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

    <!-- 创建/编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px" @close="handleDialogClose">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="网络名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入网络名称" />
        </el-form-item>
        <el-form-item label="网络类型" prop="type">
          <el-select v-model="formData.type" placeholder="请选择类型">
            <el-option label="桥接网络" value="桥接网络" />
            <el-option label="NAT网络" value="NAT网络" />
            <el-option label="隔离网络" value="隔离网络" />
            <el-option label="VLAN网络" value="VLAN网络" />
          </el-select>
        </el-form-item>
        <el-form-item label="VLAN ID" prop="vlanId" v-if="formData.type === 'VLAN网络'">
          <el-input-number v-model="formData.vlanId" :min="1" :max="4094" />
        </el-form-item>
        <el-form-item label="子网" prop="subnet">
          <el-input v-model="formData.subnet" placeholder="例如: 192.168.1.0" />
        </el-form-item>
        <el-form-item label="子网掩码" prop="netmask">
          <el-input v-model="formData.netmask" placeholder="例如: 255.255.255.0" />
        </el-form-item>
        <el-form-item label="网关" prop="gateway">
          <el-input v-model="formData.gateway" placeholder="例如: 192.168.1.1" />
        </el-form-item>
        <el-form-item label="DHCP">
          <el-switch v-model="formData.dhcp" />
        </el-form-item>
        <el-form-item label="DHCP范围" v-if="formData.dhcp">
          <el-col :span="11">
            <el-input v-model="formData.dhcpStart" placeholder="起始IP" />
          </el-col>
          <el-col :span="2" style="text-align: center">-</el-col>
          <el-col :span="11">
            <el-input v-model="formData.dhcpEnd" placeholder="结束IP" />
          </el-col>
        </el-form-item>
        <el-form-item label="带宽(Mbps)" prop="bandwidth">
          <el-input-number v-model="formData.bandwidth" :min="10" :max="10000" />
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
import { getNetworkList, createNetwork, updateNetwork, deleteNetwork } from '@/api/network'

const searchForm = reactive({ name: '', type: '' })
const pagination = reactive({ page: 1, pageSize: 10, total: 0 })
const tableData = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('创建网络')
const formRef = ref(null)
const formData = reactive({
  id: null, name: '', type: '', vlanId: 1, subnet: '', netmask: '255.255.255.0',
  gateway: '', dhcp: false, dhcpStart: '', dhcpEnd: '', bandwidth: 1000, description: ''
})
const formRules = {
  name: [{ required: true, message: '请输入网络名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择网络类型', trigger: 'change' }],
  subnet: [{ required: true, message: '请输入子网', trigger: 'blur' }],
  gateway: [{ required: true, message: '请输入网关', trigger: 'blur' }]
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getNetworkList({ ...searchForm, ...pagination })
    tableData.value = res.data.list
    pagination.total = res.data.total
  } finally {
    loading.value = false
  }
}

const handleSearch = () => { pagination.page = 1; fetchData() }
const handleReset = () => { searchForm.name = ''; searchForm.type = ''; handleSearch() }
const handleAdd = () => { dialogTitle.value = '创建网络'; dialogVisible.value = true }
const handleEdit = (row) => {
  dialogTitle.value = '编辑网络'
  Object.assign(formData, row)
  dialogVisible.value = true
}
const selectedRows = ref([])
const handleSelectionChange = (selection) => { selectedRows.value = selection }
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该网络吗？', '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(async () => {
    await deleteNetwork(row.id)
    ElMessage.success('删除成功')
    fetchData()
  }).catch(() => {})
}
const handleBatchDelete = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要删除的网络')
    return
  }
  ElMessageBox.confirm(`确定要删除选中的 ${selectedRows.value.length} 个网络吗？`, '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(async () => {
    for (const row of selectedRows.value) {
      await deleteNetwork(row.id)
    }
    ElMessage.success('批量删除成功')
    fetchData()
  }).catch(() => {})
}
const handleDialogClose = () => {
  formRef.value?.resetFields()
  Object.assign(formData, {
    id: null, name: '', type: '', vlanId: 1, subnet: '', netmask: '255.255.255.0',
    gateway: '', dhcp: false, dhcpStart: '', dhcpEnd: '', bandwidth: 1000, description: ''
  })
}
const handleSubmit = async () => {
  await formRef.value?.validate(async (valid) => {
    if (valid) {
      if (formData.id) {
        await updateNetwork(formData.id, formData)
        ElMessage.success('更新成功')
      } else {
        await createNetwork(formData)
        ElMessage.success('创建成功')
      }
      dialogVisible.value = false
      fetchData()
    }
  })
}
const handleSizeChange = (size) => { pagination.pageSize = size; fetchData() }
const handleCurrentChange = (page) => { pagination.page = page; fetchData() }

onMounted(() => { fetchData() })
</script>
