import { useUIStore } from '../../stores/useUIStore';
import { useAuthStore } from '../../stores/useAuthStore';
import ThemeToggle from '../ui/ThemeToggle';

// ไฟล์นี้: แถบ header ด้านบน
//
// รับ: ไม่มี props — ดึงทุกอย่างจาก store โดยตรง
// ส่ง:
//   คลิกปุ่ม burger → toggleSidebar() → useUIStore → Sidebar.jsx รับรู้
//   คลิก Logout     → logout()        → useAuthStore → App.jsx สลับกลับไป LoginForm
//
// ThemeToggle → component แยก (อ่าน/เขียน useThemeStore เอง ไม่ต้องรับ props)

export default function Header() {
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const logout        = useAuthStore((state) => state.logout);
  const isLoggedIn    = useAuthStore((state) => state.isLoggedIn);

  return (
    <header className="h-14 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 shadow-sm">
      {/* คลิก → toggleSidebar() → useUIStore.sidebarOpen กลับสถานะ → Sidebar.jsx re-render */}
      <button
        onClick={toggleSidebar}
        className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        aria-label="Toggle sidebar"
      >
        <div className="space-y-1">
          <span className="block w-5 h-0.5 bg-gray-600 dark:bg-gray-300" />
          <span className="block w-5 h-0.5 bg-gray-600 dark:bg-gray-300" />
          <span className="block w-5 h-0.5 bg-gray-600 dark:bg-gray-300" />
        </div>
      </button>

      <div className="flex items-center gap-3">
        {/* ThemeToggle ติดต่อ useThemeStore โดยตรง ไม่ผ่าน props */}
        <ThemeToggle />
        {isLoggedIn && (
          // คลิก → logout() → useAuthStore → App.jsx แสดง LoginForm
          <button
            onClick={logout}
            className="text-sm text-gray-600 dark:text-gray-300 hover:text-red-500 transition-colors"
          >
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
