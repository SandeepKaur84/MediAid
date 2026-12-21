import React from "react";
import useDoctors from "../hooks/useDoctors";
import DoctorCard from "./DoctorCard";

const TopDoctors = () => {
  const { doctors } = useDoctors();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 justify-items-center">
      {doctors.slice(0, 8).map((doctor) => (
        <DoctorCard key={doctor._id} {...doctor} />
      ))}
    </div>
  );
};

export default TopDoctors;
