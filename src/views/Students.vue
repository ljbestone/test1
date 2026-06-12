<template>
  <div>
    <el-card shadow="hover">
      <template #header>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span>学生入住管理</span>
          <div>
            <el-button size="small" @click="handleExport">导出 Excel</el-button>
            <el-button size="small" @click="triggerImport">导入 Excel</el-button>
            <el-button type="primary" size="small" @click="openDialog()">添加学生</el-button>
          </div>
        </div>
      </template>
      <input
        ref="fileInputRef"
        type="file"
        accept=".xlsx,.xls"
        style="display: none"
        @change="handleImport"
      />
      <el-table :data="tableData" border stripe style="width: 100%">
        <el-table-column prop="id" label="编号" width="80" />
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="studentId" label="学号" />
        <el-table-column prop="gender" label="性别" width="70" />
        <el-table-column prop="phone" label="电话" width="130" />
        <el-table-column label="入住楼栋" width="100">
          <template #default="{ row }">{{ getBuildingName(row.buildingId) }}</template>
        </el-table-column>
        <el-table-column label="房间号" width="120">
          <template #default="{ row }">{{ getRoomDisplay(row) }}</template>
        </el-table-column>
        <el-table-column label="晚间签到" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="isCheckedIn(row) ? 'success' : 'danger'" size="small" effect="dark">
              {{ isCheckedIn(row) ? '已签到 ' + getCheckinTime(row) : '未签到' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="openDialog(row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑学生' : '添加学生'" width="500px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="学号" prop="studentId">
          <el-input v-model="form.studentId" />
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="form.gender">
            <el-radio value="男">男</el-radio>
            <el-radio value="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="电话">
          <el-input v-model="form.phone" />
        </el-form-item>
        <el-form-item label="入住楼栋" prop="buildingId">
          <el-select v-model="form.buildingId" placeholder="请选择楼栋" style="width: 100%" @change="onBuildingChange">
            <el-option v-for="b in store.buildings" :key="b.id" :label="b.name" :value="b.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="房间号" prop="roomId">
          <el-select v-model="form.roomId" placeholder="请选择房间" style="width: 100%">
            <el-option
              v-for="r in availableRooms"
              :key="r.id"
              :label="`${r.roomNumber}号 (${r.beds - getRoomOccupied(r.id)}空位)`"
              :value="r.id"
              :disabled="r.beds - getRoomOccupied(r.id) <= 0"
            />
          </el-select>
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
import * as XLSX from 'xlsx'
import { store } from '../store/index.js'
import { getBuildingName, getRoomNumber } from '../utils/storage.js'

const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)
const fileInputRef = ref(null)

const defaultForm = () => ({
  name: '', studentId: '', gender: '男', phone: '', buildingId: '', roomId: '',
})
const form = reactive(defaultForm())

const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  studentId: [{ required: true, message: '请输入学号', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  buildingId: [{ required: true, message: '请选择楼栋', trigger: 'change' }],
  roomId: [{ required: true, message: '请选择房间', trigger: 'change' }],
}

function getRoomOccupied(roomId) {
  return store.students.filter(s => s.roomId === roomId).length
}

function getRoomDisplay(row) {
  const r = store.rooms.find(x => x.id === row.roomId)
  return r ? r.roomNumber : ''
}

const availableRooms = computed(() => {
  if (!form.buildingId) return []
  return store.rooms.filter(r => r.buildingId === form.buildingId)
})

const tableData = computed(() => store.students)

function isCheckedIn(row) {
  return store.studentCheckedIn(row.id)
}

function getCheckinTime(row) {
  const todayStr = getTodayStr()
  const record = store.checkinRecords.find(
    r => r.studentId === row.id && r.date === todayStr
  )
  return record ? record.time : ''
}

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function onBuildingChange() {
  form.roomId = ''
}

function openDialog(row) {
  if (row) {
    isEdit.value = true
    Object.assign(form, {
      name: row.name,
      studentId: row.studentId,
      gender: row.gender,
      phone: row.phone || '',
      buildingId: row.buildingId,
      roomId: row.roomId,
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
      store.updateStudent({ ...form })
      ElMessage.success('更新成功')
    } else {
      store.addStudent({
        name: form.name,
        studentId: form.studentId,
        gender: form.gender,
        phone: form.phone,
        buildingId: form.buildingId,
        roomId: form.roomId,
      })
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
  })
}

function handleDelete(row) {
  ElMessageBox.confirm(`确定删除学生 "${row.name}" 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    store.removeStudent(row.id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

function triggerImport() {
  fileInputRef.value.click()
}

function handleImport(e) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => {
    const workbook = XLSX.read(ev.target.result, { type: 'array' })
    const sheet = workbook.Sheets[workbook.SheetNames[0]]
    const rows = XLSX.utils.sheet_to_json(sheet)
    let count = 0
    for (const r of rows) {
      const building = store.buildings.find(b => r.楼栋 && b.name.includes(r.楼栋))
      const room = store.rooms.find(rm =>
        building && rm.buildingId === building.id && rm.roomNumber === String(r.房间号)
      )
      if (building && room) {
        store.addStudent({
          name: r.姓名 || '',
          studentId: String(r.学号 || ''),
          gender: r.性别 || '男',
          phone: String(r.电话 || ''),
          buildingId: building.id,
          roomId: room.id,
        })
        count++
      }
    }
    ElMessage.success(`成功导入 ${count} 名学生`)
    fileInputRef.value.value = ''
  }
  reader.readAsArrayBuffer(file)
}

function handleExport() {
  const data = store.students.map(s => ({
    编号: s.id,
    姓名: s.name,
    学号: s.studentId,
    性别: s.gender,
    电话: s.phone || '',
    楼栋: getBuildingName(s.buildingId),
    房间号: getRoomDisplay(s),
  }))
  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '学生名单')
  XLSX.writeFile(wb, '学生名单.xlsx')
  ElMessage.success('导出成功')
}
</script>
