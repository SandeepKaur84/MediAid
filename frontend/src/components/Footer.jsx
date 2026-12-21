import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail } from "lucide-react";
import Logo from "./Logo";

const SOCIALS = [
  { href: "https://facebook.com", Icon: Facebook, label: "Facebook" },
  { href: "https://instagram.com", Icon: Instagram, label: "Instagram" },
  { href: "https://twitter.com", Icon: Twitter, label: "Twitter" },
  { href: "https://linkedin.com", Icon: Linkedin, label: "LinkedIn" },
];

const COLUMNS = [
  { title: "Patients", links: [["Find Doctors", "/doctors"], ["Symptom Checker", "/symptom-checker"], ["My Appointments", "/my-appointments"]] },
  { title: "Company", links: [["About Us", "/about"], ["Contact", "/contact"]] },
];

const Footer = () => (
  <footer className="mt-24 bg-slate-900 text-slate-400">
    <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-4">
        <Logo light />
        <p className="text-sm leading-relaxed">
          Check your symptoms, find the right specialist and track your place in the queue — all in one place.
        </p>
        <div className="flex gap-3">
          {SOCIALS.map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-lg bg-slate-800 transition hover:bg-brand-600 hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      {COLUMNS.map(({ title, links }) => (
        <div key={title}>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{title}</h3>
          <ul className="space-y-2.5 text-sm">
            {links.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="transition hover:text-brand-300">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h3>
        <ul className="space-y-3 text-sm">
          <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-brand-400" /> GNA University, Phagwara, Punjab</li>
          <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-brand-400" /> +91 98765 43210</li>
          <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-brand-400" /> support@mediaid.com</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-slate-800 py-5 text-center text-xs">
      © {new Date().getFullYear()} MediAid. For emergencies call 112. MediAid does not replace professional medical advice.
    </div>
  </footer>
);

export default Footer;
