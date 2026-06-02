import { useAuthStore } from '../stores/useAuthStore';

// ไฟล์นี้: หน้า Dashboard — render โดย App.jsx เมื่อ page === 'dashboard'
//
// รับ: ไม่มี props
// อ่าน user จาก useAuthStore → แสดง "Welcome, {name}"
// ถ้า user เป็น null แสดงแค่ "Welcome"

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {user ? `Welcome, ${user.name}` : 'Welcome'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Users"     value="10" color="blue" />
        <StatCard label="Active Sessions" value="3"  color="green" />
        <StatCard label="Pending"         value="2"  color="yellow" />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-3">
          State Architecture Recap
        </h2>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <p>🔵 <strong>TanStack Query</strong> — server data (users list, user detail)</p>
          <p>🟣 <strong>Zustand</strong> — UI state (sidebar, theme, modal, selected user)</p>
          <p>🟡 <strong>useState</strong> — local component state (form inputs, hover)</p>
        </div>
      </div>
    </div>
  );
}

// รับ props: label, value, color — ไม่ต่อกับ store ใด
function StatCard({ label, value, color }) {
  const colors = {
    blue:   'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
    green:  'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
    yellow: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400',
  };
  return (
    <div className={`rounded-xl p-4 ${colors[color]}`}>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm mt-1 opacity-80">{label}</p>
    </div>
  );
}
