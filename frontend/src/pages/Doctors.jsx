import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Search, Sparkles, SlidersHorizontal } from "lucide-react";
import { specialityData } from "../assets/assets";
import useDoctors from "../hooks/useDoctors";
import DoctorCard from "../components/DoctorCard";

const years = (exp) => parseInt(exp, 10) || 0;

const SORTS = {
  rating: { label: "Top rated", fn: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount },
  feeLow: { label: "Fee: low to high", fn: (a, b) => (a.fees ?? 1e9) - (b.fees ?? 1e9) },
  feeHigh: { label: "Fee: high to low", fn: (a, b) => (b.fees ?? 0) - (a.fees ?? 0) },
  experience: { label: "Most experienced", fn: (a, b) => years(b.experience) - years(a.experience) },
};

const Doctors = () => {
  const { speciality } = useParams();
  const navigate = useNavigate();
  const { doctors, loading } = useDoctors();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("rating");

  const active = speciality ? decodeURIComponent(speciality).toLowerCase() : "";

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors
      .filter((d) => !active || d.speciality.toLowerCase() === active)
      .filter((d) => !q || d.name.toLowerCase().includes(q) || d.speciality.toLowerCase().includes(q))
      .sort(SORTS[sort].fn);
  }, [doctors, active, query, sort]);

  const pill = (isOn) => (isOn ? "chip-on" : "chip-off");

  return (
    <div className="container-page py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Our doctors</p>
          <h1 className="section-title mt-2">Find the right specialist</h1>
        </div>
        <Link to="/symptom-checker" className="btn-outline">
          <Sparkles className="h-4 w-4 text-brand-600" /> Not sure? Check symptoms
        </Link>
      </div>

      {/* Filters */}
      <div className="card mb-8 space-y-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search doctor name or speciality…"
              className="input pl-10"
            />
          </div>
          <div className="relative sm:w-56">
            <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="input pl-10">
              {Object.entries(SORTS).map(([k, { label }]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => navigate("/doctors")} className={pill(!active)}>All</button>
          {specialityData.map(({ speciality: sp, image }) => (
            <button
              key={sp}
              onClick={() => navigate(`/doctors/${encodeURIComponent(sp.toLowerCase())}`)}
              className={pill(active === sp.toLowerCase())}
            >
              <img src={image} alt="" className="h-4 w-4" /> {sp}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-5 text-sm text-slate-500">
        {loading ? "Loading doctors…" : `${list.length} doctor${list.length === 1 ? "" : "s"} found`}
      </p>

      {list.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((doc) => (
            <DoctorCard key={doc._id} doctor={doc} />
          ))}
        </div>
      ) : (
        !loading && (
          <div className="card py-16 text-center">
            <p className="font-semibold text-slate-700">No doctors match your search.</p>
            <button onClick={() => { setQuery(""); navigate("/doctors"); }} className="btn-outline mt-4">
              Clear filters
            </button>
          </div>
        )
      )}
    </div>
  );
};

export default Doctors;
