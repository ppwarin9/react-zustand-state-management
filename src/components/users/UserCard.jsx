import { useUIStore } from '../../stores/useUIStore'
import { useModalStore } from '../../stores/useModalStore'

// ไฟล์นี้: card แสดงข้อมูล user หนึ่งคน
//
// รับ props: user (object) → มาจาก UserList.jsx
// เมื่อคลิก → อัปเดต 2 store พร้อมกัน:
//   1. useUIStore.setSelectedUser(user.id)  → UserDetail.jsx อ่าน id นี้แล้ว fetch ข้อมูล
//   2. useModalStore.openModal('userDetail', user) → Modal.jsx เปิดและแสดง user

export default function UserCard({ user }) {
  const setSelectedUser = useUIStore((state) => state.setSelectedUser)
  const openModal       = useModalStore((state) => state.openModal)

  const handleClick = () => {
    setSelectedUser(user.id)           // → useUIStore → UserDetail.jsx รับ id
    openModal('userDetail', user)      // → useModalStore → Modal.jsx เปิด
  }

  return (
    <div
      onClick={handleClick}
      className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 cursor-pointer hover:shadow-md hover:border-blue-300 dark:hover:border-blue-500 transition-all"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300 font-semibold text-sm">
          {user.name.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-gray-900 dark:text-white text-sm">{user.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
        </div>
      </div>
    </div>
  )
}
