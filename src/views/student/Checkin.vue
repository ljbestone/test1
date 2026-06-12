<template>
  <div>
    <!-- 签到主体卡片 -->
    <el-row :gutter="20">
      <el-col :span="16">
        <el-card shadow="hover" class="checkin-main-card">
          <div class="checkin-hero">
            <div class="checkin-date-block">
              <div class="checkin-weekday">{{ weekday }}</div>
              <div class="checkin-date">{{ todayStr }}</div>
              <div class="checkin-tip">晚间回寝签到 · 请于 21:00-23:00 完成</div>
            </div>
            <div class="checkin-action-block">
              <template v-if="checkedInToday">
                <div class="checked-in-success">
                  <el-icon :size="64" color="#67c23a"><CircleCheckFilled /></el-icon>
                  <div class="checked-in-label">今日已签到</div>
                  <div class="checked-in-time">签到时间：<b>{{ todayRecord?.time }}</b></div>
                </div>
              </template>
              <template v-else>
                <div class="checkin-reminder">宝，请尽快完成签到🥰</div>
                <div class="checkin-clock">
                  <span class="clock-time">{{ currentTime }}</span>
                </div>
                <el-button
                  type="success"
                  size="large"
                  round
                  class="checkin-btn"
                  @click="handleCheckin"
                  :loading="checking"
                >
                  <el-icon :size="22"><Check /></el-icon>
                  <span>点击签到</span>
                </el-button>
                <div class="checkin-warning">
                  <el-icon><WarningFilled /></el-icon> 超时将记为晚归，请及时签到
                </div>
              </template>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 签到统计卡片 -->
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div style="display: flex; align-items: center; gap: 8px;">
              <el-icon :size="20" color="#409eff"><DataAnalysis /></el-icon>
              <b>本月签到统计</b>
            </div>
          </template>
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-value" style="color: #67c23a;">{{ stats.checked }}</div>
              <div class="stat-label">已签到</div>
            </div>
            <div class="stat-item">
              <div class="stat-value" style="color: #f56c6c;">{{ stats.missed }}</div>
              <div class="stat-label">未签到</div>
            </div>
            <div class="stat-item">
              <div class="stat-value" style="color: #e6a23c;">{{ stats.late }}</div>
              <div class="stat-label">晚归次数</div>
            </div>
            <div class="stat-item">
              <div class="stat-value" style="color: #409eff;">{{ stats.rate }}%</div>
              <div class="stat-label">签到率</div>
            </div>
          </div>
          <el-divider style="margin: 12px 0;" />
          <div style="font-size: 13px; color: #606266; line-height: 1.8;">
            <p><b>签到规则：</b></p>
            <p>1. 每日 21:00 - 23:00 为签到时段</p>
            <p>2. 23:00 后签到记为晚归</p>
            <p>3. 连续3天未签到将通知辅导员</p>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 近期签到记录 -->
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="24">
        <el-card shadow="hover">
          <template #header>
            <div style="display: flex; align-items: center; gap: 8px;">
              <el-icon :size="20" color="#67c23a"><List /></el-icon>
              <b>近期签到记录</b>
            </div>
          </template>
          <el-table :data="recentRecords" border stripe size="small" style="width: 100%" max-height="400">
            <el-table-column prop="date" label="日期" width="140" />
            <el-table-column prop="weekday" label="星期" width="80" />
            <el-table-column label="签到时间" width="120">
              <template #default="{ row }">
                <template v-if="row.time">
                  <el-tag :type="row.isLate ? 'warning' : 'success'" size="small">{{ row.time }}</el-tag>
                </template>
                <el-tag v-else type="danger" size="small">未签到</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="状态" width="100">
              <template #default="{ row }">
                <el-tag v-if="row.time && row.isLate" type="warning" size="small">晚归</el-tag>
                <el-tag v-else-if="row.time" type="success" size="small">正常</el-tag>
                <el-tag v-else type="danger" size="small">缺勤</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="remark" label="备注" min-width="150">
              <template #default="{ row }">
                {{ row.isLate ? '签到时间超过23:00，记为晚归' : row.time ? '-' : '当日未完成签到' }}
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getCurrentUser } from '../../utils/auth.js'
import { store } from '../../store/index.js'
import { getTodayStr, getNowTime, getStudents, saveStudents, getCheckinRecords, saveCheckinRecords } from '../../utils/storage.js'

const user = getCurrentUser()
const checking = ref(false)
const currentTime = ref(getNowTime())

