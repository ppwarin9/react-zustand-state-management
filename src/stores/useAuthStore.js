import { create } from 'zustand';

// ไฟล์นี้: เก็บสถานะการ login ของ user ทั้งแอป
//
// ส่งข้อมูลออกไปยัง:
//   - App.jsx          → อ่าน isLoggedIn เพื่อตัดสินว่าจะแสดง LoginForm หรือ AppShell
//   - Header.jsx       → อ่าน isLoggedIn (แสดงปุ่ม Logout), เรียก logout()
//   - Sidebar.jsx      → อ่าน isLoggedIn (แสดง LoggedInUser), อ่าน user.role (แสดงลิงก์ Admin)
//   - Dashboard.jsx    → อ่าน user.name (แสดง "Welcome, ...")
//   - LoginForm.jsx    → เรียก login(userData) หลัง submit form

export const useAuthStore = create((set) => ({
  isLoggedIn: false,
  user: null, // shape: { id, name, email, role }

  // รับ userData จาก LoginForm.jsx → ตั้งค่า isLoggedIn = true และเก็บข้อมูล user
  login: (userData) => {
    set({ isLoggedIn: true, user: userData });
  },

  // ถูกเรียกจาก Header.jsx → รีเซ็ต state กลับเป็นค่าเริ่มต้น
  logout: () => {
    set({ isLoggedIn: false, user: null });
  },
}));
