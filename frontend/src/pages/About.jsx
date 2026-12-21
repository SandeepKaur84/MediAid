import React from "react";
import { Link } from "react-router-dom";
import { HeartPulse, Users2, ShieldCheck, Sparkles, Ticket, Star } from "lucide-react";

const VALUES = [
  { Icon: HeartPulse, title: "Our mission", text: "Make it simple for anyone to reach the right doctor at the right time." },
  { Icon: Users2, title: "Our vision", text: "A world where no patient waits in a crowded room without knowing when they'll be seen." },
  { Icon: ShieldCheck, title: "Our values", text: "Transparency, trust and technology that respects patients' time and privacy." },
];

const DIFFERENT = [
  { Icon: Sparkles, title: "Symptom-first", text: "Start from how you feel, not from a list of specialities you may not understand." },
  { Icon: Ticket, title: "Queue transparency", text: "Every confirmed appointment gets a token and a live estimate of your wait." },
  { Icon: Star, title: "Honest ratings", text: "Only patients with a real, confirmed visit can leave a review." },
];

const About = () => (
  <div>
    <section className="bg-gradient-to-b from-brand-50 to-slate-50 py-20 text-center">
      <div className="container-page max-w-3xl">
        <p className="eyebrow">About MediAid</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Healthcare that starts with <span className="text-brand-600">you</span>
        </h1>
        <p className="mt-5 text-lg text-slate-600">
          MediAid connects patients with trusted doctors — and removes the guesswork of who to see and how long you&apos;ll wait.
        </p>
      </div>
    </section>

    <section className="container-page grid gap-6 py-16 md:grid-cols-3">
      {VALUES.map(({ Icon, title, text }) => (
        <div key={title} className="card p-7">
          <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon className="h-6 w-6" /></span>
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
        </div>
      ))}
    </section>

    <section className="bg-white py-16">
      <div className="container-page">
        <h2 className="section-title mb-10 text-center">What makes MediAid different</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {DIFFERENT.map(({ Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white"><Icon className="h-5 w-5" /></span>
              <div>
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/symptom-checker" className="btn-primary px-6 py-3">Try the symptom checker</Link>
        </div>
      </div>
    </section>
  </div>
);

export default About;
