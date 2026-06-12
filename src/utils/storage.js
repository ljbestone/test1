import {
  INIT_BUILDINGS, INIT_ROOMS, INIT_STUDENTS,
  INIT_MAINTENANCE, INIT_APPLICATIONS, INIT_ANNOUNCEMENTS,
  INIT_CHECKIN_RECORDS,
} from '../mock/data.js'

const KEYS = {
  buildings: 'dorm_buildings',
  rooms: 'dorm_rooms',
  students: 'dorm_students',
  maintenance: 'dorm_maintenance',
  applications: 'dorm_applications',
  announcements: 'dorm_announcements',
  checkinRecords: 'dorm_checkin_records',
}

function load(key, fallback) {
  const raw = localStorage.getItem(key)
  if (raw) {
    try { return JSON.parse(raw) } catch { }
  }
  return fallback
}

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

const DATA_VERSION = '4'
const VERSION_KEY = 'dorm_version'

function initStore() {
  const storedVersion = localStorage.getItem(VERSION_KEY)
  if (storedVersion !== DATA_VERSION) {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k))
    localStorage.setItem(VERSION_KEY, DATA_VERSION)
  }
  if (!localStorage.getItem(KEYS.buildings)) save(KEYS.buildings, INIT_BUILDINGS)
  if (!localStorage.getItem(KEYS.rooms)) save(KEYS.rooms, INIT_ROOMS)
  if (!localStorage.getItem(KEYS.students)) save(KEYS.students, INIT_STUDENTS)
  if (!localStorage.getItem(KEYS.maintenance)) save(KEYS.maintenance, INIT_MAINTENANCE)
  if (!localStorage.getItem(KEYS.applications)) save(KEYS.applications, INIT_APPLICATIONS)
  if (!localStorage.getItem(KEYS.announcements)) save(KEYS.announcements, INIT_ANNOUNCEMENTS)
  if (!localStorage.getItem(KEYS.checkinRecords)) save(KEYS.checkinRecords, INIT_CHECKIN_RECORDS)
}

initStore()

export function getBuildings() { return load(KEYS.buildings, INIT_BUILDINGS) }
export function saveBuildings(list) { save(KEYS.buildings, list) }

export function getRooms() { return load(KEYS.rooms, INIT_ROOMS) }
export function saveRooms(list) { save(KEYS.rooms, list) }

export function getStudents() { return load(KEYS.students, INIT_STUDENTS) }
export function saveStudents(list) { save(KEYS.students, list) }

export function getMaintenance() { return load(KEYS.maintenance, INIT_MAINTENANCE) }
export function saveMaintenance(list) { save(KEYS.maintenance, list) }

export function getApplications() { return load(KEYS.applications, INIT_APPLICATIONS) }
export function saveApplications(list) { save(KEYS.applications, list) }

export function getAnnouncements() { return load(KEYS.announcements, INIT_ANNOUNCEMENTS) }
export function saveAnnouncements(list) { save(KEYS.announcements, list) }

export function getCheckinRecords() { return load(KEYS.checkinRecords, INIT_CHECKIN_RECORDS) }
export function saveCheckinRecords(list) { save(KEYS.checkinRecords, list) }

export function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function getNowTime() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export function getBuildingName(id) {
  const b = getBuildings().find(x => x.id === id)
  return b ? b.name : ''
}

export function getRoomNumber(id) {
  const r = getRooms().find(x => x.id === id)
  return r ? `${getBuildingName(r.buildingId)}-${r.roomNumber}` : ''
}
