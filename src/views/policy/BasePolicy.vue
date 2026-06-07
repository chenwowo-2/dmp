<template>
  <div class="base-policy">
    <!-- 策略类型标签 -->
    <el-tabs v-model="activeType" @tab-change="handleTabChange">
      <el-tab-pane label="接入策略" name="接入策略" />
      <el-tab-pane label="外设策略" name="外设策略" />
      <el-tab-pane label="文件剪切策略" name="文件剪切策略" />
      <el-tab-pane label="带宽策略" name="带宽策略" />
      <el-tab-pane label="水印策略" name="水印策略" />
      <el-tab-pane label="快照策略" name="快照策略" />
    </el-tabs>

    <!-- 操作按钮 -->
    <div class="table-operations">
      <el-button type="primary" @click="handleAdd">
        <el-icon><Plus /></el-icon>
        创建{{ activeType }}
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="currentPolicyList" v-loading="loading" border stripe>
      <el-table-column prop="name" label="策略名称" min-width="150" />
      <el-table-column prop="priority" label="优先级" min-width="80" />
      <el-table-column prop="status" label="状态" min-width="80">
        <template #default="{ row }">
          <el-switch v-model="row.status" active-value="启用" inactive-value="禁用" @change="handleStatusChange(row)" />
        </template>
      </el-table-column>
      <el-table-column label="操作状态" min-width="100">
        <template #default="{ row }">
          <el-tag v-if="row.operationStatus === '全部成功'" type="success" size="small">全部成功</el-tag>
          <el-tag v-else-if="row.operationStatus === '部分成功'" type="warning" size="small">部分成功</el-tag>
          <el-tag v-else-if="row.operationStatus === '全部失败'" type="danger" size="small">全部失败</el-tag>
          <el-tag v-else type="info" size="small">-</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="平台操作详情" min-width="200">
        <template #default="{ row }">
          <div v-if="row.platformResults && row.platformResults.length" class="platform-tags">
            <el-tooltip v-for="platform in row.platformResults" :key="platform.name" :content="`${platform.name}: ${platform.status}`" placement="top">
              <el-tag :type="getPlatformTagType(platform.status)" size="small" class="platform-tag">
                {{ platform.name }}
              </el-tag>
            </el-tooltip>
          </div>
          <span v-else class="text-muted">-</span>
        </template>
      </el-table-column>
      <el-table-column prop="description" label="描述" min-width="150" show-overflow-tooltip />
      <el-table-column prop="createTime" label="创建时间" min-width="150" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
          <el-button type="info" link @click="handleViewDetail(row)">详情</el-button>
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
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="650px" @close="handleDialogClose">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="120px">
        <el-form-item label="策略名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入策略名称" />
        </el-form-item>
        <el-form-item label="优先级" prop="priority">
          <el-input-number v-model="formData.priority" :min="1" :max="100" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio label="启用">启用</el-radio>
            <el-radio label="禁用">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        
        <!-- 接入策略配置 -->
        <template v-if="activeType === '接入策略'">
          <el-form-item label="允许时段">
            <el-input v-model="formData.config.allowTime" placeholder="例如: 08:00-18:00" />
          </el-form-item>
          <el-form-item label="允许日期">
            <el-checkbox-group v-model="formData.config.allowDays">
              <el-checkbox label="周一" />
              <el-checkbox label="周二" />
              <el-checkbox label="周三" />
              <el-checkbox label="周四" />
              <el-checkbox label="周五" />
              <el-checkbox label="周六" />
              <el-checkbox label="周日" />
            </el-checkbox-group>
          </el-form-item>
          <el-form-item label="最大会话数">
            <el-input-number v-model="formData.config.maxSessions" :min="1" :max="10" />
          </el-form-item>
          <el-form-item label="会话超时(分)">
            <el-input-number v-model="formData.config.sessionTimeout" :min="5" :max="480" />
          </el-form-item>
        </template>

        <!-- 外设策略配置 -->
        <template v-if="activeType === '外设策略'">
          <el-form-item label="USB存储">
            <el-select v-model="formData.config.usb" style="width: 100%">
              <el-option label="禁用" value="禁用" />
              <el-option label="只读" value="只读" />
              <el-option label="读写" value="读写" />
            </el-select>
          </el-form-item>
          <el-form-item label="打印机">
            <el-select v-model="formData.config.printer" style="width: 100%">
              <el-option label="禁用" value="禁用" />
              <el-option label="启用" value="启用" />
            </el-select>
          </el-form-item>
          <el-form-item label="摄像头">
            <el-select v-model="formData.config.camera" style="width: 100%">
              <el-option label="禁用" value="禁用" />
              <el-option label="启用" value="启用" />
            </el-select>
          </el-form-item>
          <el-form-item label="剪贴板">
            <el-select v-model="formData.config.clipboard" style="width: 100%">
              <el-option label="禁用" value="禁用" />
              <el-option label="单向出" value="单向出" />
              <el-option label="单向入" value="单向入" />
              <el-option label="双向" value="双向" />
            </el-select>
          </el-form-item>
        </template>

        <!-- 文件剪切策略配置 -->
        <template v-if="activeType === '文件剪切策略'">
          <el-form-item label="传输方向">
            <el-select v-model="formData.config.direction" style="width: 100%">
              <el-option label="禁用" value="禁用" />
              <el-option label="仅上传" value="仅上传" />
              <el-option label="仅下载" value="仅下载" />
              <el-option label="双向" value="双向" />
            </el-select>
          </el-form-item>
          <el-form-item label="单文件限制(MB)">
            <el-input-number v-model="formData.config.maxFileSize" :min="1" :max="1024" style="width: 100%" />
          </el-form-item>
          <el-form-item label="允许类型">
            <el-input v-model="formData.config.allowTypes" placeholder=".doc,.docx,.pdf" />
          </el-form-item>
        </template>

        <!-- 带宽策略配置 -->
        <template v-if="activeType === '带宽策略'">
          <el-form-item label="上传限制(KB/s)">
            <el-input-number v-model="formData.config.uploadLimit" :min="10" :max="102400" style="width: 100%" />
          </el-form-item>
          <el-form-item label="下载限制(KB/s)">
            <el-input-number v-model="formData.config.downloadLimit" :min="10" :max="102400" style="width: 100%" />
          </el-form-item>
          <el-form-item label="带宽优先级">
            <el-select v-model="formData.config.bandwidthPriority" style="width: 100%">
              <el-option label="高" value="高" />
              <el-option label="中" value="中" />
              <el-option label="低" value="低" />
            </el-select>
          </el-form-item>
        </template>

        <!-- 水印策略配置 -->
        <template v-if="activeType === '水印策略'">
          <el-form-item label="水印类型">
            <el-select v-model="formData.config.type" style="width: 100%">
              <el-option label="文字水印" value="文字水印" />
              <el-option label="图片水印" value="图片水印" />
            </el-select>
          </el-form-item>
          <el-form-item label="水印内容">
            <el-input v-model="formData.config.content" placeholder="请输入水印内容" />
          </el-form-item>
          <el-form-item label="透明度">
            <el-slider v-model="formData.config.opacity" :min="10" :max="50" />
          </el-form-item>
          <el-form-item label="水印位置">
            <el-select v-model="formData.config.position" style="width: 100%">
              <el-option label="左上角" value="左上角" />
              <el-option label="右上角" value="右上角" />
              <el-option label="居中" value="居中" />
              <el-option label="平铺" value="平铺" />
            </el-select>
          </el-form-item>
        </template>

        <!-- 快照策略配置 -->
        <template v-if="activeType === '快照策略'">
          <el-form-item label="快照频率">
            <el-select v-model="formData.config.frequency" style="width: 100%">
              <el-option label="每小时" value="每小时" />
              <el-option label="每天" value="每天" />
              <el-option label="每周" value="每周" />
            </el-select>
          </el-form-item>
          <el-form-item label="保留数量">
            <el-input-number v-model="formData.config.retention" :min="1" :max="30" style="width: 100%" />
          </el-form-item>
          <el-form-item label="快照时间">
            <el-time-picker v-model="formData.config.time" format="HH:mm" value-format="HH:mm" placeholder="选择时间" style="width: 100%" />
          </el-form-item>
        </template>

        <el-form-item label="描述" prop="description">
          <el-input v-model="formData.description" type="textarea" rows="3" placeholder="请输入描述" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 平台部署详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="平台操作详情" width="700px">
      <div v-if="currentDetailPolicy" class="detail-content">
        <div class="detail-header">
          <span class="policy-name">{{ currentDetailPolicy.name }}</span>
          <el-tag :type="getOperationStatusTagType(currentDetailPolicy.operationStatus)" size="default">
            {{ currentDetailPolicy.operationStatus || '-' }}
          </el-tag>
        </div>
        <el-table :data="currentDetailPolicy.platformResults" border stripe>
          <el-table-column prop="name" label="平台名称" min-width="120" />
          <el-table-column label="状态" min-width="100">
            <template #default="{ row }">
              <el-tag :type="getPlatformTagType(row.status)" size="small">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="message" label="消息" min-width="200" show-overflow-tooltip />
          <el-table-column prop="time" label="操作时间" min-width="160" />
          <el-table-column label="操作" width="100" fixed="right">
            <template #default="{ row }">
              <el-button 
                v-if="row.status === '失败'" 
                type="warning" 
                link 
                @click="handleRetry(currentDetailPolicy, row)"
              >
                重试
              </el-button>
              <span v-else class="text-muted">-</span>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
        <el-button 
          v-if="currentDetailPolicy && hasFailedPlatforms(currentDetailPolicy)" 
          type="warning" 
          @click="handleRetryAll(currentDetailPolicy)"
        >
          重试所有失败
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const activeType = ref('接入策略')
const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('创建策略')
const formRef = ref(null)
const pagination = reactive({ page: 1, pageSize: 10, total: 0 })

