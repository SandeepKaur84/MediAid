import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Search, Ticket, Star, ShieldCheck, ArrowRight, Clock, Stethoscope, CalendarCheck } from "lucide-react";
import { makeAvatar } from "../utils/avatar";
import { specialityData } from "../assets/assets";
import useDoctors from "../hooks/useDoctors";
import DoctorCard from "../components/DoctorCard";

const FEATURES = [
  {
    Icon: Sparkles,
    title: "Smart Symptom Checker",
    text: "Tell us how you feel. We suggest the right specialist and how urgent it is — before you book.",
    to: "/symptom-checker",
    cta: "Check symptoms",
  },
  {
    Icon: Ticket,
    title: "Live Queue Tokens",
    text: "Get a token number once approved and see how many patients are ahead of you, with an estimated wait.",
    to: "/my-appointments",
    cta: "View my queue",
  },
  {
    Icon: Star,
    title: "Verified Patient Reviews",
    text: "Only patients with a real appointment can rate a doctor, so ratings you see are genuine.",
    to: "/doctors",
    cta: "Browse top rated",
  },
];

// Hero illustration: three doctors drawn with the same avatar style as the doctor cards.
const HERO_TEAM = [
  { src: makeAvatar({ skin: 2, hairStyle: "side", hairColor: "darkBrown", scrubs: 1, beard: true, transparent: true }), cls: "left-[2%] w-[46%] bottom-0 z-10" },
  { src: makeAvatar({ skin: 0, hairStyle: "bun", hairColor: "brown", scrubs: 3, glasses: true, transparent: true }), cls: "right-[2%] w-[46%] bottom-0 z-10" },
  { src: makeAvatar({ skin: 1, hairStyle: "long", hairColor: "black", scrubs: 0, transparent: true }), cls: "left-1/2 -translate-x-1/2 w-[60%] bottom-0 z-20" },
];

const STEPS = [
  { Icon: Search, title: "Find", text: "Use the symptom checker or browse by speciality." },
  { Icon: CalendarCheck, title: "Book", text: "Pick a free slot — booked times are hidden automatically." },
  { Icon: Clock, title: "Track", text: "Get your token and live wait time on the day." },
];

const Home = () => {
  const navigate = useNavigate();
  const { doctors } = useDoctors();
  const topDoctors = [...doctors].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-slate-50">
        <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-100/60 blur-3xl" />
        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="space-y-7 animate-fade-up">
            <span className="badge bg-white px-3 py-1 text-brand-700 shadow-sm ring-1 ring-brand-100 normal-case">
              <ShieldCheck className="h-3.5 w-3.5" /> Trusted doctors · Real reviews
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Feel unwell? <br />
              Find the <span className="text-brand-600">right doctor</span>, faster.
            </h1>
            <p className="max-w-lg text-lg text-slate-600">
              Describe your symptoms, get matched with the right specialist and skip the waiting-room guesswork with live queue tracking.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/symptom-checker" className="btn-primary px-6 py-3 text-base">
                <Sparkles className="h-5 w-5" /> Check my symptoms
              </Link>
              <Link to="/doctors" className="btn-outline px-6 py-3 text-base">
                Browse doctors <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <dl className="flex flex-wrap gap-8 pt-2">
              {[
                [`${doctors.length}+`, "Specialist doctors"],
                ["6", "Specialities"],
                ["24/7", "Online booking"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-bold text-slate-900">{n}</dt>
                  <dd className="text-sm text-slate-500">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="relative isolate aspect-[5/4] overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-400 to-brand-700 shadow-card-hover">
              {/* soft decorative shapes */}
              <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
              <div className="absolute -right-8 top-16 h-32 w-32 rounded-full bg-white/10" />
              <svg viewBox="0 0 24 24" className="absolute right-10 top-8 h-10 w-10 fill-white/25" aria-hidden="true">
                <path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z" />
              </svg>
              <svg viewBox="0 0 24 24" className="absolute left-12 top-1/3 h-6 w-6 fill-white/20" aria-hidden="true">
                <path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z" />
              </svg>
              <div className="absolute inset-x-[8%] bottom-0 h-1/3 rounded-t-[50%] bg-white/10" />
              {HERO_TEAM.map(({ src, cls }, i) => (
                <img key={i} src={src} alt="" className={`absolute ${cls}`} />
              ))}
              <span className="sr-only">Illustration of three MediAid doctors</span>
            </div>
            {/* Floating cards */}
            <div className="card absolute -left-4 top-10 hidden items-center gap-3 p-3 pr-5 sm:flex animate-fade-up">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Ticket className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-slate-500">Your token</p>
                <p className="font-bold text-slate-900">#04 · ~15 min</p>
              </div>
            </div>
            <div className="card absolute -right-4 -bottom-6 hidden items-center gap-3 p-3 pr-5 sm:flex animate-fade-up">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-500">
                <Star className="h-5 w-5 fill-amber-400" />
              </span>
              <div>
                <p className="text-xs text-slate-500">Patient rated</p>
                <p className="font-bold text-slate-900">Verified reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique features */}
      <section className="container-page relative z-10 -mt-6 grid gap-5 md:grid-cols-3">
        {FEATURES.map(({ Icon, title, text, to, cta }) => (
          <div key={title} className="card group p-6 transition hover:-translate-y-1 hover:shadow-card-hover">
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="text-lg font-bold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            <Link to={to} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:gap-2 transition-all">
              {cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </section>

      {/* Specialities */}
      <section className="container-page py-20">
        <div className="mb-10 text-center">
          <p className="eyebrow">Specialities</p>
          <h2 className="section-title mt-2">Find by speciality</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">Not sure who to see? Try the symptom checker — or pick a speciality below.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {specialityData.map((sp) => (
            <button
              key={sp.speciality}
              onClick={() => navigate(`/doctors/${encodeURIComponent(sp.speciality.toLowerCase())}`)}
              className="card group flex flex-col items-center gap-3 p-5 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover"
            >
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 transition group-hover:bg-brand-100">
                <img src={sp.image} alt="" className="h-10 w-10 object-contain" />
              </span>
              <span className="text-sm font-semibold text-slate-700">{sp.speciality}</span>
            </button>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-20">
        <div className="container-page">
          <div className="mb-12 text-center">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title mt-2">Care in three simple steps</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {STEPS.map(({ Icon, title, text }, i) => (
              <div key={title} className="relative text-center">
                <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-white shadow-sm">
                  <Icon className="h-6 w-6" />
                </span>
                <p className="text-xs font-semibold text-brand-600">STEP {i + 1}</p>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top doctors */}
      <section className="container-page py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Top rated</p>
            <h2 className="section-title mt-2">Doctors patients love</h2>
          </div>
          <Link to="/doctors" className="btn-outline">
            View all doctors <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topDoctors.map((doc) => (
            <DoctorCard key={doc._id} doctor={doc} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-700 to-brand-500 px-8 py-14 text-center text-white sm:px-16">
          <Stethoscope className="absolute -right-6 -bottom-6 h-40 w-40 text-white/10" />
          <h2 className="text-3xl font-bold sm:text-4xl">Not sure which doctor you need?</h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-50">
            Answer a few quick questions and we&apos;ll point you to the right specialist in under a minute.
          </p>
          <Link to="/symptom-checker" className="btn mt-8 bg-white px-6 py-3 text-base text-brand-700 hover:bg-brand-50">
            <Sparkles className="h-5 w-5" /> Start symptom check
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
