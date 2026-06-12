<template>
  <el-container style="height: 100vh">
    <el-aside width="220px" style="background: #304156">
      <div class="logo">宿舍管理系统</div>
      <el-menu
        :default-active="route.path"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
        router
      >
        <!-- Admin / 宿管员菜单 -->
        <template v-if="user?.role !== 'student'">
          <el-menu-item index="/dashboard">
            <el-icon><DataAnalysis /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item v-if="user?.role === 'admin'" index="/buildings">
            <el-icon><OfficeBuilding /></el-icon>
            <span>宿舍楼宇</span>
          </el-menu-item>
          <el-menu-item v-if="user?.role === 'admin'" index="/rooms">
            <el-icon><HomeFilled /></el-icon>
            <span>房间管理</span>
          </el-menu-item>
          <el-menu-item index="/students">
            <el-icon><UserFilled /></el-icon>
            <span>学生管理</span>
          </el-menu-item>
          <el-menu-item v-if="user?.role === 'admin'" index="/maintenance-mgmt">
            <el-icon><Tools /></el-icon>
            <span>报修管理</span>
          </el-menu-item>
        </template>

        <!-- 学生菜单 -->
        <template v-if="user?.role === 'student'">
          <el-menu-item index="/my-dormitory">
            <el-icon><HomeFilled /></el-icon>
            <span>我的宿舍</span>
          </el-menu-item>
          <el-menu-item index="/maintenance">
            <el-icon><Tools /></el-icon>
            <span>报修申请</span>
          </el-menu-item>
          <el-menu-item index="/applications">
            <el-icon><Document /></el-icon>
            <span>宿务申请</span>
          </el-menu-item>
          <el-menu-item index="/announcements">
            <el-icon><Bell /></el-icon>
            <span>校园公告</span>
          </el-menu-item>
          <el-menu-item index="/checkin">
            <el-icon><Check /></el-icon>
            <span>晚间签到</span>
          </el-menu-item>
        </template>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header style="background: #fff; border-bottom: 1px solid #e6e6e6; display: flex; align-items: center; justify-content: space-between; padding: 0 20px;">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: user?.role === 'student' ? '/my-dormitory' : '/dashboard' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item v-if="route.meta.title">{{ route.meta.title }}</el-breadcrumb-item>
        </el-breadcrumb>
        <div>
          <el-tag :type="roleTagType" size="small" style="margin-right: 12px">
            {{ roleLabel }}：{{ user?.name }}
          </el-tag>
          <el-button type="danger" size="small" @click="handleLogout">退出登录</el-button>
        </div>
      </el-header>
      <el-main style="background: #f0f2f5; padding: 20px;">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCurrentUser, logout } from '../utils/auth.js'

const route = useRoute()
const router = useRouter()
const user = getCurrentUser()

const roleMap = { admin: '管理员', user: '宿管员', student: '学生' }
const roleTagMap = { admin: 'danger', user: 'success', student: 'primary' }

const roleLabel = computed(() => roleMap[user?.role] || '')
const roleTagType = computed(() => roleTagMap[user?.role] || '')

function handleLogout() {
  logout()
  router.push('/login')
}
</script>

<style scoped>
.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  letter-spacing: 2px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
</style>