let timer = null

onMounted(() => {
  timer = setInterval(() => {
    currentTime.value = getNowTime()
  }, 30000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})

const student = computed(() =>
  store.students.find(s => s.studentId === user?.refStudentId)
)

const todayStr = computed(() => getTodayStr())

const weekday = computed(() => {
  const map = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return map[new Date().getDay()]
})

const checkedInToday = computed(() => {
  if (!student.value) return false
  return store.studentCheckedIn(student.value.id)
})

const todayRecord = computed(() => {
  if (!student.value) return null
  return store.checkinRecords.find(
    r => r.studentId === student.value.id && r.date === todayStr.value
  )
})

// 本月统计数据
const stats = computed(() => {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = now.getDate()

  let checked = 0
  let missed = 0
  let late = 0

  for (let day = 1; day <= today; day++) {
    const d = new Date(year, month, day)
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const record = store.checkinRecords.find(
      r => r.studentId === student.value?.id && r.date === dateStr
    )
    if (record) {
      checked++
      if (record.time > '23:00') late++
    } else {
      missed++
    }
  }

  const total = checked + missed
  const rate = total > 0 ? Math.round((checked / total) * 100) : 0

  return { checked, missed, late, rate }
})

// 近期签到记录（最近14天）
const recentRecords = computed(() => {
  const result = []
  const now = new Date()
  const weekdayMap = ['日', '一', '二', '三', '四', '五', '六']

  for (let i = 13; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const record = store.checkinRecords.find(
      r => r.studentId === student.value?.id && r.date === dateStr
    )
    result.push({
      date: dateStr,
      weekday: `星期${weekdayMap[d.getDay()]}`,
      time: record?.time || null,
      isLate: record ? record.time > '23:00' : false,
    })
  }
  return result
})

function handleCheckin() {
  checking.value = true
  // 模拟网络延迟
  setTimeout(() => {
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    const dateStr = getTodayStr()

    // 添加签到记录
    store.addCheckinRecord({
      studentId: student.value.id,
      studentName: student.value.name,
      date: dateStr,
      time,
    })

    // 更新学生签到状态
    const students = getStudents()
    const updated = students.map(s =>
      s.id === student.value.id
        ? { ...s, checkedIn: true, checkinTime: time }
        : s
    )
    saveStudents(updated)
    store.students = updated
    store.checkinRecords = getCheckinRecords()

    checking.value = false
    const isLate = time > '23:00'
    ElMessage({
      type: isLate ? 'warning' : 'success',
      message: isLate
        ? `签到成功，但已超过23:00记为晚归（${time}）`
        : `签到成功！时间：${time}`,
      duration: 3000,
    })
  }, 600)
}
</script>

<style scoped>
.checkin-main-card {
  min-height: 260px;
}
.checkin-hero {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 20px 0;
}
.checkin-date-block {
  text-align: center;
}
.checkin-weekday {
  font-size: 22px;
  color: #409eff;
  font-weight: bold;
}
.checkin-date {
  font-size: 36px;
  font-weight: bold;
  color: #303133;
  letter-spacing: 2px;
  margin: 8px 0;
}
.checkin-tip {
  font-size: 13px;
  color: #909399;
}
.checkin-action-block {
  text-align: center;
  min-width: 200px;
}
.checkin-reminder {
  font-size: 20px;
  font-weight: bold;
  color: #f56c6c;
  margin-bottom: 12px;
  letter-spacing: 2px;
}
.checkin-clock {
  margin-bottom: 20px;
}
.clock-time {
  font-size: 48px;
  font-weight: bold;
  color: #303133;
  letter-spacing: 3px;
  font-variant-numeric: tabular-nums;
}
.checkin-btn {
  padding: 18px 50px;
  font-size: 20px;
  border-radius: 30px;
}
.checkin-btn span {
  margin-left: 6px;
  letter-spacing: 4px;
}
.checkin-warning {
  margin-top: 14px;
  font-size: 12px;
  color: #e6a23c;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.checked-in-success {
  padding: 20px 0;
}
.checked-in-label {
  font-size: 20px;
  font-weight: bold;
  color: #67c23a;
  margin-top: 10px;
}
.checked-in-time {
  font-size: 14px;
  color: #606266;
  margin-top: 8px;
}
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  text-align: center;
}
.stat-item {
  padding: 10px 0;
}
.stat-value {
  font-size: 28px;
  font-weight: bold;
}
.stat-label {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
}
</style>
