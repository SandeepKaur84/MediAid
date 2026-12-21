# 🩺 MediAid

MediAid is a full-stack doctor appointment management system that allows patients to book appointments with doctors, while doctors and admins can manage schedules and view bookings efficiently.

---

## 📸 Preview

### 🏠 Home Page
![Home](./docs/screenshots/Home.webp)

### 🩺 All Doctors
![All Doctors](./docs/screenshots/AllDoctors.webp)

### 📅 Book Appointment
![Book Appointment](./docs/screenshots/BookAppointment.webp)

---

## ⚙️ Tech Stack

**Frontend (User + Admin Panels)**  
- React.js  
- React Router  
- Axios  
- Tailwind CSS / CSS  

**Backend**  
- Node.js  
- Express.js  
- MongoDB (Mongoose ORM)  
- JWT Authentication  

---

## 🚀 Features

✅ User Registration & Login (JWT-based Authentication)  
✅ Role-based Access (User, Doctor, Admin)  
✅ Book and Cancel Appointments  
✅ Doctor Dashboard to Manage Appointments  
✅ Admin Panel for Doctor Management  
✅ Responsive UI with modern design  

---

## 🛠️ Setup

```bash
# 1. Backend (http://localhost:5000)
cd backend
cp .env.example .env      # fill in MONGO_URI, JWT_SECRET, EMAIL_USER, EMAIL_PASS
npm install
npm run dev

# 2. Patient site (http://localhost:5173)
cd frontend && npm install && npm run dev

# 3. Admin / Doctor panel (http://localhost:5174)
cd frontend-admin && npm install && npm run dev
```

**Create the first admin** (only the first one can be created without logging in):

```bash
curl -X POST http://localhost:5000/api/auth/admin/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@mediaid.com","password":"changeme"}'
```

Then log in to the admin panel and add doctors from **Manage Doctors**. Each doctor can log in to the same panel (Doctor tab) to approve or cancel their appointments.

Optional frontend env vars (`.env` in `frontend/` or `frontend-admin/`): `VITE_API_URL` (default `http://localhost:5000/api`) and, for the patient site, `VITE_ADMIN_URL` (default `http://localhost:5174/`).
