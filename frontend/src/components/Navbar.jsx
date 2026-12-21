import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Menu, X, User, CalendarCheck, LogOut, Sparkles } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import Logo from "./Logo";

const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || "http://localhost:5174/";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/doctors", label: "Find Doctors" },
  { to: "/symptom-checker", label: "Symptom Checker", Icon: Sparkles },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const linkCls = ({ isActive }) =>
  `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
  }`;

const Navbar = () => {
  const { isLoggedIn, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);

  // Close menus on navigation and on outside click.
  useEffect(() => {
    setMenuOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = (e) => accountRef.current && !accountRef.current.contains(e.target) && setAccountOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/85 backdrop-blur-md">
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map(({ to, label, end, Icon }) => (
            <NavLink key={to} to={to} end={end} className={linkCls}>
              {Icon && <Icon className="h-4 w-4" />}
              {label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          {isLoggedIn ? (
            <div className="relative" ref={accountRef}>
              <button onClick={() => setAccountOpen((o) => !o)} className="btn-outline">
                <User className="h-4 w-4" /> My Account <ChevronDown className="h-4 w-4" />
              </button>
              {accountOpen && (
                <div className="card absolute right-0 mt-2 w-52 overflow-hidden p-1.5 animate-fade-up">
                  <Link to="/my-profile" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                    <User className="h-4 w-4" /> My Profile
                  </Link>
                  <Link to="/my-appointments" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                    <CalendarCheck className="h-4 w-4" /> My Appointments
                  </Link>
                  <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <a href={ADMIN_URL} target="_blank" rel="noreferrer" className="btn-ghost">
                For Doctors
              </a>
              <Link to="/login" className="btn-primary">
                Login / Sign up
              </Link>
            </>
          )}
        </div>

        <button onClick={() => setMenuOpen((o) => !o)} className="btn-ghost px-2.5 lg:hidden" aria-label="Toggle menu">
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white lg:hidden animate-fade-up">
          <div className="container-page flex flex-col gap-1 py-4">
            {LINKS.map(({ to, label, end, Icon }) => (
              <NavLink key={to} to={to} end={end} className={linkCls}>
                {Icon && <Icon className="h-4 w-4" />}
                {label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
              {isLoggedIn ? (
                <>
                  <Link to="/my-profile" className="btn-outline">My Profile</Link>
                  <Link to="/my-appointments" className="btn-outline">My Appointments</Link>
                  <button onClick={handleLogout} className="btn-danger">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-primary">Login / Sign up</Link>
                  <a href={ADMIN_URL} target="_blank" rel="noreferrer" className="btn-outline">For Doctors</a>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
