<template>
  <div>
    <!-- 提交报修 -->
    <el-card shadow="hover" style="margin-bottom: 20px;">
      <template #header><b>提交报修</b></template>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="故障类型" prop="type">
              <el-select v-model="form.type" placeholder="请选择" style="width: 100%">
                <el-option label="水电类" value="水电类" />
                <el-option label="木工类" value="木工类" />
                <el-option label="网络类" value="网络类" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话" prop="phone">
              <el-input v-model="form.phone" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="故障描述" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">提交报修</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 报修记录 -->
    <el-card shadow="hover">
      <template #header><b>报修记录</b></template>
      <el-table :data="myMaintenance" border stripe style="width: 100%">
        <el-table-column prop="id" label="编号" width="70" />
        <el-table-column prop="type" label="故障类型" width="100" />
        <el-table-column prop="description" label="故障描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="createdAt" label="提交时间" width="160" />
        <el-table-column label="状态" width="120">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="回复" min-width="150">
          <template #default="{ row }">{{ row.adminReply || '-' }}</template>
        </el-table-column>
      </el-table>
      <el-empty v-if="myMaintenance.length === 0" description="暂无报修记录" />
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

const form = reactive({ type: '', phone: '', description: '' })

const rules = {
  type: [{ required: true, message: '请选择故障类型', trigger: 'change' }],
  description: [{ required: true, message: '请描述故障情况', trigger: 'blur' }],
}

const student = computed(() =>
  store.students.find(s => s.studentId === user?.refStudentId)
)

const myMaintenance = computed(() =>
  store.maintenance
    .filter(m => m.studentId === student.value?.id)
    .sort((a, b) => b.id - a.id)
)

function statusType(status) {
  return status === '已完成' ? 'success' : status === '维修中' ? 'warning' : 'info'
}

function handleSubmit() {
  formRef.value.validate(valid => {
    if (!valid) return
    const now = new Date()
    const ts = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`
    store.addMaintenance({
      studentId: student.value?.id,
      studentName: student.value?.name,
      type: form.type,
      description: form.description,
      phone: form.phone,
      status: '待处理',
      createdAt: ts,
      adminReply: '',
    })
    ElMessage.success('报修提交成功')
    formRef.value.resetFields()
  })
}
</script>
