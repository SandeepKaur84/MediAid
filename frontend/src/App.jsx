import React, { lazy, Suspense, useContext } from "react";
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

const RequireAuth = ({ children }) => {
  const { isLoggedIn } = useContext(AuthContext);
  const location = useLocation();
  return isLoggedIn ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
};

const NotFound = () => (
  <div className="text-center py-32">
    <h1 className="text-4xl font-bold text-[#2E3AA1] mb-4">Page not found</h1>
    <Link to="/" className="text-blue-600 hover:underline">Go back home</Link>
  </div>
);

const Loading = () => <p className="text-center py-20 text-gray-500">Loading...</p>;

function App() {
  return (
    <>
      <Navbar />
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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default App;
