<template>
  <div>
    <el-row :gutter="20">
      <!-- 个人信息卡片 -->
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div style="display: flex; align-items: center; gap: 10px;">
              <el-avatar :size="36" style="background: #409eff;">{{ student?.name?.[0] }}</el-avatar>
              <b>个人信息</b>
            </div>
          </template>
          <el-descriptions :column="1" border size="small">
            <el-descriptions-item label="姓名" label-class-name="desc-label">{{ student?.name }}</el-descriptions-item>
            <el-descriptions-item label="学号">{{ student?.studentId }}</el-descriptions-item>
            <el-descriptions-item label="性别">
              <el-tag :type="student?.gender === '男' ? 'primary' : 'danger'" size="small">{{ student?.gender }}</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="学院">{{ student?.college || '-' }}</el-descriptions-item>
            <el-descriptions-item label="班级">{{ student?.studentClass || '-' }}</el-descriptions-item>
            <el-descriptions-item label="联系电话">
              <el-icon><Phone /></el-icon> {{ student?.phone || '-' }}
            </el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>

      <!-- 我的宿舍卡片 -->
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div style="display: flex; align-items: center; gap: 10px;">
              <el-icon :size="20" color="#e6a23c"><HomeFilled /></el-icon>
              <b>我的宿舍</b>
            </div>
          </template>
          <el-descriptions :column="1" border size="small">
            <el-descriptions-item label="宿舍楼">{{ buildingName }}</el-descriptions-item>
            <el-descriptions-item label="所在楼层">{{ floorNumber }} 楼</el-descriptions-item>
            <el-descriptions-item label="房间号">{{ room?.roomNumber || '-' }}</el-descriptions-item>
            <el-descriptions-item label="床位号">{{ student?.bedNumber || '-' }}</el-descriptions-item>
            <el-descriptions-item label="宿舍规格">{{ room?.beds || '-' }}人间</el-descriptions-item>
            <el-descriptions-item label="当前入住">
              <el-progress
                :percentage="occupancyRate"
                :stroke-width="16"
                striped
                :status="occupancyRate >= 100 ? 'exception' : 'success'"
              >
                <span style="font-size: 12px;">{{ occupiedCount }}/{{ room?.beds }}</span>
              </el-progress>
              <div style="font-size: 12px; color: #909399; margin-top: 4px;">
                {{ roommateNames }}已入住，剩余{{ (room?.beds || 0) - occupiedCount }}空位
              </div>
            </el-descriptions-item>
            <el-descriptions-item label="入住日期">{{ student?.checkinDate || '-' }}</el-descriptions-item>
            <el-descriptions-item label="已住天数">
              <el-tag type="success" size="small">{{ daysSinceCheckin }} 天</el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>

      <!-- 室友列表卡片 -->
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div style="display: flex; align-items: center; gap: 10px;">
              <el-icon :size="20" color="#67c23a"><UserFilled /></el-icon>
              <b>室友列表（{{ roommates.length }}人）</b>
            </div>
          </template>
          <el-empty v-if="roommates.length === 0" description="暂无室友" />
          <div v-for="(r, idx) in roommates" :key="r.id" class="roommate-item">
            <el-avatar :size="32" style="background: #909399;">{{ r.name?.[0] }}</el-avatar>
            <div class="roommate-info">
              <div class="roommate-name">{{ r.name }}
                <el-tag size="small" type="info" style="margin-left: 6px;">{{ r.bedNumber || '-' }}</el-tag>
              </div>
              <div class="roommate-meta">{{ r.college || '' }} · {{ r.phone || '-' }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- Row 2: 宿舍设施 + 楼栋信息 + 快捷操作 -->
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div style="display: flex; align-items: center; gap: 10px;">
              <el-icon :size="20" color="#409eff"><Coin /></el-icon>
              <b>宿舍设施</b>
            </div>
          </template>
          <el-row :gutter="12">
            <el-col :span="8" v-for="item in facilities" :key="item.label">
              <div class="facility-item">
                <el-icon :size="24" :color="item.ok ? '#67c23a' : '#f56c6c'">
                  <CircleCheckFilled v-if="item.ok" />
                  <CircleCloseFilled v-else />
                </el-icon>
                <span>{{ item.label }}</span>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div style="display: flex; align-items: center; gap: 10px;">
              <el-icon :size="20" color="#409eff"><OfficeBuilding /></el-icon>
              <b>楼栋信息</b>
            </div>
          </template>
          <el-descriptions :column="1" border size="small">
            <el-descriptions-item label="楼栋名称">{{ buildingName }}</el-descriptions-item>
            <el-descriptions-item label="详细地址">{{ building?.address || '-' }}</el-descriptions-item>
            <el-descriptions-item label="楼层总数">{{ building?.floors || '-' }} 层</el-descriptions-item>
            <el-descriptions-item label="建成时间">{{ building?.buildYear || '-' }} 年</el-descriptions-item>
            <el-descriptions-item label="楼栋宿管">{{ building?.supervisor || '-' }}</el-descriptions-item>
            <el-descriptions-item label="联系电话">
              <el-icon style="margin-right: 4px;"><Phone /></el-icon>
              {{ building?.supervisorPhone || '-' }}
            </el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div style="display: flex; align-items: center; gap: 10px;">
              <el-icon :size="20" color="#e6a23c"><WarningFilled /></el-icon>
              <b>快捷操作</b>
            </div>
          </template>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <el-button type="warning" size="large" @click="$router.push('/maintenance')" style="width: 100%;">
              <el-icon><Tools /></el-icon> 我要报修
            </el-button>
            <el-button type="primary" size="large" @click="$router.push('/applications')" style="width: 100%;">
              <el-icon><Document /></el-icon> 提交申请
            </el-button>
            <el-divider style="margin: 4px 0;" />
            <div style="font-size: 12px; color: #909399; line-height: 1.6;">
              <p><el-icon><InfoFilled /></el-icon> 报修热线：<b>010-8888-6666</b></p>
              <p><el-icon><InfoFilled /></el-icon> 宿管值班：<b>24小时</b></p>
              <p><el-icon><InfoFilled /></el-icon> 门禁时间：<b>23:00 - 06:00</b></p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- Row 3: 住宿费缴纳 + 卫生检查记录 -->
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <el-icon :size="20" color="#67c23a"><Money /></el-icon>
                <b>住宿费缴纳记录</b>
              </div>
              <el-tag :type="unpaidCount > 0 ? 'danger' : 'success'" size="small">
                {{ unpaidCount > 0 ? `${unpaidCount} 笔待缴` : '已全部缴清' }}
              </el-tag>
            </div>
          </template>
          <el-table :data="feeRecords" border stripe size="small" style="width: 100%" max-height="280">
            <el-table-column prop="period" label="缴费周期" width="140" />
            <el-table-column prop="amount" label="金额" width="100">
              <template #default="{ row }">¥{{ row.amount.toFixed(2) }}</template>
            </el-table-column>
            <el-table-column label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.status === '已缴费' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="paidAt" label="缴费时间" min-width="140">
              <template #default="{ row }">{{ row.paidAt || '-' }}</template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <el-icon :size="20" color="#e6a23c"><TrophyBase /></el-icon>
                <b>卫生检查记录</b>
              </div>
              <el-tag :type="avgHygieneScore >= 90 ? 'success' : 'warning'" size="small">
                均分 {{ avgHygieneScore }} · 排名 {{ hygieneRank }}
              </el-tag>
            </div>
          </template>
          <el-table :data="hygieneRecords" border stripe size="small" style="width: 100%" max-height="280">
            <el-table-column prop="week" label="检查周次" width="110" />
            <el-table-column label="得分" width="90">
              <template #default="{ row }">
                <span :style="{ color: row.score >= 90 ? '#67c23a' : row.score >= 80 ? '#e6a23c' : '#f56c6c', fontWeight: 'bold' }">{{ row.score }} 分</span>
              </template>
            </el-table-column>
            <el-table-column label="等级" width="80">
              <template #default="{ row }">
                <el-tag :type="row.score >= 90 ? 'success' : row.score >= 80 ? 'warning' : 'danger'" size="small">{{ row.grade }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="rank" label="楼层排名" width="90" />
            <el-table-column prop="inspector" label="检查人" min-width="100" />
            <el-table-column prop="remark" label="备注" min-width="120" show-overflow-tooltip />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getCurrentUser } from '../../utils/auth.js'
import { store } from '../../store/index.js'

const user = getCurrentUser()

const student = computed(() =>
  store.students.find(s => s.studentId === user?.refStudentId)
)

const room = computed(() =>
  store.rooms.find(r => r.id === student.value?.roomId)
)

const building = computed(() =>
  store.buildings.find(x => x.id === student.value?.buildingId)
)

const buildingName = computed(() => {
  const b = building.value
  return b ? b.name : '-'
})

const floorNumber = computed(() => {
  const rn = room.value?.roomNumber || ''
  return rn ? rn[0] : '-'
})

const occupiedCount = computed(() =>
  store.students.filter(s => s.roomId === student.value?.roomId).length
)

const occupancyRate = computed(() =>
  room.value ? Math.round((occupiedCount.value / room.value.beds) * 100) : 0
)

const daysSinceCheckin = computed(() => {
  if (!student.value?.checkinDate) return 0
  const start = new Date(student.value.checkinDate)
  const now = new Date()
  return Math.floor((now - start) / (1000 * 60 * 60 * 24))
})

const roommates = computed(() =>
  store.students.filter(
    s => s.roomId === student.value?.roomId && s.id !== student.value?.id
  )
)

const roommateNames = computed(() => {
  const all = store.students.filter(s => s.roomId === student.value?.roomId)
  return all.map(s => s.name).join('+')
})

const facilities = computed(() => [
  { label: '空调', ok: true },
  { label: '热水器', ok: true },
  { label: '独立卫浴', ok: true },
  { label: '阳台', ok: true },
  { label: '书桌', ok: true },
  { label: '衣柜', ok: true },
  { label: '宽带网络', ok: true },
  { label: '洗衣机', ok: false },
  { label: '电梯', ok: buildingName.value === 'C栋' },
])

// 住宿费缴纳记录（纯前端 mock）
const feeRecords = computed(() => {
  const now = new Date()
  const records = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const period = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const paid = i > 0 // 最近一期未缴
    const paidDay = paid ? String(Math.floor(Math.random() * 28) + 1).padStart(2, '0') : null
    records.push({
      period,
      amount: 800,
      status: paid ? '已缴费' : '待缴费',
      paidAt: paid ? `${period}-${paidDay}` : null,
    })
  }
  return records
})

