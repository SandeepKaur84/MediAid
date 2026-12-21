import React, { useState } from "react";
import { Star } from "lucide-react";

// Read-only stars, or an input when `onChange` is given.
const Stars = ({ value = 0, onChange, size = 16 }) => {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div className="inline-flex items-center gap-0.5" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => {
        const filled = n <= Math.round(shown);
        const star = (
          <Star
            style={{ width: size, height: size }}
            className={filled ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}
          />
        );
        return onChange ? (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            onMouseEnter={() => setHover(n)}
            className="p-0.5 transition hover:scale-110"
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
          >
            {star}
          </button>
        ) : (
          <span key={n}>{star}</span>
        );
      })}
    </div>
  );
};

export const RatingBadge = ({ rating, count }) =>
  count ? (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700">
      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
      {rating.toFixed(1)}
      <span className="font-normal text-slate-400">({count})</span>
    </span>
  ) : (
    <span className="text-xs font-medium text-slate-400">New</span>
  );

export default Stars;
