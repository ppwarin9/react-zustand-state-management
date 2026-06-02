import { create } from 'zustand';

// ไฟล์นี้: เก็บ theme (light/dark) ระดับ global
//
// ส่งข้อมูลออกไปยัง:
//   - App.jsx          → อ่าน theme เพื่อใส่ class "dark" ที่ wrapper div
//   - ThemeToggle.jsx  → อ่าน theme (แสดง icon), เรียก toggleTheme()

export const useThemeStore = create((set) => ({
  theme: 'light',

  // ถูกเรียกจาก ThemeToggle.jsx → สลับระหว่าง light / dark
  toggleTheme: () => {
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    }));
  },

  // ถูกเรียกได้จากทุกที่ที่ต้องการกำหนด theme โดยตรง
  setTheme: (newTheme) => {
    set({ theme: newTheme });
  },
}));
