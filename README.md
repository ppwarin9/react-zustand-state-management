# React Phase 4 — Zustand State Management

Training project สำหรับเรียนรู้ Zustand global state management ควบคู่กับ TanStack Query

---

## Tech Stack

| Tool | หน้าที่ |
|---|---|
| Vite + React 19 | Build tool + UI |
| Tailwind CSS v4 | Styling |
| Axios | HTTP client |
| TanStack Query v5 | Server state (fetch, cache) |
| Zustand v5 | Client/UI global state |

---

## เริ่มต้น

```bash
pnpm install
pnpm dev
```

เปิด `http://localhost:5173` แล้ว login ด้วย mock user:

| Email | Role |
|---|---|
| alice@dev.com | admin |
| bob@dev.com | user |

---

## วิธีเล่น (Learning Path)

โปรเจกต์นี้มี **TODO #1–#33** กระจายอยู่ในไฟล์ต่าง ๆ
เป้าหมายคือเติม TODO ทีละข้อ ตามลำดับด้านล่าง

### ขั้นที่ 1 — Auth Store (ปลดล็อกทุกอย่าง)

เปิด [src/stores/useAuthStore.js](src/stores/useAuthStore.js)

ก่อนเขียน code ตอบคำถามนี้ในไฟล์เป็น comment ก่อน:
- ควรเก็บ JWT token ใน store นี้ไหม? ทำไม?
- ถ้า page refresh แล้ว store หาย จะแก้ยังไง?

จากนั้นทำ:
- `TODO #1` — implement `login(userData)`
- `TODO #2` — implement `logout()`

> ยังยืนยันผลไม่ได้ที่หน้าจอตอนนี้ — ต้องทำขั้นที่ 2 ก่อน

---

### ขั้นที่ 2 — เชื่อม Auth Store เข้า UI (Login ให้ได้ก่อน)

ทำ 3 ข้อนี้ต่อเนื่องกันเพื่อให้เห็นผลทันที:

- `TODO #23` + `#24` — [LoginForm.jsx](src/components/auth/LoginForm.jsx) เรียก `login()`
- `TODO #31` — [App.jsx](src/App.jsx) อ่าน `isLoggedIn` จาก store ด้วย selector

> **Checkpoint:** กดปุ่ม Login ด้วย `alice@dev.com` → หน้าจอควรสลับเข้า app ได้แล้ว
> ถ้ายังไม่สลับ หยุดแก้ที่นี่ก่อน อย่าเดินหน้าต่อ

จากนั้นค่อยเติม UI ส่วนที่เหลือ:

- `TODO #13` — [Sidebar.jsx](src/components/layout/Sidebar.jsx) อ่าน `sidebarOpen`
- `TODO #14` + `#16` — [Sidebar.jsx](src/components/layout/Sidebar.jsx) แสดงชื่อ user ที่ล็อกอิน
- `TODO #17` + `#18` + `#19` — [Header.jsx](src/components/layout/Header.jsx) เชื่อม logout + sidebar toggle
- `TODO #29` + `#30` — [Dashboard.jsx](src/pages/Dashboard.jsx) แสดง "Welcome, {name}"

---

### ขั้นที่ 3 — Theme Store

เปิด [src/stores/useThemeStore.js](src/stores/useThemeStore.js)

ตอบก่อนว่า: ถ้า user เลือก dark แล้ว refresh หน้า theme จะรีเซ็ตไหม? แก้ยังไง?

- `TODO #3` — initial theme (hardcode หรืออ่านจาก localStorage?)
- `TODO #4` — implement `toggleTheme()`
- `TODO #5` — implement `setTheme()`
- `TODO #20` — [ThemeToggle.jsx](src/components/ui/ThemeToggle.jsx) เชื่อมปุ่ม
- `TODO #32` + `#33` — [App.jsx](src/App.jsx) apply class `dark` ที่ wrapper div

ทดสอบ: กดปุ่มดวงจันทร์ที่ header → UI ควรสลับ dark/light mode

---

### ขั้นที่ 4 — UI Store (Sidebar + Selected User)

เปิด [src/stores/useUIStore.js](src/stores/useUIStore.js)

- `TODO #9` — implement `toggleSidebar()`
- `TODO #10` — implement `setSidebarOpen(value)`
- `TODO #11` — implement `setSelectedUser(id)`
- `TODO #12` — implement `clearSelectedUser()`
- `TODO #28` — [UserDetail.jsx](src/components/users/UserDetail.jsx) อ่าน `selectedUserId` ด้วย **selector**

ทดสอบ: กดปุ่ม burger ที่ header → sidebar ควรซ่อน/แสดง

---

### ขั้นที่ 5 — Modal Store (ออกแบบเอง)

เปิด [src/stores/useModalStore.js](src/stores/useModalStore.js)

**ขั้นนี้ต้องออกแบบ state shape เอง** ก่อนเขียน code ตอบ:
1. Modal ต้องรู้อะไรบ้าง? (minimum state)
2. ถ้ามี 3 modal types ต่างกัน — ใช้ store เดียวได้ไหม?
3. `payload` ควรมี shape แบบไหน?

เขียนคำตอบเป็น comment ในไฟล์ก่อน แล้วค่อย implement:
- `TODO #6` — ออกแบบ state shape
- `TODO #7` — implement `openModal(type, payload)`
- `TODO #8` — implement `closeModal()`
- `TODO #21` — [Modal.jsx](src/components/ui/Modal.jsx) อ่านจาก store
- `TODO #22` — render content ตาม `modalType`
- `TODO #25` + `#26` + `#27` — [UserCard.jsx](src/components/users/UserCard.jsx) เปิด modal เมื่อคลิก

ทดสอบ: คลิก user card → modal แสดงข้อมูล user

---

## Selector Pattern (สำคัญมาก)

```js
// WRONG — subscribe ทั้ง store = re-render ทุกครั้ง store เปลี่ยน
const store = useUIStore()
const id = store.selectedUserId

// RIGHT — subscribe เฉพาะ field ที่ใช้
const id = useUIStore((state) => state.selectedUserId)
```

ทุก TODO ที่อ่านจาก store ให้ใช้ pattern แบบที่ 2 เสมอ

---

## State Architecture

| State | เก็บที่ไหน | ทำไม |
|---|---|---|
| Users list, User detail | TanStack Query | server data, มี cache + background refetch |
| isLoggedIn, user | Zustand (authStore) | global UI state, ทุก component ต้องรู้ |
| theme | Zustand (themeStore) | global, ต้อง persist |
| isModalOpen, modalType | Zustand (modalStore) | shared between trigger + modal component |
| sidebarOpen | Zustand (UIStore) | Header และ Sidebar เป็น sibling ต้องการ shared state |
| form inputs, hover | useState | local, ไม่มีใครอื่นสนใจ |

---

## คำถาม Interview (หลังทำเสร็จทุก TODO)

บอก examiner ว่าทำ TODO ครบแล้ว จะได้รับคำถามชุดนี้:

1. เมื่อไหรควรใช้ Context API แทน Zustand?
2. Selector คืออะไร และทำไมถึงสำคัญกับ performance?
3. ถ้าเอา user list ใส่ Zustand แทน TanStack Query จะเกิดอะไร?
4. Zustand ต่างจาก Redux ยังไง?
5. Store ควร flat หรือ nested? ทำไม?
