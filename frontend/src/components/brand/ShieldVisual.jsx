import { useId } from "react";

/** Shield + heart illustration for the dashboard AI card. */
function ShieldVisual({ className = "" }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 220 180" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7dd8f7" />
          <stop offset="1" stopColor="#2f6fed" />
        </linearGradient>
        <radialGradient id={`g${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#0ea5e9" stopOpacity="0.28" />
          <stop offset="1" stopColor="#0ea5e9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="90" r="88" fill={`url(#g${id})`} />
      <circle cx="110" cy="90" r="64" fill="none" stroke="#0ea5e9" strokeOpacity="0.18" strokeDasharray="4 6" />
      <path
        d="M110 22l52 18v38c0 36-22 62-52 76-30-14-52-40-52-76V40z"
        fill={`url(#s${id})`}
        opacity="0.95"
      />
      <path
        d="M110 36l40 14v30c0 28-17 49-40 60-23-11-40-32-40-60V50z"
        fill="#fff"
        opacity="0.22"
      />
      <path
        d="M110 118c-20-14-28-24-28-36 0-9 6-15 14-15 6 0 11 3 14 8 3-5 8-8 14-8 8 0 14 6 14 15 0 12-8 22-28 36z"
        fill="#fff"
      />
      <path
        d="M72 88h22l5-9 7 17 7-22 5 14h30"
        fill="none"
        stroke="#0ea5e9"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="182" cy="40" r="5" fill="#7dd8f7" />
      <circle cx="40" cy="128" r="4" fill="#2f6fed" opacity="0.5" />
      <path d="M186 118v12M180 124h12" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 48v10M31 53h10" stroke="#2f6fed" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default ShieldVisual;
