import { useUsers } from '../../hooks/useUsers'
import UserCard from './UserCard'

// ไฟล์นี้: แสดงรายการ user ทั้งหมด
//
// รับ: ไม่มี props — ดึง users จาก useUsers() hook โดยตรง
// ส่ง: props user (object เดี่ยว) ลงไปยัง UserCard แต่ละตัว
//
// useUsers() → hooks/useUsers.js → fetch GET /users จาก API
// UserCard รับ user แล้วจัดการ click เอง (ต่อกับ useUIStore + useModalStore)

export default function UserList() {
  const { data: users, isLoading, isError } = useUsers()

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-100 dark:bg-gray-700 rounded-xl animate-pulse" />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-600 dark:text-red-400 text-sm">
        Failed to load users.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {users.map((user) => (
        // ส่ง user object เป็น prop → UserCard.jsx แสดงชื่อ/email และจัดการ click
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  )
}
