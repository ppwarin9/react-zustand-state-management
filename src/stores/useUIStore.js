import { create } from 'zustand'

// ไฟล์นี้: เก็บ UI state ที่ component หลายตัวแชร์กัน
//
// sidebarOpen:
//   รับคำสั่งจาก: Header.jsx (ปุ่ม burger → toggleSidebar)
//   ส่งค่าออกไปยัง: Sidebar.jsx (ตัดสินใจว่าจะ render หรือ return null)
//
// selectedUserId:
//   รับคำสั่งจาก: UserCard.jsx (คลิก card → setSelectedUser)
//   ส่งค่าออกไปยัง: UserDetail.jsx (ใช้ id นี้ fetch ข้อมูล user จาก API)

export const useUIStore = create((set) => ({
  sidebarOpen: true,

  // ถูกเรียกจาก Header.jsx → กลับสถานะ sidebar เปิด/ปิด
  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }));
  },

  // ถูกเรียกได้จากทุกที่ที่ต้องการกำหนดค่า sidebar โดยตรง
  setSidebarOpen: (value) => {
    set({ sidebarOpen: value });
  },

  selectedUserId: null,

  // ถูกเรียกจาก UserCard.jsx เมื่อคลิก → UserDetail.jsx จะ fetch user ด้วย id นี้
  setSelectedUser: (id) => {
    set({ selectedUserId: id });
  },

  // ถูกเรียกเมื่อต้องการล้าง selection → UserDetail.jsx จะแสดง placeholder
  clearSelectedUser: () => {
    set({ selectedUserId: null });
  },
}))
