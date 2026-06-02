import { useUIStore } from '../../stores/useUIStore';
import { useAuthStore } from '../../stores/useAuthStore';

// ไฟล์นี้: แถบเมนูซ้าย
//
// รับ: ไม่มี props — ดึงทุกอย่างจาก store โดยตรง
// อ่าน sidebarOpen จาก useUIStore → ถ้า false ไม่ render เลย
// อ่าน isLoggedIn จาก useAuthStore → ตัดสินว่าจะแสดง LoggedInUser หรือ "Not logged in"
//
// AdminLink  → อ่าน user.role จาก useAuthStore → แสดงเฉพาะเมื่อ role === 'admin'
// LoggedInUser → อ่าน user.name, user.email จาก useAuthStore

export default function Sidebar() {
  const sidebarOpen = useUIStore((state) => state.sidebarOpen);
  const isLoggedIn  = useAuthStore((state) => state.isLoggedIn);

  if (!sidebarOpen) return null;

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-bold text-blue-400">DevNest</h1>
        <p className="text-xs text-gray-400 mt-1">Phase 4 — Zustand</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <SidebarLink label="Dashboard" />
        <SidebarLink label="Users" />
        <AdminLink />
      </nav>

      <div className="p-4 border-t border-gray-700">
        {isLoggedIn ? (
          <LoggedInUser />
        ) : (
          <p className="text-sm text-gray-400">Not logged in</p>
        )}
      </div>
    </aside>
  );
}

// รับ props: label — ไม่ต่อกับ store ใด
function SidebarLink({ label }) {
  return (
    <button className="w-full text-left px-3 py-2 rounded text-gray-300 hover:bg-gray-700 hover:text-white transition-colors text-sm">
      {label}
    </button>
  );
}

// อ่าน user.role จาก useAuthStore → ซ่อนตัวเองถ้าไม่ใช่ admin
function AdminLink() {
  const user = useAuthStore((state) => state.user);
  if (user?.role !== 'admin') return null;
  return <SidebarLink label="Admin" />;
}

// อ่าน user.name และ user.email จาก useAuthStore → แสดงข้อมูลผู้ใช้ปัจจุบัน
function LoggedInUser() {
  const user = useAuthStore((state) => state.user);
  return (
    <div className="text-sm">
      <p className="text-white font-medium">{user?.name}</p>
      <p className="text-gray-400 text-xs">{user?.email}</p>
    </div>
  );
}
