import { reactive } from 'vue'
import {
  getBuildings, saveBuildings,
  getRooms, saveRooms,
  getStudents, saveStudents,
  getMaintenance, saveMaintenance,
  getApplications, saveApplications,
  getAnnouncements, saveAnnouncements,
  getCheckinRecords, saveCheckinRecords,
} from '../utils/storage.js'

export const store = reactive({
  buildings: getBuildings(),
  rooms: getRooms(),
  students: getStudents(),
  maintenance: getMaintenance(),
  applications: getApplications(),
  announcements: getAnnouncements(),
  checkinRecords: getCheckinRecords(),

  refreshAll() {
    this.buildings = getBuildings()
    this.rooms = getRooms()
    this.students = getStudents()
    this.maintenance = getMaintenance()
    this.applications = getApplications()
    this.announcements = getAnnouncements()
    this.checkinRecords = getCheckinRecords()
  },

  addBuilding(b) {
    const list = [...this.buildings, { ...b, id: Date.now() }]
    saveBuildings(list)
    this.refreshAll()
  },
  updateBuilding(b) {
    const list = this.buildings.map(x => x.id === b.id ? b : x)
    saveBuildings(list)
    this.refreshAll()
  },
  removeBuilding(id) {
    if (this.rooms.some(r => r.buildingId === id)) return false
    saveBuildings(this.buildings.filter(x => x.id !== id))
    this.refreshAll()
    return true
  },

  addRoom(r) {
    const list = [...this.rooms, { ...r, id: Date.now(), occupied: 0 }]
    saveRooms(list)
    this.refreshAll()
  },
  updateRoom(r) {
    saveRooms(this.rooms.map(x => x.id === r.id ? r : x))
    this.refreshAll()
  },
  removeRoom(id) {
    if (this.students.some(s => s.roomId === id)) return false
    saveRooms(this.rooms.filter(x => x.id !== id))
    this.refreshAll()
    return true
  },

  addStudent(s) {
    saveStudents([...this.students, { ...s, id: Date.now() }])
    this.refreshAll()
  },
  updateStudent(s) {
    saveStudents(this.students.map(x => x.id === s.id ? s : x))
    this.refreshAll()
  },
  removeStudent(id) {
    saveStudents(this.students.filter(x => x.id !== id))
    this.refreshAll()
  },

  addMaintenance(m) {
    const list = [...this.maintenance, { ...m, id: Date.now() }]
    saveMaintenance(list)
    this.refreshAll()
  },
  updateMaintenance(m) {
    saveMaintenance(this.maintenance.map(x => x.id === m.id ? m : x))
    this.refreshAll()
  },

  addApplication(a) {
    const list = [...this.applications, { ...a, id: Date.now() }]
    saveApplications(list)
    this.refreshAll()
  },
  updateApplication(a) {
    saveApplications(this.applications.map(x => x.id === a.id ? a : x))
    this.refreshAll()
  },

  // 签到相关
  addCheckinRecord(record) {
    const list = [...this.checkinRecords, { ...record, id: Date.now() }]
    saveCheckinRecords(list)
    this.refreshAll()
  },
  studentCheckedIn(studentId) {
    const todayStr = getTodayStr()
    return this.checkinRecords.some(
      r => r.studentId === studentId && r.date === todayStr
    )
  },
})

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
