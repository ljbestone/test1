<template>
  <div>
    <el-card shadow="hover">
      <template #header>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span>宿舍楼宇管理</span>
          <el-button type="primary" size="small" @click="openDialog()">添加楼栋</el-button>
        </div>
      </template>
      <el-table :data="store.buildings" border stripe style="width: 100%">
        <el-table-column prop="id" label="编号" width="80" />
        <el-table-column prop="name" label="楼栋名称" />
        <el-table-column prop="floors" label="楼层数" />
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="openDialog(row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑楼栋' : '添加楼栋'" width="400px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="楼栋名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="楼层数" prop="floors">
          <el-input-number v-model="form.floors" :min="1" :max="20" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { store } from '../store/index.js'

const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)

const defaultForm = () => ({ name: '', floors: 6 })
const form = reactive(defaultForm())

const rules = {
  name: [{ required: true, message: '请输入楼栋名称', trigger: 'blur' }],
}

function openDialog(row) {
  if (row) {
    isEdit.value = true
    Object.assign(form, { name: row.name, floors: row.floors, id: row.id })
  } else {
    isEdit.value = false
    Object.assign(form, defaultForm())
  }
  dialogVisible.value = true
}

function handleSave() {
  formRef.value.validate(valid => {
    if (!valid) return
    if (isEdit.value) {
      store.updateBuilding({ ...form })
      ElMessage.success('更新成功')
    } else {
      store.addBuilding({ name: form.name, floors: form.floors })
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
  })
}

function handleDelete(row) {
  ElMessageBox.confirm(`确定删除 "${row.name}" 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    const ok = store.removeBuilding(row.id)
    if (ok) {
      ElMessage.success('删除成功')
    } else {
      ElMessage.warning('该楼栋下存在房间，无法删除')
    }
  }).catch(() => {})
}
</script>
