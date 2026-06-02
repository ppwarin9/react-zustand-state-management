# ANSWER.md — คำตอบ TODO + Interview Questions

---

## ส่วนที่ 1 — คำตอบทุก TODO ในโปรเจกต์

---

### useAuthStore.js

**TODO #1 — login action ควร store อะไรบ้าง? ควร store token ด้วยไหม?**

Store เฉพาะ user object (`{ id, name, email, role }`) และ `isLoggedIn: true`
ไม่ควร store token ใน Zustand เพราะ:
- Zustand เก็บใน memory — refresh หน้าแล้ว token หาย
- Token ควรเก็บใน `localStorage` หรือ `httpOnly cookie` เพื่อความปลอดภัย
- ถ้าต้องการ token จริง ให้ใช้ Zustand + persist middleware คู่กัน

```js
// ✅ ถูก
login: (userData) => set({ isLoggedIn: true, user: userData })

// ❌ ผิด — token ควรอยู่ใน localStorage ไม่ใช่ Zustand
login: (userData, token) => set({ isLoggedIn: true, user: userData, token })
```

**TODO #2 — logout action ควร reset อะไร?**

Reset กลับค่าเริ่มต้นทั้งหมด — `isLoggedIn: false` และ `user: null`
ถ้ามี token ใน localStorage ต้อง clear ออกที่นี่ด้วย

```js
logout: () => {
  localStorage.removeItem('token') // ถ้ามี
  set({ isLoggedIn: false, user: null })
}
```

---

### useThemeStore.js

**TODO #3 — initial theme ควร hardcode หรืออ่านจากที่ไหน?**

ขึ้นกับ requirement:
- **Hardcode `'light'`** — ง่ายที่สุด แต่ไม่จำ preference
- **อ่านจาก `localStorage`** — จำค่าหลัง refresh (ต้องทำเอง)
- **ใช้ Zustand `persist` middleware** — ดีที่สุด ทำให้ state อยู่รอดได้เองอัตโนมัติ

```js
// วิธีดีที่สุด — ใช้ persist middleware
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    }),
    { name: 'theme-storage' } // key ใน localStorage
  )
)
```

**ARCHITECTURE QUESTION — side effect ของ theme (toggle class บน `<html>`) ควรอยู่ที่ไหน?**

ควรอยู่ใน `useEffect` ใน App.jsx ไม่ใช่ใน store action เพราะ:
- Store action ควรทำแค่ `set()` — pure state update
- DOM manipulation เป็น side effect ที่ควรจัดการใน React lifecycle
- Store ไม่ควรรู้จัก DOM

```js
// ✅ ถูก — App.jsx
useEffect(() => {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}, [theme])

// ❌ ผิด — อย่าทำใน store
toggleTheme: () => {
  document.documentElement.classList.toggle('dark') // store แตะ DOM ไม่ได้
  set(...)
}
```

---

### useModalStore.js

**TODO #6 Q1 — 3 modal ต่างกัน ต้องการ 3 store หรือ 1 store พอ?**

**1 store พอ** — ใช้ `modalType` แยกประเภท, `payload` เก็บข้อมูล
ไม่ต้องสร้าง `useConfirmDeleteStore`, `useEditUserStore` แยกกัน เพราะ:
- ทั้งแอปเปิดได้ทีละ 1 modal เสมอ
- state ที่ต้องการเหมือนกัน (isOpen, ประเภท, ข้อมูล)
- แยก store = code ซ้ำโดยไม่มีประโยชน์

```js
// ✅ 1 store รองรับได้ทุก modal type
openModal('confirmDelete', { id: 3, name: 'Bob' })
openModal('editUser', userObject)
openModal('userDetail', userObject)
```

**TODO #6 Q2 — minimum state ที่ modal ต้องการคืออะไร?**

ขั้นต่ำ 3 fields:
1. `isOpen: boolean` — เปิดหรือปิด
2. `modalType: string | null` — ประเภทของ modal
3. `payload: any | null` — ข้อมูลที่ modal ต้องการ

**TODO #6 Q3 — `payload` ควรมี shape แบบไหน?**

`payload` ไม่จำเป็นต้องมี shape เดิมตลอด — ขึ้นกับ modalType:
- `modalType === 'userDetail'` → payload เป็น user object `{ id, name, email, ... }`
- `modalType === 'confirmDelete'` → payload เป็น `{ id, name }` แค่ที่ต้องการ
- `modalType === 'editUser'` → payload เป็น user object เต็มๆ

