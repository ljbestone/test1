<template>
  <div>
    <el-card shadow="hover">
      <template #header>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span>房间管理</span>
          <el-button type="primary" size="small" @click="openDialog()">添加房间</el-button>
        </div>
      </template>
      <el-table :data="paginatedData" border stripe style="width: 100%">
        <el-table-column prop="id" label="编号" width="80" />
        <el-table-column label="楼栋名称" width="120">
          <template #default="{ row }">{{ getBuildingName(row.buildingId) }}</template>
        </el-table-column>
        <el-table-column prop="roomNumber" label="房间号" />
        <el-table-column prop="beds" label="床位数" />
        <el-table-column prop="occupied" label="已入住" />
        <el-table-column label="空余床位">
          <template #default="{ row }">{{ row.beds - row.occupied }}</template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="openDialog(row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div style="display: flex; justify-content: flex-end; margin-top: 16px;">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[8, 15, 20, 30]"
          :total="tableData.length"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑房间' : '添加房间'" width="450px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="所属楼栋" prop="buildingId">
          <el-select v-model="form.buildingId" placeholder="请选择楼栋" style="width: 100%">
            <el-option v-for="b in store.buildings" :key="b.id" :label="b.name" :value="b.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="房间号" prop="roomNumber">
          <el-input v-model="form.roomNumber" />
        </el-form-item>
        <el-form-item label="床位数" prop="beds">
          <el-input-number v-model="form.beds" :min="1" :max="8" />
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
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { store } from '../store/index.js'
import { getBuildingName } from '../utils/storage.js'

const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)
const currentPage = ref(1)
const pageSize = ref(10)

const defaultForm = () => ({ buildingId: '', roomNumber: '', beds: 4 })
const form = reactive(defaultForm())

const rules = {
  buildingId: [{ required: true, message: '请选择楼栋', trigger: 'change' }],
  roomNumber: [{ required: true, message: '请输入房间号', trigger: 'blur' }],
}

const tableData = computed(() =>
  store.rooms.map(r => ({
    ...r,
    occupied: store.students.filter(s => s.roomId === r.id).length,
  }))
)

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return tableData.value.slice(start, start + pageSize.value)
})

function openDialog(row) {
  if (row) {
    isEdit.value = true
    Object.assign(form, {
      buildingId: row.buildingId,
      roomNumber: row.roomNumber,
      beds: row.beds,
      id: row.id,
    })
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
      store.updateRoom({ ...form })
      ElMessage.success('更新成功')
    } else {
      store.addRoom({ buildingId: form.buildingId, roomNumber: form.roomNumber, beds: form.beds })
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
  })
}

function handleDelete(row) {
  ElMessageBox.confirm(`确定删除 ${getBuildingName(row.buildingId)}-${row.roomNumber} 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    const ok = store.removeRoom(row.id)
    if (ok) {
      ElMessage.success('删除成功')
    } else {
      ElMessage.warning('该房间下有学生入住，无法删除')
    }
  }).catch(() => {})
}
</script>
