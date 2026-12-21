# 🩺 MediAid

**Find the right doctor, faster.** MediAid is a full-stack doctor appointment platform (MERN). Patients can check their symptoms, get matched to the right specialist, book a free slot and track their place in the queue live. Doctors manage their day from a dedicated dashboard.

🔗 **Live demo:** [mediaid-0mb1.onrender.com](https://mediaid-0mb1.onrender.com) · Staff panel: [/staff/](https://mediaid-0mb1.onrender.com/staff/)

> Hosted on Render's free plan, so the first visit may take up to a minute while the server wakes up. Demo login details are shown in the login fields.

![MediAid home page](./docs/screenshots/Home.webp)

---

## ✨ What makes MediAid different

### 1. Smart Symptom Checker
Patients describe how they feel in their own words or tap symptoms from a list. MediAid then:
- ranks the best-matching **specialities with a match %**
- gives an **urgency level**: *Routine*, *See a doctor within 24–48 h*, or *Emergency*
- recommends the **top-rated doctors** for that speciality, with one-click booking that carries the symptoms into the booking form
- shows a **"Call 112"** warning for emergency signs such as chest pain or difficulty breathing

It is fully rule-based ([`frontend/src/data/symptoms.js`](./frontend/src/data/symptoms.js)), so it works offline with no paid AI API, and it recognises a few common Hindi words such as *bukhar* and *chakkar*.

| Specialist match | Emergency detection |
|---|---|
| ![Symptom checker result](./docs/screenshots/SymptomChecker.webp) | ![Emergency warning](./docs/screenshots/Emergency.webp) |

### 2. Live slots & queue tokens
- Time slots that are already booked are **greyed out live**, so double booking is impossible.
- When the doctor approves an appointment, the patient gets a **token number** (#01, #02…).
- *My Appointments* shows **how many patients are ahead** and an **estimated wait time** (15 minutes per patient), refreshing every 30 seconds.
- The doctor clicks **Mark done** after each patient and the queue moves forward for everyone.

| Patient: token & live wait | Doctor: today's queue |
|---|---|
| ![My appointments with queue token](./docs/screenshots/MyAppointments.webp) | ![Doctor dashboard](./docs/screenshots/DoctorDashboard.webp) |

### 3. Verified ratings & reviews
- Only patients who have **actually had the visit** can rate a doctor, once per appointment.
- Average ratings appear on doctor cards, and the doctor list can be **sorted by "Top rated"**.
- Reviews show on the doctor's profile and on the doctor's own dashboard.

---

## 📸 More screenshots

### Find doctors: search, filter by speciality, sort by rating, fee or experience
![Find doctors](./docs/screenshots/Doctors.webp)

### Doctor profile & booking: live slot availability
![Doctor details and booking](./docs/screenshots/DoctorDetails.webp)

### Admin panel: add and remove doctors, view patients and appointments
![Admin panel](./docs/screenshots/AdminDashboard.webp)

| Staff panel (Admin / Doctor login) | Mobile |
|---|---|
| ![Staff login](./docs/screenshots/StaffLogin.webp) | ![Mobile view](./docs/screenshots/Mobile.webp) |

---

## 🚀 Features

**Patients**
- Register / log in (JWT), edit profile
- Symptom checker → specialist recommendation → booking
- Browse doctors with search, speciality filters and sorting
- Book only free slots; cancel pending or confirmed appointments
- Queue token, patients ahead and estimated wait time
- Rate and review doctors after a visit
- Responsive design with a mobile menu

**Doctors** (staff panel)
- *Now serving* card, today's queue, new requests and rating at a glance
- Approve / decline requests (approving issues the queue token)
- Mark patients as done so the queue advances
- See recent patient reviews

**Admins** (staff panel)
- Dashboard stats (doctors, patients, appointments)
- Read and reply to contact-form messages (saved in the database; email notification is optional)
- Add and remove doctors (doctor accounts are created here)
- View all patients and appointments; approve, decline or complete any booking (including the built-in demo doctors, who have no login)

**Security**
- Role-based access (patient / doctor / admin) checked on every API route
- Patients and doctors can only act on their own appointments
- Passwords hashed with bcrypt and never returned by the API
- Contact-form input escaped before it is emailed

---

## ⚙️ Tech stack

| Layer | Tech |
|---|---|
| Patient site & staff panel | React 19, React Router 7, Tailwind CSS 4, Vite 7, Axios, Lucide icons |
| Backend | Node.js, Express 5, MongoDB with Mongoose 8, JWT, bcrypt, Nodemailer |

```
MediAid/
├── backend/          REST API (Express + MongoDB)          → http://localhost:5000
├── frontend/         Patient website                       → http://localhost:5173  (production: /)
├── frontend-admin/   Staff panel for admins & doctors      → http://localhost:5174  (production: /staff/)
├── package.json      Production build & start for all three
└── render.yaml       One-click Render deployment
```

---

## 🛠️ Setup

**Requirements:** Node.js 20.19+ and MongoDB running locally (or a MongoDB Atlas URI).

```bash
# 1. Backend (http://localhost:5000)
cd backend
cp .env.example .env      # fill in MONGO_URI, JWT_SECRET, EMAIL_USER, EMAIL_PASS
npm install
npm run dev

# 2. Patient site (http://localhost:5173)
cd frontend && npm install && npm run dev

# 3. Staff panel for admins & doctors (http://localhost:5174)
cd frontend-admin && npm install && npm run dev
```

**Demo data (optional):** `cd backend && npm run seed` creates a demo admin, two doctors and a patient.

---

## 🌍 Deployment

The app runs as a **single Render web service** (API + patient site at `/` + staff panel at `/staff/`) with a free **MongoDB Atlas** database.

1. Create a free Atlas M0 cluster, a database user, and allow network access from `0.0.0.0/0`. Copy the connection string and add `/mediAid` before the `?`.
2. On Render: **New → Blueprint** → select this repo ([`render.yaml`](./render.yaml) is read automatically) → paste the string into `MONGO_URI` → **Apply**.
3. Seed the database once from your computer: `cd backend` then `MONGO_URI="<atlas string>" npm run seed`.

Every push to `main` redeploys automatically.

---

## 🔌 API overview

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/users/register`, `/api/users/login` | Public |
| GET / PUT | `/api/users/profile`, `/api/users/update-profile` | Patient |
| GET | `/api/doctors`, `/api/doctors/:id` | Public |
| POST / PUT / DELETE | `/api/doctors`, `/api/doctors/:id` | Admin |
| GET | `/api/doctors/profile` | Doctor |
| PUT | `/api/doctors/appointment/:id/status` (approved / cancelled / completed) | Doctor |
| GET | `/api/appointments/booked?doctorId=&date=` | Public |
| POST / GET / PATCH | `/api/appointments/book`, `/api/appointments/my`, `/api/appointments/cancel/:id` | Patient |
| GET / POST | `/api/reviews/summary`, `/api/reviews/doctor/:id` / `/api/reviews` | Public / Patient |
| POST | `/api/auth/admin/login`, `/api/auth/doctor/login`, `/api/auth/admin/register` | Public (register: first admin only) |
| GET | `/api/admin/stats`, `/doctors`, `/patients`, `/appointments` | Admin |
| POST | `/api/contact/send` | Public |

---

> Screenshots of the patient and doctor dashboards use fictional demo data.

> ⚠️ The symptom checker gives general guidance only and is **not a medical diagnosis**. In an emergency, call **112**.
