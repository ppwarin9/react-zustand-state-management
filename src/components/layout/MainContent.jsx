// ไฟล์นี้: wrapper พื้นที่เนื้อหาหลัก
//
// รับ props: children → มาจาก App.jsx (Dashboard หรือ Users page)
// ไม่ต่อกับ store ใด — เป็นแค่ layout container

export default function MainContent({ children }) {
  return (
    <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto p-6">
        {children}
      </div>
    </main>
  )
}
