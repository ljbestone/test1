<template>
  <div class="login-page-bg">
    <!-- 模糊背景层 -->
    <div
      class="login-bg-layer"
      :style="{
        backgroundImage: `url(${loginBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }"
    ></div>

    <!-- 标题（位于背景上、卡片外） -->
    <div class="hero-title">
      <div class="login-title">宿舍管理系统</div>
      <div class="title-divider"></div>
    </div>

    <div class="login-card">
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="0"
        size="large"
        class="login-form"
        @keyup.enter="handleLogin"
      >
        <el-form-item prop="username">
          <el-input
            v-model="form.username"
            placeholder="请输入账号"
            :prefix-icon="User"
            class="login-input"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            :prefix-icon="Lock"
            show-password
            class="login-input"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            class="login-btn"
            :loading="loading"
            @click="handleLogin"
          >
            <span class="btn-text">登 录</span>
          </el-button>
        </el-form-item>
      </el-form>

      <!-- 底部账号提示 -->
      <div class="login-tips">
        <div class="tips-title">测试账号</div>
        <div class="tips-row">
          <span class="tip-role">管理员</span>
          <span class="tip-account">admin / 123456</span>
        </div>
        <div class="tips-row">
          <span class="tip-role">宿管员</span>
          <span class="tip-account">user / 123456</span>
        </div>
        <div class="tips-row">
          <span class="tip-role">学　生</span>
          <span class="tip-account">student / 123456</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { User, Lock } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { MOCK_USERS } from '../mock/data.js'
import { setToken, setCurrentUser } from '../utils/auth.js'
import loginBg from '../assets/login-bg.jpg'

const router = useRouter()
const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  username: '',
  password: '',
})

const rules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

function handleLogin() {
  formRef.value.validate(valid => {
    if (!valid) return
    loading.value = true
    setTimeout(() => {
      const user = MOCK_USERS.find(
        u => u.username === form.username && u.password === form.password
      )
      if (user) {
        const token = Math.random().toString(36).substring(2) + Date.now().toString(36)
        setToken(token)
        setCurrentUser({ username: user.username, role: user.role, name: user.name })
        ElMessage.success('登录成功')
        router.push(user.role === 'student' ? '/my-dormitory' : '/dashboard')
      } else {
        ElMessage.error('账号或密码错误')
      }
      loading.value = false
    }, 500)
  })
}
</script>

<style>
/* ===== 背景容器（非 scoped） ===== */
.login-page-bg {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 40px;
  position: relative;
  overflow: hidden;
  padding-bottom: 80px;
}

.login-bg-layer {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  filter: blur(3px);
  opacity: 0.35;
  z-index: -1;
}
</style>

<style scoped>
/* ===== 登录卡片 ===== */
.login-card {
  width: 420px;
  padding: 44px 44px 32px;
  background: #fff;
  border-radius: 20px;
  box-shadow:
    0 24px 80px rgba(59, 130, 246, 0.25),
    0 8px 24px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.login-card:hover {
  transform: translateY(-2px);
  box-shadow:
    0 28px 90px rgba(59, 130, 246, 0.30),
    0 10px 30px rgba(0, 0, 0, 0.12);
}

/* ===== 标题（背景层，卡片外） ===== */
.hero-title {
  text-align: center;
  position: relative;
  z-index: 1;
}
.hero-title .login-title {
  font-size: 42px;
  color: #fff;
  letter-spacing: 6px;
  font-weight: 800;
  font-family: 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
}
.hero-title .title-divider {
  width: 70px;
  height: 3px;
  background: rgba(255, 255, 255, 0.7);
  margin: 14px auto 0;
  border-radius: 2px;
}

/* ===== 表单 ===== */
.login-form {
  margin-top: 28px;
}
.login-form :deep(.el-input__wrapper) {
  border-radius: 10px;
  box-shadow: 0 0 0 1px #e4e7ed inset;
  transition: all 0.3s ease;
}
.login-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #a78bfa inset;
}
.login-form :deep(.el-input.is-focus .el-input__wrapper) {
  box-shadow: 0 0 0 1px #3b82f6 inset, 0 0 0 3px rgba(59, 130, 246, 0.1);
}
.login-form :deep(.el-input__prefix) {
  color: #a78bfa;
}
.login-form :deep(.el-input.is-focus .el-input__prefix) {
  color: #3b82f6;
}

/* ===== 登录按钮 ===== */
.login-btn {
  width: 100%;
  height: 46px;
  border-radius: 10px;
  font-size: 16px;
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  border: none;
  transition: all 0.3s ease;
  overflow: hidden;
}
.login-btn:hover {
  background: linear-gradient(135deg, #2563eb, #4f46e5);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.40);
}
.login-btn:active {
  transform: translateY(0);
}
.btn-text {
  font-weight: 700;
  letter-spacing: 6px;
  color: #fff;
}

/* ===== 底部提示 ===== */
.login-tips {
  margin-top: 24px;
  text-align: center;
}
.tips-title {
  font-size: 12px;
  color: #c0c4cc;
  letter-spacing: 2px;
  margin-bottom: 12px;
  text-transform: uppercase;
}
.tips-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
  font-size: 13px;
}
.tip-role {
  color: #a78bfa;
  font-weight: 500;
  min-width: 48px;
  text-align: right;
}
.tip-account {
  color: #b0b3bb;
  font-family: 'Consolas', 'Courier New', monospace;
  letter-spacing: 0.5px;
}
</style>
