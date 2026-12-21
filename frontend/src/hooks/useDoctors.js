import { useEffect, useState } from "react";
import api from "../api/api";
import { doctors as demoDoctors } from "../assets/assets";
import { avatarFor } from "../utils/avatar";

// Doctors added by the admin (from the API) + the built-in demo doctors,
// each with its average rating. Fetched once and shared by every component.
let cache = null;
let pending = null;

const withRatings = (list, ratings) =>
  list.map((d) => ({ ...d, rating: ratings[d._id]?.average || 0, reviewCount: ratings[d._id]?.count || 0 }));

const loadDoctors = () => {
  pending ??= Promise.all([
    api.get("/doctors").then((r) => r.data).catch(() => []),
    api.get("/reviews/summary").then((r) => r.data).catch(() => ({})),
  ]).then(([fromApi, ratings]) => {
    const all = [...fromApi.map((d) => ({ ...d, image: d.image || avatarFor(d._id, d.gender) })), ...demoDoctors];
    cache = withRatings(all, ratings);
    return cache;
  }).catch((err) => {
    // Never leave the page without doctors: fall back to the demo list.
    console.error("Failed to load doctors", err);
    cache = withRatings(demoDoctors, {});
    return cache;
  });
  return pending;
};

// Call after a review is posted so ratings refresh on next use.
export const invalidateDoctors = () => {
  cache = null;
  pending = null;
};

export default function useDoctors() {
  const [doctors, setDoctors] = useState(cache || withRatings(demoDoctors, {}));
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