const unpaidCount = computed(() =>
  feeRecords.value.filter(f => f.status === '待缴费').length
)

// 卫生检查记录（纯前端 mock）
const hygieneRecords = computed(() => {
  const weeks = ['第22周', '第21周', '第20周', '第19周', '第18周', '第17周', '第16周', '第15周']
  const grades = [
    { score: 95, grade: '优秀', rank: '1/24', remark: '宿舍整洁，物品摆放有序' },
    { score: 88, grade: '良好', rank: '5/24', remark: '地面干净，床铺整理基本合格' },
    { score: 92, grade: '优秀', rank: '2/24', remark: '卫生状况优秀，继续保持' },
    { score: 85, grade: '良好', rank: '6/24', remark: '阳台杂物较多，请注意清理' },
    { score: 78, grade: '合格', rank: '10/24', remark: '书桌物品凌乱，需整理' },
    { score: 90, grade: '优秀', rank: '3/24', remark: '整体卫生良好，门窗洁净' },
    { score: 94, grade: '优秀', rank: '1/24', remark: '被评为本周文明宿舍' },
    { score: 87, grade: '良好', rank: '4/24', remark: '床铺整理规范，地面整洁' },
  ]
  return weeks.map((w, i) => ({
    week: w,
    ...grades[i],
    inspector: i % 2 === 0 ? '宿管会·李同学' : '宿管中心·王老师',
  }))
})

const avgHygieneScore = computed(() => {
  const scores = hygieneRecords.value.map(h => h.score)
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
})

const hygieneRank = computed(() => {
  return hygieneRecords.value[0]?.rank || '-'
})
</script>

<style scoped>
.desc-label {
  font-weight: bold;
}
.roommate-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}
.roommate-item:last-child {
  border-bottom: none;
}
.roommate-info {
  flex: 1;
}
.roommate-name {
  font-size: 14px;
  font-weight: bold;
  color: #303133;
}
.roommate-meta {
  font-size: 12px;
  color: #909399;
  margin-top: 2px;
}
.facility-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 16px 0;
  font-size: 13px;
  color: #303133;
}
</style>
