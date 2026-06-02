import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

// ไฟล์นี้: TanStack Query hooks สำหรับดึงข้อมูล user จาก API
//
// useUsers()  → ถูกเรียกจาก UserList.jsx  → คืน users[] ทั้งหมด
// useUser(id) → ถูกเรียกจาก UserDetail.jsx → คืน user คนเดียว (enabled เมื่อมี id เท่านั้น)
//
// id ที่ส่งเข้า useUser มาจาก useUIStore.selectedUserId
// (UserCard.jsx เซ็ต → UserDetail.jsx อ่าน → hook นี้ fetch)

const fetchUsers = async () => {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/users')
  return data
}

const fetchUser = async (id) => {
  const { data } = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
  return data
}

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  })
}

export function useUser(id) {
  return useQuery({
    queryKey: ['users', id],
    queryFn: () => fetchUser(id),
    enabled: !!id, // ไม่ fetch จนกว่าจะมี id (ป้องกัน request ที่ไม่จำเป็น)
  })
}
