<template>
  <div>
    <el-card shadow="hover">
      <template #header><b>报修工单管理</b></template>
      <el-table :data="store.maintenance" border stripe style="width: 100%">
        <el-table-column prop="id" label="编号" width="70" />
        <el-table-column prop="studentName" label="报修人" width="100" />
        <el-table-column prop="type" label="故障类型" width="100" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="description" label="故障描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="createdAt" label="提交时间" width="160" />
        <el-table-column label="状态" width="120">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220">
          <template #default="{ row }">
            <el-select
              v-model="row.status"
              size="small"
              style="width: 110px; margin-right: 6px;"
              @change="(val) => updateStatus(row, val)"
            >
              <el-option label="待处理" value="待处理" />
              <el-option label="维修中" value="维修中" />
              <el-option label="已完成" value="已完成" />
            </el-select>
            <el-button size="small" @click="openReply(row)">回复</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-empty v-if="store.maintenance.length === 0" description="暂无报修记录" />
    </el-card>

    <el-dialog v-model="replyVisible" title="回复报修" width="450px">
      <el-form>
        <el-form-item label="回复内容">
          <el-input v-model="replyText" type="textarea" :rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="replyVisible = false">取消</el-button>
        <el-button type="primary" @click="saveReply">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { store } from '../store/index.js'

const replyVisible = ref(false)
const replyText = ref('')
const currentRow = ref(null)

function statusType(status) {
  return status === '已完成' ? 'success' : status === '维修中' ? 'warning' : 'info'
}

function updateStatus(row, val) {
  const now = new Date()
  const ts = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`
  store.updateMaintenance({ ...row, status: val, updatedAt: ts })
  ElMessage.success('状态已更新')
}

function openReply(row) {
  currentRow.value = row
  replyText.value = row.adminReply || ''
  replyVisible.value = true
}

function saveReply() {
  store.updateMaintenance({ ...currentRow.value, adminReply: replyText.value })
  replyVisible.value = false
  ElMessage.success('回复已保存')
}
</script>
