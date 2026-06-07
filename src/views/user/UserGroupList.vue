<template>
  <div class="user-group-list">
    <!-- 搜索表单 -->
    <div class="search-form">
      <el-form :model="searchForm" inline>
        <el-form-item label="用户组名称">
          <el-input v-model="searchForm.name" placeholder="请输入用户组名称" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="启用" value="启用" />
            <el-option label="禁用" value="禁用" />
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
        创建用户组
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="tableData" v-loading="loading" border stripe row-key="id" style="width: 100%">
      <el-table-column prop="name" label="用户组名称" min-width="150" />
      <el-table-column prop="code" label="编码" min-width="150" />
      <el-table-column prop="memberCount" label="成员数量" min-width="100" />
      <el-table-column prop="vmCount" label="虚拟机数" min-width="100" />
      <el-table-column prop="policyCount" label="策略数" min-width="100" />
      <el-table-column prop="status" label="状态" min-width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === '启用' ? 'success' : 'danger'">{{ row.status }}</el-tag>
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
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="800px" @close="handleDialogClose">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="用户组名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入用户组名称" />
        </el-form-item>
        <el-form-item label="编码" prop="code">
          <el-input v-model="formData.code" placeholder="请输入编码" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio label="启用">启用</el-radio>
            <el-radio label="禁用">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="formData.description" type="textarea" rows="3" placeholder="请输入描述" />
        </el-form-item>
        <el-form-item label="成员管理">
          <div class="member-transfer-inline">
            <el-transfer
              v-model="formData.members"
              :data="allUsers"
              :titles="['可选用户', '已选用户']"
              :props="{ key: 'id', label: 'nickname' }"
              filterable
              filter-placeholder="搜索用户"
            />
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 成员管理对话框 -->
    <el-dialog v-model="memberDialogVisible" title="成员管理" width="800px">
      <div class="member-transfer">
        <el-transfer
          v-model="selectedUsers"
          :data="allUsers"
          :titles="['可选用户', '已选用户']"
          :props="{ key: 'id', label: 'nickname' }"
          filterable
          filter-placeholder="搜索用户"
        />
      </div>
      <template #footer>
        <el-button @click="memberDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveMembers">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getUserGroupList, createUserGroup, updateUserGroup, deleteUserGroup, addGroupMembers } from '@/api/userGroup'
import { getUserList } from '@/api/user'

const searchForm = reactive({ name: '', status: '' })
const pagination = reactive({ page: 1, pageSize: 10, total: 0 })
const tableData = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('创建用户组')
const formRef = ref(null)
const formData = reactive({
  id: null, name: '', code: '', status: '启用', description: '', members: []
})
const formRules = {
  name: [{ required: true, message: '请输入用户组名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入编码', trigger: 'blur' }]
}

// 成员管理
const memberDialogVisible = ref(false)
const currentGroupId = ref(null)
const selectedUsers = ref([])
const allUsers = ref([])

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getUserGroupList({ ...searchForm, ...pagination })
    tableData.value = res.data.list
    pagination.total = res.data.total
  } finally {
    loading.value = false
  }
}

const fetchAllUsers = async () => {
  const res = await getUserList({ pageSize: 100 })
  allUsers.value = res.data.list
}

const handleSearch = () => { pagination.page = 1; fetchData() }
const handleReset = () => { searchForm.name = ''; searchForm.status = ''; handleSearch() }
const handleAdd = async () => {
  dialogTitle.value = '创建用户组'
  await fetchAllUsers()
  dialogVisible.value = true
}
const handleEdit = async (row) => {
  dialogTitle.value = '编辑用户组'
  await fetchAllUsers()
  Object.assign(formData, { ...row, members: row.members || [] })
  dialogVisible.value = true
}
const handleMembers = async (row) => {
  currentGroupId.value = row.id
  await fetchAllUsers()
  memberDialogVisible.value = true
}
const handleSaveMembers = async () => {
  await addGroupMembers(currentGroupId.value, { userIds: selectedUsers.value })
  ElMessage.success('保存成功')
  memberDialogVisible.value = false
  fetchData()
}
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该用户组吗？', '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(async () => {
    await deleteUserGroup(row.id)
    ElMessage.success('删除成功')
    fetchData()
  }).catch(() => {})
}
const handleDialogClose = () => {
  formRef.value?.resetFields()
  Object.assign(formData, { id: null, name: '', code: '', status: '启用', description: '', members: [] })
}
const handleSubmit = async () => {
  await formRef.value?.validate(async (valid) => {
    if (valid) {
      if (formData.id) {
        await updateUserGroup(formData.id, formData)
        ElMessage.success('更新成功')
      } else {
        await createUserGroup(formData)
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

.member-transfer {
  display: flex;
  justify-content: center;
  
  .el-transfer {
    width: 100%;
    
    :deep(.el-transfer-panel) {
      width: 45%;
      min-height: 400px;
    }
    
    :deep(.el-transfer__buttons) {
      padding: 0 20px;
    }
  }
}

.member-transfer-inline {
  width: 100%;
  
  .el-transfer {
    display: flex;
    justify-content: center;
    
    :deep(.el-transfer-panel) {
      width: 280px;
      min-height: 300px;
    }
    
    :deep(.el-transfer__buttons) {
      padding: 0 15px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 10px;
      
      .el-transfer__button {
        width: 32px;
        min-width: 32px;
        margin: 0;
        
        &:first-child {
          margin-bottom: 0;
        }
        
        &:last-child {
          margin-left: 0;
        }
      }
    }
  }
}
</style>
