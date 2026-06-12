export const MOCK_USERS = [
  { username: 'admin', password: '123456', role: 'admin', name: '管理员' },
  { username: 'user', password: '123456', role: 'user', name: '宿管员' },
  { username: 'student', password: '123456', role: 'student', name: '张三', refStudentId: '2024001' },
]

export const INIT_BUILDINGS = [
  { id: 1, name: 'A栋', floors: 6, address: '北校区学府路1号', supervisor: '王老师', supervisorPhone: '13800002001', buildYear: 2018, totalRooms: 144 },
  { id: 2, name: 'B栋', floors: 5, address: '北校区学府路2号', supervisor: '李老师', supervisorPhone: '13800002002', buildYear: 2019, totalRooms: 120 },
  { id: 3, name: 'C栋', floors: 6, address: '南校区明德路8号', supervisor: '赵老师', supervisorPhone: '13800002003', buildYear: 2020, totalRooms: 144 },
]

export const INIT_ROOMS = (() => {
  const rooms = []
  let id = 1
  for (const b of INIT_BUILDINGS) {
    for (let f = 1; f <= b.floors; f++) {
      for (let r = 1; r <= 4; r++) {
        rooms.push({
          id: id++,
          buildingId: b.id,
          roomNumber: `${f}0${r}`,
          beds: 4,
          occupied: 0,
        })
      }
    }
  }
  return rooms
})()

export const INIT_STUDENTS = [
  { id: 1, name: '张三', studentId: '2024001', gender: '男', phone: '13800001001', buildingId: 1, roomId: 1, college: '计算机工程学院', studentClass: '计科2401班', bedNumber: '1号床位', checkinDate: '2024-09-01', checkedIn: false, checkinTime: null },
  { id: 2, name: '李四', studentId: '2024002', gender: '男', phone: '13800001002', buildingId: 1, roomId: 1, college: '计算机工程学院', studentClass: '计科2401班', bedNumber: '3号床位', checkinDate: '2024-09-01', checkedIn: true, checkinTime: '21:35' },
  { id: 6, name: '陈小明', studentId: '2024006', gender: '男', phone: '13800001006', buildingId: 1, roomId: 1, college: '计算机工程学院', studentClass: '计科2401班', bedNumber: '2号床位', checkinDate: '2024-09-02', checkedIn: true, checkinTime: '22:10' },
  { id: 7, name: '刘洋', studentId: '2024007', gender: '男', phone: '13800001007', buildingId: 1, roomId: 1, college: '软件工程学院', studentClass: '软件2401班', bedNumber: '4号床位', checkinDate: '2024-09-01', checkedIn: true, checkinTime: '21:48' },
  { id: 3, name: '王五', studentId: '2024003', gender: '男', phone: '13800001003', buildingId: 1, roomId: 2, college: '软件工程学院', studentClass: '软件2402班', bedNumber: '1号床位', checkinDate: '2024-09-01', checkedIn: true, checkinTime: '22:05' },
  { id: 8, name: '周杰', studentId: '2024008', gender: '男', phone: '13800001008', buildingId: 1, roomId: 2, college: '软件工程学院', studentClass: '软件2402班', bedNumber: '2号床位', checkinDate: '2024-09-02', checkedIn: false, checkinTime: null },
  { id: 9, name: '吴鹏', studentId: '2024009', gender: '男', phone: '13800001009', buildingId: 1, roomId: 2, college: '计算机工程学院', studentClass: '计科2403班', bedNumber: '3号床位', checkinDate: '2024-09-01', checkedIn: false, checkinTime: null },
  { id: 4, name: '赵六', studentId: '2024004', gender: '女', phone: '13800001004', buildingId: 2, roomId: 9, college: '外国语学院', studentClass: '英语2403班', bedNumber: '2号床位', checkinDate: '2024-09-01', checkedIn: true, checkinTime: '21:30' },
  { id: 5, name: '孙七', studentId: '2024005', gender: '女', phone: '13800001005', buildingId: 2, roomId: 9, college: '外国语学院', studentClass: '英语2403班', bedNumber: '4号床位', checkinDate: '2024-09-01', checkedIn: false, checkinTime: null },
  { id: 10, name: '黄丽', studentId: '2024010', gender: '女', phone: '13800001010', buildingId: 2, roomId: 9, college: '外国语学院', studentClass: '英语2403班', bedNumber: '1号床位', checkinDate: '2024-09-01', checkedIn: true, checkinTime: '21:55' },
  { id: 11, name: '林芳', studentId: '2024011', gender: '女', phone: '13800001011', buildingId: 2, roomId: 9, college: '外国语学院', studentClass: '英语2404班', bedNumber: '3号床位', checkinDate: '2024-09-02', checkedIn: false, checkinTime: null },
  { id: 12, name: '郑伟', studentId: '2024012', gender: '男', phone: '13800001012', buildingId: 3, roomId: 60, college: '电气工程学院', studentClass: '电气2401班', bedNumber: '1号床位', checkinDate: '2024-09-01', checkedIn: true, checkinTime: '21:20' },
  { id: 13, name: '马超', studentId: '2024013', gender: '男', phone: '13800001013', buildingId: 3, roomId: 60, college: '电气工程学院', studentClass: '电气2401班', bedNumber: '2号床位', checkinDate: '2024-09-02', checkedIn: true, checkinTime: '22:15' },
]

export const INIT_ANNOUNCEMENTS = [
  {
    id: 1,
    title: '关于今晚 23:00 停水的通知',
    content: '各位同学，因水管检修，今晚 23:00 至次日凌晨 5:00 全楼停水，请提前做好储水准备，不便之处敬请谅解。',
    createdAt: '2026-06-01 10:00',
    publisher: '后勤管理处',
  },
  {
    id: 2,
    title: '宿舍防火安全管理条例',
    content: '1. 严禁在宿舍使用大功率电器（电炉、热得快等）；\n2. 严禁私拉乱接电线；\n3. 严禁在宿舍内吸烟、使用明火；\n4. 离开宿舍请关闭电器电源。\n违反上述规定者将按校规严肃处理。',
    createdAt: '2026-05-28 08:30',
    publisher: '学生处',
  },
  {
    id: 3,
    title: '2026年暑假留宿申请通知',
    content: '需要暑假留宿的同学请在本月 20 日前通过系统提交留宿申请，逾期不予受理。\n留宿期间请遵守宿舍管理规定，注意安全。',
    createdAt: '2026-05-25 09:00',
    publisher: '宿舍管理中心',
  },
]

export const INIT_MAINTENANCE = []

export const INIT_APPLICATIONS = []

export const INIT_CHECKIN_RECORDS = (() => {
  const today = new Date()
  const ts = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  return INIT_STUDENTS
    .filter(s => s.checkedIn)
    .map(s => ({
      id: Date.now() + s.id,
      studentId: s.id,
      studentName: s.name,
      date: ts,
      time: s.checkinTime,
    }))
})()
