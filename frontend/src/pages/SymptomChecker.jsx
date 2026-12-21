import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, AlertTriangle, Clock, CheckCircle2, RotateCcw, Wand2, Phone, Info } from "lucide-react";
import {
  SYMPTOM_GROUPS,
  RED_FLAGS,
  ALL_SYMPTOMS,
  SPECIALITIES,
  URGENCY,
  analyse,
  matchText,
} from "../data/symptoms";
import { specialityData } from "../assets/assets";
import useDoctors from "../hooks/useDoctors";
import { RatingBadge } from "../components/Stars";

const TONES = {
  red: { box: "border-red-200 bg-red-50", text: "text-red-800", Icon: AlertTriangle, icon: "text-red-600" },
  amber: { box: "border-amber-200 bg-amber-50", text: "text-amber-800", Icon: Clock, icon: "text-amber-600" },
  emerald: { box: "border-emerald-200 bg-emerald-50", text: "text-emerald-800", Icon: CheckCircle2, icon: "text-emerald-600" },
};

const iconFor = Object.fromEntries(specialityData.map((s) => [s.speciality, s.image]));

const toggle = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

const SymptomChecker = () => {
  const { doctors } = useDoctors();
  const [text, setText] = useState("");
  const [selected, setSelected] = useState([]);
  const [flags, setFlags] = useState([]);
  const [child, setChild] = useState(false);
  const [longDuration, setLongDuration] = useState(false);
  const [hint, setHint] = useState("");

  const result = useMemo(
    () => (selected.length || flags.length ? analyse(selected, flags, { child, longDuration }) : null),
    [selected, flags, child, longDuration]
  );

  const top = result?.ranked[0]?.speciality;
  const recommended = useMemo(
    () =>
      top
        ? doctors
            .filter((d) => d.speciality === top)
            .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
            .slice(0, 3)
        : [],
    [doctors, top]
  );

  // Symptoms text passed to the booking form.
  const symptomSummary = [
    ...selected.map((id) => ALL_SYMPTOMS.find((s) => s.id === id)?.label),
    text.trim() && `Notes: ${text.trim()}`,
  ]
    .filter(Boolean)
    .join(", ");

  const detectFromText = () => {
    const found = matchText(text);
    const n = found.symptoms.length + found.redFlags.length;
    setSelected((s) => [...new Set([...s, ...found.symptoms])]);
    setFlags((f) => [...new Set([...f, ...found.redFlags])]);
    if (/\b(child|baby|kid|son|daughter|infant)\b/i.test(text)) setChild(true);
    if (/\b(weeks?|months?|long time)\b/i.test(text)) setLongDuration(true);
    setHint(n ? `Found ${n} symptom${n > 1 ? "s" : ""} in your description.` : "We couldn't recognise symptoms — please pick them below.");
  };

  const reset = () => {
    setText("");
    setSelected([]);
    setFlags([]);
    setChild(false);
    setLongDuration(false);
    setHint("");
  };

  const urgency = result && URGENCY[result.urgency];
  const tone = urgency && TONES[urgency.tone];

  return (
    <div className="container-page py-12">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <span className="badge bg-brand-50 px-3 py-1 text-brand-700 normal-case">
          <Sparkles className="h-3.5 w-3.5" /> Smart Symptom Checker
        </span>
        <h1 className="section-title mt-4">How are you feeling today?</h1>
        <p className="mt-3 text-slate-600">
          Describe your symptoms or pick them below. We&apos;ll suggest the right specialist and how soon you should be seen.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        {/* Input */}
        <div className="space-y-6">
          <div className="card p-5">
            <label htmlFor="describe" className="label">Describe in your own words</label>
            <textarea
              id="describe"
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. I have had a headache and dizziness for 2 weeks, and some acidity after meals"
              className="input"
            />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button onClick={detectFromText} disabled={!text.trim()} className="btn-primary">
                <Wand2 className="h-4 w-4" /> Detect symptoms
              </button>
              {hint && <span className="text-sm text-slate-500">{hint}</span>}
            </div>
          </div>

          <div className="card border-red-100 p-5">
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-red-700">
              <AlertTriangle className="h-4 w-4" /> Any of these emergency signs?
            </p>
            <div className="flex flex-wrap gap-2">
              {RED_FLAGS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFlags((cur) => toggle(cur, f.id))}
                  className={flags.includes(f.id) ? "chip border-red-600 bg-red-600 text-white" : "chip-off hover:border-red-300 hover:text-red-700"}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="card space-y-5 p-5">
            {SYMPTOM_GROUPS.map(({ group, symptoms }) => (
              <div key={group}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{group}</p>
                <div className="flex flex-wrap gap-2">
                  {symptoms.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelected((cur) => toggle(cur, s.id))}
                      className={selected.includes(s.id) ? "chip-on" : "chip-off"}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-6 border-t border-slate-100 pt-5 text-sm">
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={child} onChange={(e) => setChild(e.target.checked)} className="h-4 w-4 accent-brand-600" />
                Patient is a child (under 14)
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={longDuration} onChange={(e) => setLongDuration(e.target.checked)} className="h-4 w-4 accent-brand-600" />
                Symptoms for more than 2 weeks
              </label>
            </div>
          </div>
        </div>

        {/* Result */}
        <aside className="h-fit space-y-5 lg:sticky lg:top-24">
          {!result ? (
            <div className="card p-8 text-center">
              <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <Sparkles className="h-7 w-7" />
              </span>
              <p className="font-semibold text-slate-800">Your results will appear here</p>
              <p className="mt-1 text-sm text-slate-500">Select at least one symptom to get a recommendation.</p>
            </div>
          ) : (
            <>
              <div className={`rounded-2xl border p-5 animate-fade-up ${tone.box}`}>
                <p className={`flex items-center gap-2 font-bold ${tone.text}`}>
                  <tone.Icon className={`h-5 w-5 ${tone.icon}`} /> {urgency.label}
                </p>
                <p className={`mt-2 text-sm ${tone.text}`}>{urgency.advice}</p>
                {result.urgency === "emergency" && (
                  <a href="tel:112" className="btn mt-4 w-full bg-red-600 text-white hover:bg-red-700">
                    <Phone className="h-4 w-4" /> Call 112 now
                  </a>
                )}
              </div>

              {result.ranked.length > 0 && (
                <div className="card p-5 animate-fade-up">
                  <p className="mb-4 text-sm font-semibold text-slate-800">Suggested specialists</p>
                  <ul className="space-y-4">
                    {result.ranked.slice(0, 3).map(({ speciality, match }, i) => (
                      <li key={speciality}>
                        <div className="mb-1.5 flex items-center justify-between gap-3">
                          <span className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                            <img src={iconFor[speciality]} alt="" className="h-5 w-5" />
                            {speciality}
                            {i === 0 && <span className="badge bg-brand-600 text-white normal-case">Best match</span>}
                          </span>
                          <span className="text-sm font-bold text-brand-700">{match}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full rounded-full bg-brand-500 transition-all duration-500" style={{ width: `${match}%` }} />
                        </div>
                        <p className="mt-1 text-xs text-slate-500">{SPECIALITIES[speciality]?.blurb}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {recommended.length > 0 && (
                <div className="card p-5 animate-fade-up">
                  <p className="mb-3 text-sm font-semibold text-slate-800">Recommended {top}s</p>
                  <ul className="space-y-3">
                    {recommended.map((d) => (
                      <li key={d._id} className="flex items-center gap-3">
                        <img src={d.image} alt="" className="h-12 w-12 rounded-xl bg-brand-50 object-cover object-top" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-800">{d.name}</p>
                          <RatingBadge rating={d.rating} count={d.reviewCount} />
                        </div>
                        <Link to={`/doctor/${d._id}`} state={{ symptoms: symptomSummary }} className="btn-primary px-3 py-1.5 text-xs">
                          Book
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/doctors/${encodeURIComponent(top.toLowerCase())}`}
                    className="mt-4 block text-center text-sm font-semibold text-brand-600 hover:underline"
                  >
                    See all {top}s →
                  </Link>
                </div>
              )}

              <button onClick={reset} className="btn-ghost w-full">
                <RotateCcw className="h-4 w-4" /> Start over
              </button>
            </>
          )}

          <p className="flex gap-2 text-xs leading-relaxed text-slate-400">
            <Info className="h-4 w-4 shrink-0" />
            This tool gives general guidance only and is not a medical diagnosis. Always consult a qualified doctor.
          </p>
        </aside>
      </div>
    </div>
  );
};

export default SymptomChecker;