TypeScript ช่วยได้ถ้า type payload ตาม modalType:
```ts
type ModalState =
  | { modalType: 'userDetail';    payload: User }
  | { modalType: 'confirmDelete'; payload: { id: number; name: string } }
  | { modalType: null;            payload: null }
```

---

### useUIStore.js

**ARCHITECTURE Q1 — `selectedUserId` ควรอยู่ใน UIStore หรือ store แยก?**

| ใน UIStore (ทำแล้ว) | Store แยก |
|---|---|
| code น้อยกว่า | แยก concern ชัดเจนกว่า |
| เหมาะเมื่อ feature ยังเล็ก | เหมาะเมื่อ selectedUser มี logic ซับซ้อนขึ้น |
| re-render ทุก component ที่อ่าน UIStore เมื่อ selectedUserId เปลี่ยน | re-render เฉพาะ component ที่ subscribe selectedUser store |

**สรุป:** ตอนนี้รวมใน UIStore โอเค แต่ถ้าภายหลัง selectedUser มี logic เพิ่ม (เช่น history, multi-select) ควรแยก store

**ARCHITECTURE Q2 — React Router params vs Zustand สำหรับ selectedUserId?**

| React Router params | Zustand |
|---|---|
| URL เปลี่ยนตามที่เลือก (shareable link) | URL ไม่เปลี่ยน |
| กด Back แล้ว selection กลับมา | กด Back แล้ว selection หาย |
| เหมาะกับ "page-level" selection | เหมาะกับ "within-page" selection |
| `/users/3` | `selectedUserId: 3` ใน store |

**กฎง่ายๆ:** ถ้า URL ควรสะท้อน state นั้น → ใช้ Router, ถ้าไม่ → ใช้ Zustand

---

### UserDetail.jsx

**QUESTION — ทำไมไม่ store full user object ใน Zustand?**

เพราะ TanStack Query cache ข้อมูลนั้นไว้แล้ว ถ้าเก็บซ้ำใน Zustand จะเกิด:
1. **Two sources of truth** — ข้อมูลใน Zustand กับ TanStack อาจต่างกัน
2. **Stale data** — server update user → TanStack refetch อัตโนมัติ แต่ Zustand ไม่รู้
3. **Manual sync** — ต้องเขียน code ซิงค์ข้อมูลระหว่าง 2 ที่เอง

```
✅ Pattern ที่ถูก:
UserCard คลิก → setSelectedUser(id) → Zustand เก็บแค่ id
UserDetail อ่าน id → useUser(id) → TanStack fetch และ cache ข้อมูล

❌ Anti-pattern:
UserCard คลิก → setSelectedUser(user) → Zustand เก็บ object ทั้งก้อน
```

---

## ส่วนที่ 2 — Interview Questions

---

### Q1: เมื่อไหรควรใช้ Context API แทน Zustand?

**Context API เหมาะกับ:**
- State ที่เปลี่ยนแปลงน้อยมาก เช่น theme, locale, auth เบื้องต้น
- โปรเจกต์เล็กที่ไม่อยากเพิ่ม dependency
- State ที่ผูกกับ component tree เฉพาะส่วน (ไม่ใช่ global จริงๆ)

**Zustand เหมาะกับ:**
- State ที่หลาย component อ่าน/เขียนบ่อย
- ต้องการ performance ดี (Zustand re-render เฉพาะ component ที่ subscribe ค่าที่เปลี่ยน)
- State ที่มี action logic ซับซ้อน
- ต้องการ devtools / persist / middleware

**ปัญหาหลักของ Context:** ทุก component ที่ใช้ Context จะ re-render เมื่อ value ใดๆ ใน context เปลี่ยน แม้ค่าที่มันสนใจจะไม่เปลี่ยนก็ตาม

```jsx
// Context — ถ้า user เปลี่ยน ทุก consumer re-render แม้แค่ต้องการ theme
const { theme, user } = useAppContext()

// Zustand — re-render เฉพาะเมื่อ theme เปลี่ยน
const theme = useThemeStore((state) => state.theme)
```

---

### Q2: Selector คืออะไร? สำคัญกับ performance ยังไง?

**Selector** คือ function ที่ส่งเข้า hook เพื่อเลือกเฉพาะ state ที่ต้องการ

```js
// ❌ subscribe ทั้ง store — re-render ทุกครั้งที่ state ใดๆ เปลี่ยน
const store = useAuthStore()

// ✅ selector — re-render เฉพาะเมื่อ isLoggedIn เปลี่ยน
const isLoggedIn = useAuthStore((state) => state.isLoggedIn)
```

