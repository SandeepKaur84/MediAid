# 🩺 MediAid

**Find the right doctor, faster.** MediAid is a full-stack doctor appointment platform (MERN). Patients can check their symptoms, get matched to the right specialist, book a free slot and track their place in the queue live. Doctors manage their day from a dedicated dashboard.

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
- Add and remove doctors (doctor accounts are created here)
- View all patients and appointments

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

**Demo accounts (quickest start).** Create ready-made accounts in your local database:

```bash
cd backend && npm run seed
```

| Role | Where to log in | Email | Password |
|---|---|---|---|
| Admin | Staff panel → **Admin** (http://localhost:5174) | `admin@mediaid.test` | `Admin@123` |
| Doctor | Staff panel → **Doctor** | `doctor@mediaid.test` (Neurologist) · `doctor2@mediaid.test` (General physician) | `Doctor@123` |
| Patient | Patient site → **Login** (http://localhost:5173) | `patient@mediaid.test` | `Patient@123` |

> These are for local development only. Change or remove them before deploying.

**Or create the first admin yourself.** Only the first admin can be created without logging in:

```bash
curl -X POST http://localhost:5000/api/auth/admin/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@mediaid.com","password":"changeme"}'
```

Then log in to the staff panel as **Admin** and add doctors under **Manage Doctors**. Each doctor can then log in to the same panel as **Doctor** to manage their queue.

> The site ships with 15 demo doctor profiles so it looks complete out of the box. Doctors added by the admin appear alongside them. Only admin-added doctors can log in and receive appointments in their dashboard.

**Optional:** the frontends need no settings. In development they call `http://localhost:5000/api`; in production they use `/api` on the same site. Set `VITE_API_URL` (and `VITE_ADMIN_URL` for the patient site) only if you host the parts on different domains. See `frontend/.env.example`.

---

## 🌍 Deployment: one Render service + MongoDB Atlas (free)

In production a **single Render web service** runs the API and serves both websites:

| URL | What |
|---|---|
| `https://<your-app>.onrender.com/` | Patient site |
| `https://<your-app>.onrender.com/staff/` | Staff panel (Admin / Doctor login) |
| `https://<your-app>.onrender.com/api/...` | REST API (`/api/health` for health checks) |

Everything is on one domain, so there is no CORS or frontend URL configuration. The root [`package.json`](./package.json) builds all three parts, and [`render.yaml`](./render.yaml) describes the service.

**1. Database: MongoDB Atlas (about 5 minutes)**
1. Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free **M0** cluster.
2. *Database Access* → **Add new database user** → username and password (avoid `@ : / ?` in the password, or URL-encode them).
3. *Network Access* → **Add IP address** → **Allow access from anywhere** (`0.0.0.0/0`). Render's free tier has no fixed IP.
4. *Connect* → *Drivers* → copy the connection string and add the database name before the `?`:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/mediAid?retryWrites=true&w=majority`

**2. App: Render (about 5 minutes + first build)**
1. Sign up at [render.com](https://render.com) with your GitHub account.
2. **New → Blueprint** → select this repository. Render reads `render.yaml`.
3. Paste your Atlas string into `MONGO_URI`. `JWT_SECRET` is generated automatically. `EMAIL_USER` / `EMAIL_PASS` are optional (Gmail address + [app password](https://support.google.com/accounts/answer/185833)) and only needed for the contact form.
4. Click **Apply**. The first build takes about 3–5 minutes. Then open `https://<your-app>.onrender.com`.

**3. Create the first admin.** Either run the seed script on your computer against Atlas:

```bash
cd backend
MONGO_URI="mongodb+srv://...your Atlas string..." npm run seed
```

or use the `curl` command from *Setup* with your Render URL. Then log in at `/staff/`.

> ⚠️ The seed passwords are published in this README. On a public site, change them or create your own admin with `curl` instead.

**Good to know**
- Every push to `main` redeploys automatically.
- The free service **sleeps after 15 minutes idle**. The first visit afterwards takes about 50 seconds.
- Login and register are rate-limited (20 attempts per 15 minutes per IP), and the contact form to 5 messages per hour.
- Test the production setup locally: `npm run build && npm start` at the repo root (with `backend/.env` filled in), then open `http://localhost:5000`.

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
