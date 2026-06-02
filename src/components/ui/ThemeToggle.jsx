import { useThemeStore } from '../../stores/useThemeStore';

// ไฟล์นี้: ปุ่มสลับ light/dark mode
//
// รับ: ไม่มี props — ดึงจาก useThemeStore โดยตรง
// อ่าน theme จาก useThemeStore → แสดง icon ☀️ (dark) หรือ 🌙 (light)
// คลิก → toggleTheme() → useThemeStore → App.jsx อ่าน theme ใหม่ → class "dark" เปลี่ยน

export default function ThemeToggle() {
  const theme       = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}