// 详情弹窗
const detailDialogVisible = ref(false)
const currentDetailPolicy = ref(null)

// 获取平台状态标签类型
const getPlatformTagType = (status) => {
  if (status === '成功') return 'success'
  if (status === '失败') return 'danger'
  return 'warning'
}

// 获取部署状态标签类型
const getOperationStatusTagType = (status) => {
  if (status === '全部成功') return 'success'
  if (status === '部分成功') return 'warning'
  if (status === '全部失败') return 'danger'
  return 'info'
}

// 检查是否有失败的平台
const hasFailedPlatforms = (policy) => {
  if (!policy.platformResults) return false
  return policy.platformResults.some(p => p.status === '失败')
}

// 各类型策略数据
const policyData = reactive({
  '接入策略': [
    { 
      id: 1, 
      name: '默认接入策略', 
      priority: 50, 
      status: '启用', 
      description: '适用于普通用户的默认接入策略', 
      config: { allowTime: '08:00-18:00', allowDays: ['周一', '周二', '周三', '周四', '周五'], maxSessions: 3, sessionTimeout: 30 }, 
      createTime: '2024-01-15 10:00:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-15 10:05:00' },
        { name: '上海平台', status: '成功', message: '操作成功', time: '2024-01-15 10:05:00' },
        { name: '广州平台', status: '失败', message: '平台连接超时', time: '2024-01-15 10:05:00' },
        { name: '深圳平台', status: '成功', message: '操作成功', time: '2024-01-15 10:05:00' }
      ],
      operationStatus: '部分成功'
    },
    { 
      id: 2, 
      name: '高管接入策略', 
      priority: 80, 
      status: '启用', 
      description: '适用于高管的全时段接入策略', 
      config: { allowTime: '00:00-23:59', allowDays: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'], maxSessions: 5, sessionTimeout: 60 }, 
      createTime: '2024-01-16 14:30:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-16 14:35:00' },
        { name: '上海平台', status: '成功', message: '操作成功', time: '2024-01-16 14:35:00' },
        { name: '广州平台', status: '成功', message: '操作成功', time: '2024-01-16 14:35:00' },
        { name: '深圳平台', status: '成功', message: '操作成功', time: '2024-01-16 14:35:00' }
      ],
      operationStatus: '全部成功'
    },
    { 
      id: 3, 
      name: '临时接入策略', 
      priority: 30, 
      status: '禁用', 
      description: '适用于临时访客的受限接入策略', 
      config: { allowTime: '09:00-17:00', allowDays: ['周一', '周二', '周三', '周四', '周五'], maxSessions: 1, sessionTimeout: 15 }, 
      createTime: '2024-01-17 09:00:00',
      platformResults: [],
      operationStatus: ''
    }
  ],
  '外设策略': [
    { 
      id: 1, 
      name: '默认外设策略', 
      priority: 50, 
      status: '启用', 
      description: '默认外设访问控制策略', 
      config: { usb: '只读', printer: '启用', camera: '禁用', clipboard: '单向出' }, 
      createTime: '2024-01-10 10:00:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-10 10:05:00' },
        { name: '上海平台', status: '成功', message: '操作成功', time: '2024-01-10 10:05:00' },
        { name: '广州平台', status: '成功', message: '操作成功', time: '2024-01-10 10:05:00' },
        { name: '深圳平台', status: '成功', message: '操作成功', time: '2024-01-10 10:05:00' }
      ],
      operationStatus: '全部成功'
    },
    { 
      id: 2, 
      name: '高安全外设策略', 
      priority: 90, 
      status: '启用', 
      description: '高安全级别的外设控制策略', 
      config: { usb: '禁用', printer: '禁用', camera: '禁用', clipboard: '禁用' }, 
      createTime: '2024-01-12 14:00:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-12 14:05:00' },
        { name: '上海平台', status: '失败', message: '配置冲突', time: '2024-01-12 14:05:00' },
        { name: '广州平台', status: '成功', message: '操作成功', time: '2024-01-12 14:05:00' },
        { name: '深圳平台', status: '失败', message: '平台版本不兼容', time: '2024-01-12 14:05:00' }
      ],
      operationStatus: '部分成功'
    }
  ],
  '文件剪切策略': [
    { 
      id: 1, 
      name: '默认文件传输策略', 
      priority: 50, 
      status: '启用', 
      description: '默认文件传输控制策略', 
      config: { direction: '双向', maxFileSize: 100, allowTypes: '.doc,.docx,.pdf,.xls,.xlsx' }, 
      createTime: '2024-01-08 10:00:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-08 10:05:00' },
        { name: '上海平台', status: '成功', message: '操作成功', time: '2024-01-08 10:05:00' },
        { name: '广州平台', status: '成功', message: '操作成功', time: '2024-01-08 10:05:00' },
        { name: '深圳平台', status: '成功', message: '操作成功', time: '2024-01-08 10:05:00' }
      ],
      operationStatus: '全部成功'
    },
    { 
      id: 2, 
      name: '严格文件传输策略', 
      priority: 80, 
      status: '启用', 
      description: '严格限制文件传输策略', 
      config: { direction: '仅下载', maxFileSize: 50, allowTypes: '.pdf' }, 
      createTime: '2024-01-10 15:00:00',
      platformResults: [
        { name: '北京平台', status: '失败', message: '存储空间不足', time: '2024-01-10 15:05:00' },
        { name: '上海平台', status: '失败', message: '权限不足', time: '2024-01-10 15:05:00' },
        { name: '广州平台', status: '失败', message: '网络异常', time: '2024-01-10 15:05:00' },
        { name: '深圳平台', status: '失败', message: '服务不可用', time: '2024-01-10 15:05:00' }
      ],
      operationStatus: '全部失败'
    }
  ],
  '带宽策略': [
    { 
      id: 1, 
      name: '默认带宽策略', 
      priority: 50, 
      status: '启用', 
      description: '默认带宽限制策略', 
      config: { uploadLimit: 512, downloadLimit: 2048, bandwidthPriority: '中' }, 
      createTime: '2024-01-05 10:00:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-05 10:05:00' },
        { name: '上海平台', status: '成功', message: '操作成功', time: '2024-01-05 10:05:00' },
        { name: '广州平台', status: '成功', message: '操作成功', time: '2024-01-05 10:05:00' },
        { name: '深圳平台', status: '成功', message: '操作成功', time: '2024-01-05 10:05:00' }
      ],
      operationStatus: '全部成功'
    },
    { 
      id: 2, 
      name: '高优先级带宽策略', 
      priority: 90, 
      status: '启用', 
      description: '高优先级用户带宽策略', 
      config: { uploadLimit: 2048, downloadLimit: 10240, bandwidthPriority: '高' }, 
      createTime: '2024-01-07 14:00:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-07 14:05:00' },
        { name: '上海平台', status: '成功', message: '操作成功', time: '2024-01-07 14:05:00' },
        { name: '广州平台', status: '成功', message: '操作成功', time: '2024-01-07 14:05:00' },
        { name: '深圳平台', status: '成功', message: '操作成功', time: '2024-01-07 14:05:00' }
      ],
      operationStatus: '全部成功'
    }
  ],
  '水印策略': [
    { 
      id: 1, 
      name: '默认水印策略', 
      priority: 50, 
      status: '启用', 
      description: '默认屏幕水印策略', 
      config: { type: '文字水印', content: '公司内部资料', opacity: 20, position: '平铺' }, 
      createTime: '2024-01-03 10:00:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-03 10:05:00' },
        { name: '上海平台', status: '成功', message: '操作成功', time: '2024-01-03 10:05:00' },
        { name: '广州平台', status: '成功', message: '操作成功', time: '2024-01-03 10:05:00' },
        { name: '深圳平台', status: '成功', message: '操作成功', time: '2024-01-03 10:05:00' }
      ],
      operationStatus: '全部成功'
    },
    { 
      id: 2, 
      name: '高管水印策略', 
      priority: 70, 
      status: '启用', 
      description: '高管专用水印策略', 
      config: { type: '文字水印', content: '机密文件-高管专用', opacity: 15, position: '居中' }, 
      createTime: '2024-01-05 15:00:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-05 15:05:00' },
        { name: '上海平台', status: '成功', message: '操作成功', time: '2024-01-05 15:05:00' },
        { name: '广州平台', status: '成功', message: '操作成功', time: '2024-01-05 15:05:00' },
        { name: '深圳平台', status: '成功', message: '操作成功', time: '2024-01-05 15:05:00' }
      ],
      operationStatus: '全部成功'
    }
  ],
  '快照策略': [
    { 
      id: 1, 
      name: '默认快照策略', 
      priority: 50, 
      status: '启用', 
      description: '默认虚拟机快照策略', 
      config: { frequency: '每天', retention: 7, time: '02:00' }, 
      createTime: '2024-01-01 10:00:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-01 10:05:00' },
        { name: '上海平台', status: '成功', message: '操作成功', time: '2024-01-01 10:05:00' },
        { name: '广州平台', status: '成功', message: '操作成功', time: '2024-01-01 10:05:00' },
        { name: '深圳平台', status: '成功', message: '操作成功', time: '2024-01-01 10:05:00' }
      ],
      operationStatus: '全部成功'
    },
    { 
      id: 2, 
      name: '高频快照策略', 
      priority: 80, 
      status: '启用', 
      description: '高频虚拟机快照策略', 
      config: { frequency: '每小时', retention: 24, time: '00:00' }, 
      createTime: '2024-01-02 14:00:00',
      platformResults: [
        { name: '北京平台', status: '成功', message: '操作成功', time: '2024-01-02 14:05:00' },
        { name: '上海平台', status: '成功', message: '操作成功', time: '2024-01-02 14:05:00' },
        { name: '广州平台', status: '失败', message: '存储空间不足', time: '2024-01-02 14:05:00' },
        { name: '深圳平台', status: '成功', message: '操作成功', time: '2024-01-02 14:05:00' }
      ],
      operationStatus: '部分成功'
    }
  ]
})

