import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { useAuthStore } from './stores/useAuthStore';
import { useThemeStore } from './stores/useThemeStore';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import MainContent from './components/layout/MainContent';
import LoginForm from './components/auth/LoginForm';
import Modal from './components/ui/Modal';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';

// ไฟล์นี้: root ของแอป — ครอบ QueryClientProvider และจัดวาง layout หลัก
//
// App       → แค่ครอบ QueryClientProvider ให้ทุก component ใต้ต้นไม้ใช้ TanStack Query ได้
// AppShell  → ตัดสินใจว่าจะแสดง LoginForm หรือ layout จริง
//   อ่าน isLoggedIn จาก useAuthStore
//   อ่าน theme จาก useThemeStore → ใส่ class "dark" ที่ wrapper
//   page state เป็น local state (useState) เพราะแค่ AppShell ที่ใช้

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppShell />
    </QueryClientProvider>
  );
}

function AppShell() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const theme = useThemeStore((state) => state.theme);
  const [page, setPage] = useState('dashboard');

  if (!isLoggedIn) {
    return <LoginForm />;
  }

  return (
    // theme === 'dark' → class "dark" → Tailwind dark: variants ทำงาน
    <div
      className={`flex h-screen overflow-hidden ${theme === 'dark' ? 'dark' : ''}`}
      data-theme={theme}
    >
      {/* Sidebar อ่าน sidebarOpen จาก useUIStore เอง */}
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header อ่าน toggleSidebar, logout จาก store เอง */}
        <Header />
        <MainContent>
          <div className="flex gap-3 mb-6">
            <NavButton
              label="Dashboard"
              active={page === 'dashboard'}
              onClick={() => setPage('dashboard')}
            />
            <NavButton
              label="Users"
              active={page === 'users'}
              onClick={() => setPage('users')}
            />
          </div>

          {page === 'dashboard' && <Dashboard />}
          {page === 'users' && <Users />}
        </MainContent>
      </div>

      {/* Modal วางนอก layout — อ่านสถานะจาก useModalStore เอง */}
      <Modal />
    </div>
  );
}

// รับ props: label, active, onClick — ไม่ต่อกับ store ใด
function NavButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
        active
          ? 'bg-blue-600 text-white'
          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
    >
      {label}
    </button>
  );
}
