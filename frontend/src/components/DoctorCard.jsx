import React from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, Briefcase } from "lucide-react";
import { RatingBadge } from "./Stars";

const DoctorCard = ({ doctor }) => {
  const { _id, image, name, speciality, degree, experience, fees, rating, reviewCount } = doctor;
  return (
    <Link
      to={`/doctor/${_id}`}
      className="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
        />
        <span className="badge absolute left-3 top-3 bg-white/95 text-brand-700 shadow-sm normal-case">{speciality}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="flex items-center gap-1 font-bold text-slate-900">
            {name} <BadgeCheck className="h-4 w-4 shrink-0 text-brand-500" />
          </h3>
          <RatingBadge rating={rating} count={reviewCount} />
        </div>
        {degree && <p className="mt-1 line-clamp-1 text-sm text-slate-500">{degree}</p>}
        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="flex items-center gap-1.5 text-slate-600">
            {experience && (
              <>
                <Briefcase className="h-4 w-4 text-slate-400" /> {experience}
              </>
            )}
          </span>
          {fees != null && <span className="font-bold text-slate-900">₹{fees}</span>}
        </div>
        <span className="btn-outline mt-4 w-full group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white">
          Book appointment
        </span>
      </div>
    </Link>
  );
};

export default DoctorCard;
