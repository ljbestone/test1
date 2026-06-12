import { createRouter, createWebHashHistory } from 'vue-router'
import { isLoggedIn, getCurrentUser } from '../utils/auth.js'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      // Admin / 宿管员 routes
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue'),
        meta: { title: '首页', roles: ['admin', 'user'] },
      },
      {
        path: 'buildings',
        name: 'Buildings',
        component: () => import('../views/Buildings.vue'),
        meta: { title: '宿舍楼宇', roles: ['admin'] },
      },
      {
        path: 'rooms',
        name: 'Rooms',
        component: () => import('../views/Rooms.vue'),
        meta: { title: '房间管理', roles: ['admin'] },
      },
      {
        path: 'students',
        name: 'Students',
        component: () => import('../views/Students.vue'),
        meta: { title: '学生管理', roles: ['admin', 'user'] },
      },
      {
        path: 'maintenance-mgmt',
        name: 'MaintenanceMgmt',
        component: () => import('../views/MaintenanceMgmt.vue'),
        meta: { title: '报修管理', roles: ['admin'] },
      },

      // Student routes
      {
        path: 'my-dormitory',
        name: 'MyDormitory',
        component: () => import('../views/student/MyDormitory.vue'),
        meta: { title: '我的宿舍', roles: ['student'] },
      },
      {
        path: 'maintenance',
        name: 'StudentMaintenance',
        component: () => import('../views/student/Maintenance.vue'),
        meta: { title: '报修申请', roles: ['student'] },
      },
      {
        path: 'applications',
        name: 'Applications',
        component: () => import('../views/student/Applications.vue'),
        meta: { title: '宿务申请', roles: ['student'] },
      },
      {
        path: 'announcements',
        name: 'Announcements',
        component: () => import('../views/student/Announcements.vue'),
        meta: { title: '校园公告', roles: ['student'] },
      },
      {
        path: 'checkin',
        name: 'Checkin',
        component: () => import('../views/student/Checkin.vue'),
        meta: { title: '晚间签到', roles: ['student'] },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  if (to.name !== 'Login' && !isLoggedIn()) {
    next({ name: 'Login' })
    return
  }
  if (to.name === 'Login' && isLoggedIn()) {
    const user = getCurrentUser()
    if (user?.role === 'student') {
      next({ name: 'MyDormitory' })
    } else {
      next({ name: 'Dashboard' })
    }
    return
  }
  const user = getCurrentUser()
  if (to.meta.roles && user && !to.meta.roles.includes(user.role)) {
    if (user.role === 'student') {
      next({ name: 'MyDormitory' })
    } else {
      next({ name: 'Dashboard' })
    }
    return
  }
  next()
})

export default router
