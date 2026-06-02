import { useState } from 'react';
import { useAuthStore } from '../../stores/useAuthStore';

// ไฟล์นี้: หน้า login — แสดงเมื่อ isLoggedIn === false (App.jsx ตัดสิน)
//
// รับ: ไม่มี props (render โดย App.jsx โดยตรง)
// ส่ง: เรียก login(user) → useAuthStore → App.jsx รับรู้และสลับไป AppShell
//
// email, error → useState (local) เพราะไม่มี component อื่นต้องการค่านี้

const MOCK_USERS = [
  { id: 1, name: 'Alice Admin', email: 'alice@dev.com', role: 'admin' },
  { id: 2, name: 'Bob User',   email: 'bob@dev.com',   role: 'user'  },
];

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);

  // ดึง action จาก useAuthStore → เรียกตอน submit
  const login = useAuthStore((state) => state.login);

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = MOCK_USERS.find((u) => u.email === email);

    if (!found) {
      setError('User not found. Try alice@dev.com or bob@dev.com');
      return;
    }

    setError(null);
    login(found); // ส่ง user object → useAuthStore → isLoggedIn เป็น true → App.jsx re-render
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Sign In
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alice@dev.com"
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors"
          >
            Login
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-4 text-center">
          Mock users: alice@dev.com · bob@dev.com
        </p>
      </div>
    </div>
  );
}
