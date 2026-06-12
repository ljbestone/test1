<template>
  <div>
    <el-card v-for="item in store.announcements" :key="item.id" shadow="hover" style="margin-bottom: 16px;">
      <template #header>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <b>{{ item.title }}</b>
          <span style="font-size: 13px; color: #909399;">{{ item.publisher }} · {{ item.createdAt }}</span>
        </div>
      </template>
      <div style="white-space: pre-wrap; line-height: 1.8; color: #303133;">{{ item.content }}</div>
    </el-card>
    <el-empty v-if="store.announcements.length === 0" description="暂无公告" />
  </div>
</template>

<script setup>
import { store } from '../../store/index.js'
</script>
