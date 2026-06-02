import { useUIStore } from '../../stores/useUIStore'
import { useUser } from '../../hooks/useUsers'

// ไฟล์นี้: แสดงรายละเอียด user ที่ถูกเลือก
//
// รับ: ไม่มี props
// อ่าน selectedUserId จาก useUIStore (UserCard.jsx เป็นคนเซ็ตค่านี้)
// ส่ง id ไปยัง useUser(id) → hooks/useUsers.js → fetch GET /users/:id
//
// Pattern หลัก: Zustand เก็บ id, TanStack Query เก็บข้อมูลจริง
// ไม่เก็บ user object ใน Zustand เพราะ TanStack cache อยู่แล้ว

export default function UserDetail() {
  // selectedUserId ถูกเซ็ตโดย UserCard.jsx → useUIStore.setSelectedUser(id)
  const selectedUserId = useUIStore((state) => state.selectedUserId)

  // useUser รับ id → fetch /users/:id (enabled เมื่อมี id เท่านั้น)
  const { data: user, isLoading } = useUser(selectedUserId)

  if (!selectedUserId) {
    return (
      <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl text-center">
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Click a user to see details
        </p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="p-6 bg-white dark:bg-gray-800 rounded-xl space-y-3">
        <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded animate-pulse w-1/2" />
        <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded animate-pulse w-3/4" />
        <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded animate-pulse w-2/3" />
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {user?.name}
      </h3>
      <dl className="space-y-2 text-sm">
        <DetailRow label="Email"   value={user?.email} />
        <DetailRow label="Phone"   value={user?.phone} />
        <DetailRow label="Website" value={user?.website} />
        <DetailRow label="Company" value={user?.company?.name} />
        <DetailRow label="City"    value={user?.address?.city} />
      </dl>
    </div>
  )
}

// รับ props: label, value — ไม่ต่อกับ store ใด
function DetailRow({ label, value }) {
  return (
    <div className="flex gap-3">
      <dt className="text-gray-500 dark:text-gray-400 w-20 shrink-0">{label}</dt>
      <dd className="text-gray-900 dark:text-white">{value}</dd>
    </div>
  )
}
