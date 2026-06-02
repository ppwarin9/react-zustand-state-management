import UserList from '../components/users/UserList'
import UserDetail from '../components/users/UserDetail'

// ไฟล์นี้: หน้า Users — render โดย App.jsx เมื่อ page === 'users'
//
// รับ: ไม่มี props
// ส่ง: ไม่มี props ลงไปยัง UserList และ UserDetail
//   (ทั้งคู่ดึงข้อมูลจาก store / TanStack Query เอง)
//
// Data flow ในหน้านี้:
//   UserList → useUsers() → แสดงการ์ด → UserCard คลิก → useUIStore + useModalStore
//   UserDetail → useUIStore.selectedUserId → useUser(id) → แสดงรายละเอียด

export default function Users() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        Users
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
            All Users
          </h2>
          <UserList />
        </div>

        <div>
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
            Selected User
          </h2>
          <UserDetail />
        </div>
      </div>
    </div>
  )
}
