// Illustrated doctor avatars drawn as SVG and returned as data URIs,
// so they work anywhere an image URL is expected (<img src>).

export const SKIN = ["#f6d5bd", "#eabf9c", "#d6a077", "#b9805a", "#8f5c3e"];
export const HAIR = { black: "#1f1d22", darkBrown: "#3a271b", brown: "#5b3a24", grey: "#a3a8b1" };
const BACKGROUNDS = ["#d5f5f3", "#dbeafe", "#fce7f3", "#ede9fe", "#fef3c7", "#dcfce7", "#ffe4e6", "#e0f2fe"];
const SCRUBS = ["#148085", "#2563eb", "#4f46e5", "#be123c", "#059669", "#0284c7", "#7c3aed"];

// Darken a #rrggbb colour by a fraction (for shading).
const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, Math.round(v * (1 - amt))));
  return `#${[(n >>> 16) & 255, (n >>> 8) & 255, n & 255].map((v) => c(v).toString(16).padStart(2, "0")).join("")}`;
};

const HAIR_BACK = {
  long: "M60 92 C56 50 80 38 100 38 C120 38 144 50 140 92 L146 156 C130 164 70 164 54 156 Z",
  bob: "M60 92 C56 50 80 38 100 38 C120 38 144 50 140 92 L140 122 C128 128 72 128 60 122 Z",
  bun: "M100 22 a17 17 0 1 0 0.1 0 Z",
};

const HAIR_FRONT = {
  short: "M65 86 C62 52 84 41 100 41 C118 41 139 52 135 86 C130 68 117 60 100 60 C85 60 71 67 65 86 Z",
  side: "M65 88 C60 52 88 38 108 42 C130 45 141 62 135 88 C131 72 121 63 107 62 C96 72 80 72 65 88 Z",
  long: "M64 92 C62 54 84 43 100 43 C118 43 138 54 136 92 C128 70 112 60 101 58 C93 68 78 76 64 92 Z",
  bob: "M63 96 C60 54 84 43 100 43 C118 43 140 54 137 96 C132 76 118 64 100 62 C84 64 69 76 63 96 Z",
  bun: "M65 88 C63 54 84 44 100 44 C118 44 137 54 135 88 C128 70 115 61 100 61 C86 61 72 70 65 88 Z",
  bald: "M68 78 C70 62 82 52 90 50 C80 60 74 70 68 78 Z M132 78 C130 62 118 52 110 50 C120 60 126 70 132 78 Z",
};

/**
 * @param {object} o
 * @param {"female"|"male"} o.gender
 * @param {number} o.skin index into SKIN
 * @param {string} o.hairStyle short | side | long | bob | bun | bald
 * @param {string} o.hairColor key of HAIR
 * @param {number} o.bg index into BACKGROUNDS
 * @param {number} o.scrubs index into SCRUBS
 * @param {boolean} [o.glasses]
 * @param {boolean} [o.beard]
 * @param {boolean} [o.transparent] no background (for group illustrations)
 */
export const makeAvatar = ({ skin = 1, hairStyle = "short", hairColor = "black", bg = 0, scrubs = 0, glasses, beard, transparent }) => {
  const s = SKIN[skin % SKIN.length];
  const sDark = shade(s, 0.12);
  const h = HAIR[hairColor] || HAIR.black;
  const b = BACKGROUNDS[bg % BACKGROUNDS.length];
  const sc = SCRUBS[scrubs % SCRUBS.length];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${shade(b, 0.08)}"/></linearGradient></defs>
  ${transparent ? "" : `<rect width="200" height="200" fill="url(#g)"/><circle cx="100" cy="96" r="70" fill="#fff" opacity=".35"/>`}
  ${HAIR_BACK[hairStyle] ? `<path d="${HAIR_BACK[hairStyle]}" fill="${h}"/>` : ""}
  <path d="M28 200 C32 160 58 142 100 140 C142 142 168 160 172 200 Z" fill="#fff"/>
  <path d="M28 200 C32 160 58 142 100 140 C142 142 168 160 172 200" fill="none" stroke="#e2e8f0" stroke-width="2"/>
  <path d="M84 140 L100 176 L116 140 Z" fill="${sc}"/>
  <path d="M84 140 L100 180 L92 200 M116 140 L100 180 L108 200" fill="none" stroke="#e2e8f0" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="89" y="114" width="22" height="30" rx="9" fill="${sDark}"/>
  <path d="M86 143 C78 160 80 178 94 184" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M114 143 C124 156 126 168 122 176" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="121" cy="181" r="6.5" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>
  <ellipse cx="65" cy="94" rx="6" ry="9" fill="${sDark}"/>
  <ellipse cx="135" cy="94" rx="6" ry="9" fill="${sDark}"/>
  <ellipse cx="100" cy="88" rx="35" ry="41" fill="${s}"/>
  ${beard ? `<path d="M66 92 C68 126 88 134 100 134 C112 134 132 126 134 92 C127 112 114 117 100 117 C86 117 73 112 66 92 Z" fill="${h}"/>` : ""}
  <path d="${HAIR_FRONT[hairStyle] || HAIR_FRONT.short}" fill="${h}"/>
  <path d="M81 82 Q88 78 95 81 M105 81 Q112 78 119 82" fill="none" stroke="${shade(h, 0.1)}" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="88" cy="92" rx="3.4" ry="4" fill="#1e293b"/>
  <ellipse cx="112" cy="92" rx="3.4" ry="4" fill="#1e293b"/>
  ${glasses ? `<g fill="none" stroke="#334155" stroke-width="2.2"><rect x="77" y="84" width="21" height="16" rx="6"/><rect x="102" y="84" width="21" height="16" rx="6"/><path d="M98 91 L102 91"/></g>` : ""}
  <path d="M100 95 Q96 102 101 103" fill="none" stroke="${shade(s, 0.25)}" stroke-width="2" stroke-linecap="round"/>
  <circle cx="80" cy="104" r="5" fill="#f43f5e" opacity=".12"/>
  <circle cx="120" cy="104" r="5" fill="#f43f5e" opacity=".12"/>
  <path d="M90 110 Q100 118 110 110" fill="none" stroke="${beard ? "#f8fafc" : "#9a3412"}" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace(/\s+/g, " "))}`;
};

// Simple string hash -> stable number, so the same doctor always gets the same avatar.
const hash = (str) => [...String(str)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

/** Generated avatar for doctors added by the admin (from their id + gender). */
export const avatarFor = (seed, gender) => {
  const n = hash(seed);
  const female = gender === "female";
  const styles = female ? ["long", "bob", "bun"] : ["short", "side"];
  return makeAvatar({
    skin: n % SKIN.length,
    hairStyle: styles[(n >>> 3) % styles.length],
    hairColor: ["black", "darkBrown", "brown"][(n >>> 5) % 3],
    bg: (n >>> 7) % BACKGROUNDS.length,
    scrubs: (n >>> 9) % SCRUBS.length,
    glasses: (n >>> 11) % 4 === 0,
    beard: !female && gender === "male" && (n >>> 13) % 3 === 0,
  });
};
