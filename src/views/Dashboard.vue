<template>
  <div>
    <el-row :gutter="20" style="margin-bottom: 20px;">
      <el-col :span="6" v-for="card in statCards" :key="card.label">
        <el-card shadow="hover">
          <div class="stat-card">
            <div class="stat-value">{{ card.value }}</div>
            <div class="stat-label">{{ card.label }}</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>各楼栋入住率</template>
          <v-chart :option="buildingChartOption" style="height: 320px" autoresize />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>男女生比例</template>
          <v-chart :option="genderChartOption" style="height: 320px" autoresize />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { BarChart, PieChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { store } from '../store/index.js'

use([BarChart, PieChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer])

const totalBuildings = computed(() => store.buildings.length)
const totalRooms = computed(() => store.rooms.length)
const totalStudents = computed(() => store.students.length)
const totalBeds = computed(() => store.rooms.reduce((s, r) => s + r.beds, 0))
const occupiedBeds = computed(() => store.students.length)

const statCards = computed(() => [
  { label: '宿舍楼栋', value: totalBuildings.value },
  { label: '房间总数', value: totalRooms.value },
  { label: '入住学生', value: totalStudents.value },
  { label: '空余床位', value: totalBeds.value - occupiedBeds.value },
])

const buildingChartOption = computed(() => ({
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: store.buildings.map(b => b.name),
  },
  yAxis: { type: 'value', max: 100, axisLabel: { formatter: '{value}%' } },
  series: [{
    type: 'bar',
    data: store.buildings.map(b => {
      const buildingRooms = store.rooms.filter(r => r.buildingId === b.id)
      const total = buildingRooms.reduce((s, r) => s + r.beds, 0)
      const occupied = store.students.filter(s =>
        buildingRooms.some(r => r.id === s.roomId)
      ).length
      return total ? +((occupied / total) * 100).toFixed(1) : 0
    }),
    itemStyle: {
      color: '#409eff',
      borderRadius: [4, 4, 0, 0],
    },
    label: {
      show: true,
      formatter: '{c}%',
      position: 'top',
    },
  }],
}))

const genderChartOption = computed(() => {
  const male = store.students.filter(s => s.gender === '男').length
  const female = store.students.filter(s => s.gender === '女').length
  return {
    tooltip: { trigger: 'item', formatter: '{b}: {c} 人 ({d}%)' },
    legend: { bottom: '10%' },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['50%', '45%'],
      data: [
        { name: '男生', value: male, itemStyle: { color: '#409eff' } },
        { name: '女生', value: female, itemStyle: { color: '#f56c6c' } },
      ],
      label: { show: true, formatter: '{b}\n{d}%' },
      emphasis: {
        itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0,0,0,0.5)' },
      },
    }],
  }
})
</script>

<style scoped>
.stat-card {
  text-align: center;
  padding: 8px 0;
}
.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #409eff;
}
.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 6px;
}
</style>
