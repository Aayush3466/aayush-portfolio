// Small hand-drawn accents used across the site.

export function StarBurst({ className = "", color = "#b95a34" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke={color} strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M 20 4 L 20 15" />
        <path d="M 20 25 L 20 36" />
        <path d="M 4 20 L 15 20" />
        <path d="M 25 20 L 36 20" />
        <path d="M 8 8 L 15 15" />
        <path d="M 25 25 L 32 32" />
        <path d="M 32 8 L 25 15" />
        <path d="M 15 25 L 8 32" />
      </g>
    </svg>
  );
}

export function Arrow({ className = "", color = "#b95a34" }) {
  return (
    <svg
      viewBox="0 0 80 30"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M 4 20 Q 30 4 60 16 L 55 10 M 60 16 L 52 20"
        stroke={color}
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CoffeeCup({ className = "" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="ccwobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence baseFrequency="0.9" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="1.2" />
        </filter>
      </defs>
      <g filter="url(#ccwobble)">
        {/* Steam */}
        <path
          d="M 45 20 Q 42 12 48 8 Q 54 12 51 20"
          stroke="#8a5238"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M 60 24 Q 57 16 63 12 Q 69 16 66 24"
          stroke="#8a5238"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M 75 20 Q 72 12 78 8 Q 84 12 81 20"
          stroke="#8a5238"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
        {/* Cup */}
        <path
          d="M 30 40 L 32 90 Q 35 106 60 106 Q 85 106 88 90 L 90 40 Z"
          fill="#f0e5cf"
          stroke="#2a1a12"
          strokeWidth="1.6"
        />
        {/* Coffee surface */}
        <ellipse cx="60" cy="40" rx="30" ry="6" fill="#5a2a1a" />
        <ellipse cx="60" cy="40" rx="30" ry="6" fill="none" stroke="#2a1a12" strokeWidth="1.5" />
        {/* Handle */}
        <path
          d="M 90 55 Q 108 55 108 70 Q 108 85 90 82"
          stroke="#2a1a12"
          strokeWidth="1.6"
          fill="none"
        />
        {/* Cup shadow */}
        <path
          d="M 38 55 Q 40 88 62 100"
          stroke="#c9b892"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />
      </g>
    </svg>
  );
}

export function Feather({ className = "" }) {
  return (
    <svg
      viewBox="0 0 80 140"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="fwobble">
          <feTurbulence baseFrequency="0.9" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="1.2" />
        </filter>
      </defs>
      <g filter="url(#fwobble)">
        <path
          d="M 40 8 Q 20 40 22 80 Q 30 120 42 132 Q 54 120 60 80 Q 62 40 42 8 Z"
          fill="#b95a34"
          opacity="0.55"
        />
        <path d="M 40 20 L 40 128" stroke="#2a1a12" strokeWidth="1.4" fill="none" />
        <g stroke="#2a1a12" strokeWidth="1" fill="none" opacity="0.7">
          <path d="M 40 40 Q 28 44 26 52" />
          <path d="M 40 55 Q 26 60 24 68" />
          <path d="M 40 70 Q 25 74 24 82" />
          <path d="M 40 85 Q 27 88 27 96" />
          <path d="M 40 100 Q 30 102 30 110" />
          <path d="M 40 40 Q 52 44 54 52" />
          <path d="M 40 55 Q 54 60 56 68" />
          <path d="M 40 70 Q 55 74 56 82" />
          <path d="M 40 85 Q 53 88 53 96" />
          <path d="M 40 100 Q 50 102 50 110" />
        </g>
      </g>
    </svg>
  );
}

export function BookIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 60 60"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 8 12 Q 20 8 30 12 Q 40 8 52 12 L 52 50 Q 40 46 30 50 Q 20 46 8 50 Z"
        fill="#f0e5cf"
        stroke="#2a1a12"
        strokeWidth="1.6"
      />
      <path d="M 30 12 L 30 50" stroke="#2a1a12" strokeWidth="1.6" fill="none" />
      <path d="M 14 22 L 26 20 M 14 28 L 26 26 M 14 34 L 26 32" stroke="#2a1a12" strokeWidth="1" fill="none" opacity="0.7" />
      <path d="M 34 20 L 46 22 M 34 26 L 46 28 M 34 32 L 46 34" stroke="#2a1a12" strokeWidth="1" fill="none" opacity="0.7" />
    </svg>
  );
}

export function BeakerIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 60 60"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 22 8 L 22 24 L 12 46 Q 10 52 16 52 L 44 52 Q 50 52 48 46 L 38 24 L 38 8 Z"
        fill="#f0e5cf"
        stroke="#2a1a12"
        strokeWidth="1.6"
      />
      <path d="M 18 8 L 42 8" stroke="#2a1a12" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M 14 40 L 46 40 L 44 46 Q 42 50 38 50 L 22 50 Q 18 50 16 46 Z"
        fill="#b95a34"
        opacity="0.5"
      />
      <circle cx="26" cy="45" r="1.4" fill="#f0e5cf" />
      <circle cx="34" cy="47" r="1" fill="#f0e5cf" />
    </svg>
  );
}

export function ChipIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 60 60"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="14" y="14" width="32" height="32" rx="4" fill="#f0e5cf" stroke="#2a1a12" strokeWidth="1.6" />
      <rect x="22" y="22" width="16" height="16" rx="1" fill="none" stroke="#b95a34" strokeWidth="1.4" />
      <g stroke="#2a1a12" strokeWidth="1.4" strokeLinecap="round">
        <path d="M 20 8 L 20 14 M 30 8 L 30 14 M 40 8 L 40 14" />
        <path d="M 20 46 L 20 52 M 30 46 L 30 52 M 40 46 L 40 52" />
        <path d="M 8 20 L 14 20 M 8 30 L 14 30 M 8 40 L 14 40" />
        <path d="M 46 20 L 52 20 M 46 30 L 52 30 M 46 40 L 52 40" />
      </g>
    </svg>
  );
}
