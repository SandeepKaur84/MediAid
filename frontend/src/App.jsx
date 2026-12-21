import React, { lazy, Suspense, useContext, useEffect } from "react";
import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { AuthContext } from "./context/AuthContext";

// Load secondary pages on demand to keep the initial bundle small.
const Doctors = lazy(() => import("./pages/Doctors"));
const DoctorDetails = lazy(() => import("./pages/DoctorDetails"));
const MyAppointments = lazy(() => import("./pages/MyAppointments"));
const MyProfile = lazy(() => import("./pages/MyProfile"));
const Login = lazy(() => import("./pages/Login"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const SymptomChecker = lazy(() => import("./pages/SymptomChecker"));

const RequireAuth = ({ children }) => {
  const { isLoggedIn } = useContext(AuthContext);
  const location = useLocation();
  return isLoggedIn ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
};

// Start each new page at the top.
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const NotFound = () => (
  <div className="container-page py-32 text-center">
    <p className="eyebrow">404</p>
    <h1 className="section-title mt-2 mb-6">Page not found</h1>
    <Link to="/" className="btn-primary">Go back home</Link>
  </div>
);

const Loading = () => <p className="py-24 text-center text-slate-500">Loading…</p>;

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <main className="min-h-[60vh]">
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:speciality" element={<Doctors />} />
          <Route path="/doctor/:id" element={<DoctorDetails />} />
          <Route path="/my-appointments" element={<RequireAuth><MyAppointments /></RequireAuth>} />
          <Route path="/my-profile" element={<RequireAuth><MyProfile /></RequireAuth>} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/symptom-checker" element={<SymptomChecker />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
