import { useEffect, useState } from "react";
import api from "../api/api";
import { doctors as demoDoctors, defaultDoctorImage } from "../assets/assets";

// Doctors added by the admin (from the API) + the built-in demo doctors.
// Fetched once per page load and shared by every component.
let cache = null;
let pending = null;

const loadDoctors = () => {
  pending ??= api
    .get("/doctors")
    .then(({ data }) => data.map((d) => ({ ...d, image: d.image || defaultDoctorImage })))
    .catch(() => [])
    .then((fromApi) => (cache = [...fromApi, ...demoDoctors]));
  return pending;
};

export default function useDoctors() {
  const [doctors, setDoctors] = useState(cache || demoDoctors);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    if (cache) return;
    let active = true;
    loadDoctors().then((list) => {
      if (active) {
        setDoctors(list);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return { doctors, loading };
}