**ทำไมสำคัญ:**
- Zustand compare ค่าที่ selector return ด้วย `===`
- ถ้า selector return ค่าเดิม → component ไม่ re-render
- ถ้าไม่ใช้ selector → subscribe ทั้ง store → re-render ทุกครั้งที่ store เปลี่ยนแม้แค่ field เดียว

**ระวัง selector ที่ return object ใหม่ทุกครั้ง:**
```js
// ❌ re-render ทุกครั้ง — {} ใหม่ทุก render แม้ค่าเดิม
const { name, email } = useAuthStore((state) => ({
  name: state.user?.name,
  email: state.user?.email,
}))

// ✅ ดีกว่า — แยก selector
const name  = useAuthStore((state) => state.user?.name)
const email = useAuthStore((state) => state.user?.email)

// หรือใช้ useShallow จาก zustand/shallow สำหรับ object
import { useShallow } from 'zustand/react/shallow'
const { name, email } = useAuthStore(
  useShallow((state) => ({ name: state.user?.name, email: state.user?.email }))
)
```

---

### Q3: จะเกิดอะไรขึ้นถ้าเอา server state ใส่ Zustand?

ปัญหาที่เกิดขึ้น:
1. **ข้อมูล stale** — Zustand ไม่มี background refetch, ไม่รู้ว่าข้อมูลเก่าแค่ไหน
2. **ต้อง manage loading/error เอง** — TanStack ทำให้ฟรี แต่ถ้าใช้ Zustand ต้องเขียน `isLoading`, `error` เอง
3. **ไม่มี cache** — fetch ใหม่ทุกครั้ง หรือ cache เองก็ซับซ้อน
4. **Two sources of truth** — ถ้า component บางตัวใช้ Zustand บางตัวใช้ TanStack ข้อมูลอาจไม่ตรงกัน
5. **Race conditions** — ต้อง handle เองถ้า request มาซ้อนกัน

```
✅ ถูก:
useUsers()    → TanStack Query (fetch, cache, refetch อัตโนมัติ)
useAuthStore  → Zustand      (isLoggedIn, user ที่ login อยู่)

❌ ผิด:
users[]       → Zustand      (ควรเป็น TanStack)
isLoggedIn    → TanStack Query (ควรเป็น Zustand)
```

---

### Q4: Zustand ต่างจาก Redux ยังไง?

| หัวข้อ | Zustand | Redux |
|--------|---------|-------|
| Boilerplate | น้อยมาก — 1 ไฟล์ | มาก — actions, reducers, types |
| Setup | `create((set) => ({}))` | `configureStore`, `createSlice`, Provider |
| อ่าน state | `useStore((s) => s.value)` | `useSelector((s) => s.slice.value)` |
| เขียน state | `set({ value: newVal })` | `dispatch(action())` |
| Middleware | optional (`persist`, `devtools`) | redux-thunk / redux-saga ต้องติดตั้งเพิ่ม |
| Provider | ไม่ต้องมี | ต้องครอบ `<Provider store={store}>` |
| DevTools | optional | built-in ดีมาก |
| เหมาะกับ | โปรเจกต์ทุกขนาด | โปรเจกต์ใหญ่ที่ต้องการ strict pattern |

**Redux ดีกว่าเมื่อ:** ทีมใหญ่, ต้องการ strict unidirectional data flow, time-travel debugging

**Zustand ดีกว่าเมื่อ:** ต้องการความเร็วในการพัฒนา, โปรเจกต์ขนาดกลาง-เล็ก

---

### Q5: Prop Drilling คืออะไร และ Zustand แก้ยังไง?

**Prop Drilling** คือการส่ง props ผ่านหลาย component เพียงเพื่อให้ถึง component ปลายทาง แม้ component ระหว่างทางไม่ได้ใช้ค่านั้นเลย

```jsx
// ❌ Prop Drilling — isLoggedIn วิ่งผ่าน App → Layout → Header → UserMenu
<App isLoggedIn={isLoggedIn}>
  <Layout isLoggedIn={isLoggedIn}>
    <Header isLoggedIn={isLoggedIn}>
      <UserMenu isLoggedIn={isLoggedIn} />  // ← ตัวที่ใช้จริง
    </Header>
  </Layout>
</App>

// ✅ Zustand — UserMenu อ่าน store โดยตรง ไม่ต้องรับ props
function UserMenu() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn)
  // ...
}
```

