<template>
  <div class="user-list">
    <!-- 搜索表单 -->
    <div class="search-form">
      <el-form :model="searchForm" inline>
        <el-form-item label="用户名">
          <el-input v-model="searchForm.username" placeholder="请输入用户名" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="启用" value="启用" />
            <el-option label="禁用" value="禁用" />
          </el-select>
        </el-form-item>
        <el-form-item label="用户组">
          <el-select v-model="searchForm.groupId" placeholder="全部用户组" clearable style="width: 150px">
            <el-option v-for="item in groupOptions" :key="item.id" :label="item.name" :value="item.id" />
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
        添加用户
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="tableData" v-loading="loading" border stripe style="width: 100%">
      <el-table-column prop="username" label="用户名" min-width="120" />
      <el-table-column prop="nickname" label="昵称" min-width="100" />
      <el-table-column prop="email" label="邮箱" min-width="180" />
      <el-table-column prop="phone" label="手机号" min-width="130" />
      <el-table-column prop="role" label="角色" min-width="100" />
      <el-table-column prop="groupName" label="用户组" min-width="120" />
      <el-table-column prop="vmCount" label="虚拟机数" min-width="100" />
      <el-table-column prop="status" label="状态" min-width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === '启用' ? 'success' : 'danger'">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="lastLoginTime" label="最后登录" min-width="180" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
          <el-button type="warning" link @click="handleResetPwd(row)">重置密码</el-button>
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
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="550px" @close="handleDialogClose">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" :disabled="!!formData.id" />
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="formData.nickname" placeholder="请输入昵称" />
        </el-form-item>
        <el-form-item label="密码" prop="password" v-if="!formData.id">
          <el-input v-model="formData.password" type="password" placeholder="请输入密码" show-password />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="formData.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="formData.role" placeholder="请选择角色">
            <el-option label="管理员" value="管理员" />
            <el-option label="普通用户" value="普通用户" />
            <el-option label="访客" value="访客" />
          </el-select>
        </el-form-item>
        <el-form-item label="用户组" prop="groupId">
          <el-select v-model="formData.groupId" placeholder="请选择用户组">
            <el-option v-for="item in groupOptions" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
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
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 创建结果对话框 -->
    <el-dialog v-model="resultDialogVisible" title="用户创建结果" width="600px">
      <div class="result-container">
        <div v-if="createResults.success.length > 0" class="result-section success">
          <div class="section-title">
            <el-icon style="color: #67c23a; margin-right: 5px;"><SuccessFilled /></el-icon>
            成功创建 ({{ createResults.success.length }})
          </div>
          <el-table :data="createResults.success" border size="small">
            <el-table-column prop="username" label="用户名" />
            <el-table-column prop="nickname" label="昵称" />
            <el-table-column prop="platform" label="平台" />
          </el-table>
        </div>
        <div v-if="createResults.failed.length > 0" class="result-section failed">
          <div class="section-title">
            <el-icon style="color: #f56c6c; margin-right: 5px;"><CircleCloseFilled /></el-icon>
            创建失败 ({{ createResults.failed.length }})
          </div>
          <el-table :data="createResults.failed" border size="small">
            <el-table-column prop="username" label="用户名" />
            <el-table-column prop="nickname" label="昵称" />
            <el-table-column prop="platform" label="平台" />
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
import { ElMessage, ElMessageBox } from 'element-plus'
import { SuccessFilled, CircleCloseFilled } from '@element-plus/icons-vue'
import { getUserList, createUser, updateUser, deleteUser } from '@/api/user'
import { getUserGroupList } from '@/api/userGroup'
import { getPlatformList } from '@/api/platform'

const searchForm = reactive({ username: '', status: '', groupId: '' })
const pagination = reactive({ page: 1, pageSize: 10, total: 0 })
const tableData = ref([])
const loading = ref(false)
const groupOptions = ref([])
const platformOptions = ref([])
const dialogVisible = ref(false)
const dialogTitle = ref('添加用户')
const formRef = ref(null)
const formData = reactive({
  id: null, username: '', nickname: '', password: '', email: '', phone: '',
  role: '普通用户', groupId: '', status: '启用', description: ''
})

// 创建结果对话框
const resultDialogVisible = ref(false)
const createResults = reactive({
  success: [],
  failed: []
})
const formRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  email: [{ type: 'email', message: '请输入正确的邮箱', trigger: 'blur' }]
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getUserList({ ...searchForm, ...pagination })
    tableData.value = res.data.list
    pagination.total = res.data.total
  } finally {
    loading.value = false
  }
}

const fetchGroupOptions = async () => {
  const res = await getUserGroupList({ pageSize: 100 })
  groupOptions.value = res.data.list
}

const fetchPlatformOptions = async () => {
  const res = await getPlatformList({ pageSize: 100 })
  platformOptions.value = res.data.list
}

const handleSearch = () => { pagination.page = 1; fetchData() }
const handleReset = () => { searchForm.username = ''; searchForm.status = ''; searchForm.groupId = ''; handleSearch() }
const handleAdd = () => { dialogTitle.value = '添加用户'; dialogVisible.value = true }
const handleEdit = (row) => {
  dialogTitle.value = '编辑用户'
  Object.assign(formData, row)
  dialogVisible.value = true
}
const handleResetPwd = (row) => {
  ElMessageBox.confirm('确定要重置该用户的密码吗？', '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(() => {
    ElMessage.success('密码已重置为: 123456')
  }).catch(() => {})
}
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该用户吗？', '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(async () => {
    await deleteUser(row.id)
    ElMessage.success('删除成功')
    fetchData()
  }).catch(() => {})
}
const handleDialogClose = () => {
  formRef.value?.resetFields()
  Object.assign(formData, {
    id: null, username: '', nickname: '', password: '', email: '', phone: '',
    role: '普通用户', groupId: '', status: '启用', description: ''
  })
}
const handleSubmit = async () => {
  await formRef.value?.validate(async (valid) => {
    if (valid) {
      if (formData.id) {
        await updateUser(formData.id, formData)
        ElMessage.success('更新成功')
        dialogVisible.value = false
        fetchData()
      } else {
        await createUser(formData)
        
        // 模拟多平台创建用户结果
        createResults.success = []
        createResults.failed = []
        
        // 遍历所有平台，模拟在每个平台创建用户
        platformOptions.value.forEach(platform => {
          const isSuccess = Math.random() > 0.2 // 80%成功率
          if (isSuccess) {
            createResults.success.push({
              username: formData.username,
              nickname: formData.nickname,
              platform: platform.name
            })
          } else {
            createResults.failed.push({
              username: formData.username,
              nickname: formData.nickname,
              platform: platform.name,
              reason: '平台连接失败'
            })
          }
        })
        
        dialogVisible.value = false
        
        // 显示创建结果
        if (createResults.failed.length > 0 || createResults.success.length > 0) {
          resultDialogVisible.value = true
        } else {
          ElMessage.success('创建成功')
        }
        
        fetchData()
      }
    }
  })
}
const handleSizeChange = (size) => { pagination.pageSize = size; fetchData() }
const handleCurrentChange = (page) => { pagination.page = page; fetchData() }

onMounted(() => { fetchData(); fetchGroupOptions(); fetchPlatformOptions() })
</script>

<style lang="scss" scoped>
.user-list {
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
