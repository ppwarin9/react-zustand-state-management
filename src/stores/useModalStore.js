import { create } from 'zustand'

// ไฟล์นี้: ควบคุม modal กลาง — ทั้งแอปใช้ store นี้ร่วมกัน
//
// รับคำสั่งจาก:
//   - UserCard.jsx  → เรียก openModal('userDetail', user) เมื่อคลิก card
//
// ส่งข้อมูลออกไปยัง:
//   - Modal.jsx     → อ่าน isOpen, modalType, payload, closeModal()

export const useModalStore = create((set) => ({
  isOpen: false,
  modalType: null,   // 'userDetail' | 'confirmDelete' | null
  payload: null,     // ข้อมูลที่ modal ต้องการแสดง เช่น user object

  // รับ type และ payload จากที่ใดก็ได้ในแอป → เปิด modal พร้อมข้อมูล
  openModal: (type, payload) => {
    set({ isOpen: true, modalType: type, payload: payload });
  },

  // ถูกเรียกจาก Modal.jsx เมื่อกด ✕ หรือคลิก backdrop → ปิดและล้างข้อมูล
  closeModal: () => {
    set({ isOpen: false, modalType: null, payload: null });
  },
}))
