# RoleManager SPA — Angular 17 Assessment Project

A Single Page Application built with Angular 17 demonstrating role-based authentication, API integration, async loading, and CRUD user management.

---

## 🚀 Technologies Used

| Tech | Purpose |
|------|---------|
| Angular 17 | Frontend framework (standalone components) |
| TypeScript | Type-safe development |
| Angular Material | UI component library |
| RxJS | Reactive async data handling |
| HttpClient | REST API integration |
| Angular Router | SPA routing with guards |
| LocalStorage | Session persistence |
| JSONPlaceholder | Dummy REST API |

---

## ✨ Features

- **Role-Based Login** — Admin and General User roles with credential validation
- **Auth Guard** — Route protection; unauthorized users redirected to login
- **Navbar** — Reusable component with username, role badge, logout
- **User Dashboard** — API data in a sortable, searchable, paginated Material table
- **Admin Dashboard** — All user features + full CRUD (Add/Edit/Delete) via MatDialog
- **Async Loader** — Spinner shown during 2s simulated API delay
- **Error Handling** — `catchError()` with retry on API failure
- **Reactive Forms** — Validation on login and user management forms
- **Snackbar Alerts** — Feedback on all actions
- **Responsive Layout** — Works on mobile and desktop

---

## 📁 Folder Structure

```
src/app/
├── components/
│   ├── login/
│   ├── navbar/
│   ├── user-dashboard/
│   └── admin-dashboard/
├── services/
│   └── user.service.ts
├── guards/
│   └── auth.guard.ts
├── models/
│   └── user.ts
├── app.routes.ts
└── app.config.ts
```

---

## ⚙️ Setup & Run

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd role-management-app

# 2. Install dependencies
npm install

# 3. Start dev server
ng serve

# 4. Open browser
# Navigate to http://localhost:4200
```

---

## 🔑 Demo Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `1234` |
| General User | `user` | `1234` |

---

## 🌐 API

Data is fetched from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) with a simulated 2-second delay to demonstrate async loading.

---

## 📌 Routes

| Path | Component | Guard |
|------|-----------|-------|
| `/login` | LoginComponent | — |
| `/user-dashboard` | UserDashboardComponent | authGuard |
| `/admin-dashboard` | AdminDashboardComponent | authGuard (admin only) |
