<template>
  <div>
    <!-- 提交申请 -->
    <el-card shadow="hover" style="margin-bottom: 20px;">
      <template #header><b>提交申请</b></template>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="申请类型" prop="type">
          <el-select v-model="form.type" placeholder="请选择" style="width: 100%" @change="onTypeChange">
            <el-option label="更换宿舍" value="更换宿舍" />
            <el-option label="退宿申请" value="退宿申请" />
            <el-option label="寒暑假留宿" value="寒暑假留宿" />
          </el-select>
        </el-form-item>
        <el-form-item label="申请理由" prop="reason">
          <el-input v-model="form.reason" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item v-if="form.type === '更换宿舍'" label="目标楼栋">
          <el-select v-model="form.targetBuildingId" placeholder="请选择" style="width: 100%" @change="onBuildingChange">
            <el-option v-for="b in store.buildings" :key="b.id" :label="b.name" :value="b.id" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="form.type === '更换宿舍'" label="目标房间">
          <el-select v-model="form.targetRoomId" placeholder="请选择" style="width: 100%">
            <el-option
              v-for="r in availableRooms"
              :key="r.id"
              :label="`${r.roomNumber}号 (${r.beds - getOccupied(r.id)}空位)`"
              :value="r.id"
              :disabled="r.beds - getOccupied(r.id) <= 0"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">提交申请</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 申请记录 -->
    <el-card shadow="hover">
      <template #header><b>申请记录</b></template>
      <el-table :data="myApps" border stripe style="width: 100%">
        <el-table-column prop="id" label="编号" width="70" />
        <el-table-column prop="type" label="申请类型" width="120" />
        <el-table-column prop="reason" label="申请理由" min-width="200" show-overflow-tooltip />
        <el-table-column prop="createdAt" label="提交时间" width="160" />
        <el-table-column label="状态" width="120">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="拒绝理由" min-width="150">
          <template #default="{ row }">{{ row.rejectReason || '-' }}</template>
        </el-table-column>
      </el-table>
      <el-empty v-if="myApps.length === 0" description="暂无申请记录" />
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { getCurrentUser } from '../../utils/auth.js'
import { store } from '../../store/index.js'

const user = getCurrentUser()
const formRef = ref(null)

const form = reactive({
  type: '', reason: '', targetBuildingId: '', targetRoomId: '',
})

const rules = {
  type: [{ required: true, message: '请选择申请类型', trigger: 'change' }],
  reason: [{ required: true, message: '请填写申请理由', trigger: 'blur' }],
}

const student = computed(() =>
  store.students.find(s => s.studentId === user?.refStudentId)
)

const myApps = computed(() =>
  store.applications
    .filter(a => a.studentId === student.value?.id)
    .sort((a, b) => b.id - a.id)
)

const availableRooms = computed(() => {
  if (!form.targetBuildingId) return []
  return store.rooms.filter(r => r.buildingId === form.targetBuildingId)
})

function getOccupied(roomId) {
  return store.students.filter(s => s.roomId === roomId).length
}

function statusType(status) {
  return status === '已同意' ? 'success' : status === '已拒绝' ? 'danger' : 'warning'
}

function onTypeChange() {
  form.targetBuildingId = ''
  form.targetRoomId = ''
}

function onBuildingChange() {
  form.targetRoomId = ''
}

function handleSubmit() {
  formRef.value.validate(valid => {
    if (!valid) return
    const now = new Date()
    const ts = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`
    store.addApplication({
      studentId: student.value?.id,
      studentName: student.value?.name,
      type: form.type,
      reason: form.reason,
      targetBuildingId: form.type === '更换宿舍' ? form.targetBuildingId : null,
      targetRoomId: form.type === '更换宿舍' ? form.targetRoomId : null,
      status: '审批中',
      rejectReason: '',
      createdAt: ts,
    })
    ElMessage.success('申请提交成功')
    formRef.value.resetFields()
  })
}
</script>