// 当前策略列表
const currentPolicyList = computed(() => {
  const list = policyData[activeType.value] || []
  pagination.total = list.length
  const start = (pagination.page - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return list.slice(start, end)
})

// 表单数据
const formData = reactive({
  id: null,
  name: '',
  priority: 50,
  status: '启用',
  description: '',
  config: {}
})

// 表单验证规则
const formRules = {
  name: [{ required: true, message: '请输入策略名称', trigger: 'blur' }],
  priority: [{ required: true, message: '请输入优先级', trigger: 'blur' }]
}

// 获取默认配置
const getDefaultConfig = () => {
  const configs = {
    '接入策略': { allowTime: '08:00-18:00', allowDays: ['周一', '周二', '周三', '周四', '周五'], maxSessions: 3, sessionTimeout: 30 },
    '外设策略': { usb: '只读', printer: '启用', camera: '禁用', clipboard: '禁用' },
    '文件剪切策略': { direction: '禁用', maxFileSize: 100, allowTypes: '' },
    '带宽策略': { uploadLimit: 512, downloadLimit: 2048, bandwidthPriority: '中' },
    '水印策略': { type: '文字水印', content: '', opacity: 20, position: '平铺' },
    '快照策略': { frequency: '每天', retention: 7, time: '02:00' }
  }
  return { ...configs[activeType.value] }
}

// 标签切换
const handleTabChange = () => {
  pagination.page = 1
}

// 创建策略
const handleAdd = () => {
  dialogTitle.value = `创建${activeType.value}`
  formData.id = null
  formData.name = ''
  formData.priority = 50
  formData.status = '启用'
  formData.description = ''
  formData.config = getDefaultConfig()
  dialogVisible.value = true
}

// 编辑策略
const handleEdit = (row) => {
  dialogTitle.value = `编辑${activeType.value}`
  formData.id = row.id
  formData.name = row.name
  formData.priority = row.priority
  formData.status = row.status
  formData.description = row.description
  formData.config = { ...row.config }
  dialogVisible.value = true
}

// 查看详情
const handleViewDetail = (row) => {
  currentDetailPolicy.value = row
  detailDialogVisible.value = true
}

// 删除策略
const handleDelete = (row) => {
  ElMessageBox.confirm(`确定要删除策略"${row.name}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.info(`正在从各平台删除策略"${row.name}"...`)
    const results = simulatePlatformOperation('删除')
    const failedCount = results.filter(r => r.status === '失败').length
    const index = policyData[activeType.value].findIndex(item => item.id === row.id)
    if (index > -1) {
      policyData[activeType.value].splice(index, 1)
    }
    if (failedCount === 0) {
      ElMessage.success('策略已从所有平台删除成功')
    } else if (failedCount === results.length) {
      ElMessage.error('策略从所有平台删除均失败，请手动处理')
    } else {
      ElMessage.warning(`策略删除成功，但有${failedCount}个平台删除失败`)
    }
  }).catch(() => {})
}

const platforms = ['北京平台', '上海平台', '广州平台', '深圳平台']

const simulatePlatformOperation = (action = '操作') => {
  return platforms.map(name => {
    const isSuccess = Math.random() > 0.25
    const messages = {
      success: `${action}成功`,
      fail: ['连接超时', '配置冲突', '权限不足', '服务不可用', '存储空间不足', '网络异常', '平台版本不兼容'][Math.floor(Math.random() * 7)]
    }
    return {
      name,
      status: isSuccess ? '成功' : '失败',
      message: isSuccess ? messages.success : messages.fail,
      time: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
    }
  })
}

const updateOperationStatus = (policy) => {
  if (!policy.platformResults || policy.platformResults.length === 0) {
    policy.operationStatus = ''
    return
  }
  const successCount = policy.platformResults.filter(p => p.status === '成功').length
  const totalCount = policy.platformResults.length
  if (successCount === totalCount) {
    policy.operationStatus = '全部成功'
  } else if (successCount === 0) {
    policy.operationStatus = '全部失败'
  } else {
    policy.operationStatus = '部分成功'
  }
}

const handleStatusChange = (row) => {
  const action = row.status === '启用' ? '启用' : '禁用'
  ElMessage.info(`正在${action}策略到各平台...`)
  row.platformResults = simulatePlatformOperation(action)
  updateOperationStatus(row)
  if (row.operationStatus === '全部成功') {
    ElMessage.success(`策略已在所有平台${action}`)
  } else if (row.operationStatus === '全部失败') {
    ElMessage.error(`策略在所有平台${action}均失败`)
  } else {
    ElMessage.warning(`策略${action}部分平台失败，请查看详情`)
  }
}

const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (valid) {
      const action = formData.id ? '更新' : '创建'
      ElMessage.info(`正在${action}策略到各平台...`)
      
      if (formData.id) {
        const index = policyData[activeType.value].findIndex(item => item.id === formData.id)
        if (index > -1) {
          policyData[activeType.value][index] = {
            ...policyData[activeType.value][index],
            name: formData.name,
            priority: formData.priority,
            status: formData.status,
            description: formData.description,
            config: { ...formData.config }
          }
          const policy = policyData[activeType.value][index]
          policy.platformResults = simulatePlatformOperation(action)
          updateOperationStatus(policy)
          if (policy.operationStatus === '全部成功') {
            ElMessage.success(`策略已在所有平台${action}成功`)
          } else if (policy.operationStatus === '全部失败') {
            ElMessage.error(`策略${action}在所有平台均失败`)
          } else {
            ElMessage.warning(`策略${action}部分平台失败，请查看详情`)
          }
        }
      } else {
        const newPolicy = {
          id: Date.now(),
          name: formData.name,
          priority: formData.priority,
          status: formData.status,
          description: formData.description,
          config: { ...formData.config },
          createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
          platformResults: simulatePlatformOperation(action),
          operationStatus: ''
        }
        updateOperationStatus(newPolicy)
        policyData[activeType.value].push(newPolicy)
        if (newPolicy.operationStatus === '全部成功') {
          ElMessage.success('策略已在所有平台创建成功')
        } else if (newPolicy.operationStatus === '全部失败') {
          ElMessage.error('策略在所有平台创建均失败')
        } else {
          ElMessage.warning('策略创建部分平台失败，请查看详情')
        }
      }
      dialogVisible.value = false
    }
  })
}

// 对话框关闭
const handleDialogClose = () => {
  formRef.value?.resetFields()
}

// 分页
const handleSizeChange = (val) => {
  pagination.pageSize = val
  pagination.page = 1
}

const handleCurrentChange = (val) => {
  pagination.page = val
}

// 重试单个平台
const handleRetry = (policy, platform) => {
  ElMessage.info(`正在重试操作到${platform.name}...`)
  setTimeout(() => {
    const isSuccess = Math.random() > 0.3
    platform.status = isSuccess ? '成功' : '失败'
    platform.message = isSuccess ? '操作成功' : ['连接超时', '配置冲突', '权限不足', '服务不可用', '存储空间不足'][Math.floor(Math.random() * 5)]
    platform.time = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
    updateOperationStatus(policy)
    if (isSuccess) {
      ElMessage.success(`${platform.name}操作成功`)
    } else {
      ElMessage.error(`${platform.name}操作失败: ${platform.message}`)
    }
  }, 1000)
}

const handleRetryAll = (policy) => {
  const failedPlatforms = policy.platformResults.filter(p => p.status === '失败')
  ElMessage.info(`正在重试操作到${failedPlatforms.length}个失败平台...`)
  setTimeout(() => {
    failedPlatforms.forEach(platform => {
      const isSuccess = Math.random() > 0.3
      platform.status = isSuccess ? '成功' : '失败'
      platform.message = isSuccess ? '操作成功' : ['连接超时', '配置冲突', '权限不足', '服务不可用', '存储空间不足'][Math.floor(Math.random() * 5)]
      platform.time = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
    })
    updateOperationStatus(policy)
    const stillFailedCount = policy.platformResults.filter(p => p.status === '失败').length
    if (stillFailedCount === 0) {
      ElMessage.success('所有失败平台已重新操作成功')
    } else {
      ElMessage.warning(`重试完成，仍有${stillFailedCount}个平台失败`)
    }
  }, 1500)
}
</script>

<style scoped lang="scss">
.base-policy {
  padding: 20px;
  
  .table-operations {
    margin-bottom: 16px;
  }
  
  .pagination-container {
    margin-top: 16px;
    display: flex;
    justify-content: flex-end;
  }
  
  .platform-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    
    .platform-tag {
      margin: 2px;
    }
  }
  
  .text-muted {
    color: #909399;
  }
  
  .detail-content {
    .detail-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      
      .policy-name {
        font-size: 16px;
        font-weight: 600;
      }
    }
  }
}
</style>

