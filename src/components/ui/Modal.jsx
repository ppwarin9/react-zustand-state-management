import { useModalStore } from '../../stores/useModalStore'

// ไฟล์นี้: modal กลางของแอป — วางใน App.jsx นอก layout tree
//
// รับ: ไม่มี props — ดึงทุกอย่างจาก useModalStore โดยตรง
// อ่าน isOpen     → ถ้า false return null ทันที (ไม่ render เลย)
// อ่าน modalType  → ตัดสินว่าจะ render content แบบไหน
// อ่าน payload    → ข้อมูลที่ส่งมาจาก UserCard.jsx (user object)
// เรียก closeModal() เมื่อกด ✕ หรือคลิก backdrop

export default function Modal() {
  const isOpen     = useModalStore((state) => state.isOpen)
  const modalType  = useModalStore((state) => state.modalType)
  const payload    = useModalStore((state) => state.payload)
  const closeModal = useModalStore((state) => state.closeModal)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* คลิก backdrop → closeModal() → useModalStore.isOpen = false */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={closeModal}
      />

      <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 w-full max-w-md mx-4 z-10">
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
        >
          ✕
        </button>

        {/* modalType มาจาก openModal(type, payload) ที่ UserCard.jsx เรียก */}
        {modalType === 'userDetail'     && <UserDetailContent user={payload} />}
        {modalType === 'confirmDelete'  && <ConfirmDeleteContent payload={payload} onClose={closeModal} />}
        {modalType !== 'userDetail' && modalType !== 'confirmDelete' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              {modalType}
            </h2>
            <pre className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 p-3 rounded overflow-auto">
              {JSON.stringify(payload, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

// รับ props: user (payload จาก useModalStore) — แสดงข้อมูล user ใน modal
function UserDetailContent({ user }) {
  return (
    <div>
      <div className="flex items-center gap-4 mb-5">
        <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold text-xl">
          {user?.name?.charAt(0)}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{user?.name}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">@{user?.username}</p>
        </div>
      </div>
      <dl className="space-y-2 text-sm">
        <ModalRow label="Email"   value={user?.email} />
        <ModalRow label="Phone"   value={user?.phone} />
        <ModalRow label="Website" value={user?.website} />
        <ModalRow label="Company" value={user?.company?.name} />
        <ModalRow label="City"    value={user?.address?.city} />
      </dl>
    </div>
  )
}

// รับ props: payload (ข้อมูลที่จะลบ), onClose (closeModal จาก store)
function ConfirmDeleteContent({ payload, onClose }) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Confirm Delete</h2>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
        Delete <strong>{payload?.name}</strong>? This cannot be undone.
      </p>
      <div className="flex gap-3 justify-end">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"
        >
          Cancel
        </button>
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

// รับ props: label, value — ใช้ใน UserDetailContent
function ModalRow({ label, value }) {
  return (
    <div className="flex gap-3">
      <dt className="text-gray-500 dark:text-gray-400 w-20 shrink-0">{label}</dt>
      <dd className="text-gray-900 dark:text-white">{value}</dd>
    </div>
  )
}