---

### Q6: อธิบาย pattern "Zustand เก็บ ID, TanStack เก็บ data"

Pattern นี้แบ่งหน้าที่ชัดเจน:

```
UserCard คลิก
    ↓
setSelectedUser(3)          ← Zustand: เก็บแค่ id (UI state)
    ↓
UserDetail อ่าน selectedUserId = 3
    ↓
useUser(3)                  ← TanStack: fetch และ cache /users/3
    ↓
แสดงข้อมูล user
```

**ทำไมไม่เก็บ user object ทั้งก้อนใน Zustand:**
- TanStack cache อยู่แล้ว — เก็บซ้ำ = waste memory
- ถ้า server update user → TanStack refetch อัตโนมัติ, Zustand ไม่รู้
- id เป็น serializable value เล็กๆ — perfect สำหรับ Zustand

---

### Q7: ความแตกต่างระหว่าง local state (useState) กับ global state (Zustand)?

**ใช้ `useState` เมื่อ:**
- State นั้นมีแค่ component เดียวที่สนใจ
- เช่น input value, form error, dropdown open/close ของ component นั้น

**ใช้ Zustand เมื่อ:**
- State ที่ 2 component ขึ้นไปต้องการ (โดยเฉพาะ sibling)
- เช่น sidebarOpen (Header toggle, Sidebar อ่าน)
- เช่น theme (ThemeToggle toggle, App อ่าน)
- เช่น selectedUserId (UserCard เซ็ต, UserDetail อ่าน)

**กฎง่ายๆ:** ถามตัวเองว่า "มี component อื่นต้องรู้ค่านี้ไหม?" ถ้าใช่ → Zustand

---

### Q8: Zustand `persist` middleware ทำงานยังไง?

Persist middleware บันทึก state ลง storage อัตโนมัติทุกครั้งที่ state เปลี่ยน และโหลดคืนมาเมื่อ app เริ่ม

```js
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    }),
    {
      name: 'theme-storage',      // key ใน localStorage
      // storage: sessionStorage  // เปลี่ยนได้ถ้าไม่อยากให้อยู่ข้าม session
      // partialize: (state) => ({ theme: state.theme }) // เลือก field ที่จะ persist
    }
  )
)
```

ผลลัพธ์: refresh หน้าแล้ว theme กลับมาเป็นค่าเดิมที่เลือกไว้

---

### Q9: ทำไมต้องใช้ TanStack Query แทนการ fetch ด้วย useEffect ธรรมดา?

| หัวข้อ | useEffect + useState | TanStack Query |
|--------|---------------------|----------------|
| Cache | ไม่มี — fetch ใหม่ทุกครั้ง | Cache อัตโนมัติ |
| Loading state | เขียนเอง | `isLoading`, `isFetching` ให้ฟรี |
| Error state | เขียนเอง | `isError`, `error` ให้ฟรี |
| Background refetch | ไม่มี | refetch เมื่อ window focus |
| Deduplication | ไม่มี — หลาย component fetch ซ้ำ | 1 request แม้ 10 component ใช้ hook เดียวกัน |
| Stale while revalidate | ไม่มี | แสดงข้อมูลเก่าก่อน แล้วค่อย refetch |

**ตัวอย่าง:** `UserList` และ `UserDetail` ทั้งคู่ใช้ข้อมูล user — TanStack fetch ครั้งเดียวแล้วแชร์ cache

---

### Q10: ถ้า component หลายตัว subscribe store เดียวกัน performance เป็นยังไง?

Zustand ใช้ `Object.is` เปรียบเทียบค่าที่ selector return:
- ถ้าค่าเดิม → ไม่ re-render
- ถ้าค่าต่าง → re-render เฉพาะ component นั้น ไม่กระทบ component อื่น

```js
// Header และ Sidebar ใช้ store เดียวกัน
// แต่ subscribe คนละ field

// Header subscribe toggleSidebar (function — ไม่เปลี่ยน)
const toggleSidebar = useUIStore((state) => state.toggleSidebar)

// Sidebar subscribe sidebarOpen (boolean — เปลี่ยนเมื่อ toggle)
const sidebarOpen = useUIStore((state) => state.sidebarOpen)

// เมื่อ toggleSidebar() ถูกเรียก:
// - sidebarOpen เปลี่ยน → Sidebar re-render ✅
// - toggleSidebar ไม่เปลี่ยน → Header ไม่ re-render ✅
```
