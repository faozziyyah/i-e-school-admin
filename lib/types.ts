export interface Class {
  id: string
  name: string
  teacher: string
  numberOfStudents: number
  description?: string
  _count?: {
    students: number
  }
}

export interface Student {
  id: string
  name: string
  className: string
  email?: string
  status: "Active" | "Inactive"
  class: Class
}

export interface AttendanceRecord {
  id: string
  studentId: string
  studentName: string
  className: string
  date: string
  status: "Present" | "Absent"
}

export interface AttendanceEntry {
  studentId: string
  studentName: string
  status: "Present" | "Absent"
}
