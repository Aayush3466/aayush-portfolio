// Watercolor portrait — arms wide open, celebratory suit pose.
export default function PortraitArms({ className = "" }) {
  return (
    <svg
      viewBox="0 0 560 520"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Watercolor illustration of Aayush with arms open wide, smiling"
      role="img"
    >
      <defs>
        <filter id="wobble3" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="6" />
          <feDisplacementMap in="SourceGraphic" scale="1.5" />
        </filter>
        <filter id="wash3" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence baseFrequency="0.02" numOctaves="3" seed="21" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="7" />
        </filter>
        <radialGradient id="halo3" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#f5cfa8" stopOpacity="0.7" />
          <stop offset="70%" stopColor="#c96a3c" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#c96a3c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo */}
      <g filter="url(#wash3)">
        <ellipse cx="280" cy="240" rx="240" ry="200" fill="url(#halo3)" />
        <ellipse cx="230" cy="200" rx="90" ry="90" fill="#e6a26f" opacity="0.2" />
        <ellipse cx="360" cy="310" rx="120" ry="70" fill="#5a6d3f" opacity="0.12" />
      </g>

      {/* Left arm reaching out */}
      <g filter="url(#wobble3)">
        <path
          d="M 210 340 
             Q 155 320 100 300 
             Q 70 290 45 300 
             Q 55 315 80 320 
             Q 130 335 180 355 Z"
          fill="#1c130d"
        />
        {/* Left hand */}
        <ellipse cx="46" cy="304" rx="16" ry="12" fill="#c58e6a" />
        <path d="M 32 302 Q 30 298 34 296" stroke="#8a5238" strokeWidth="1.2" fill="none" />
        <path d="M 34 300 Q 32 296 36 294" stroke="#8a5238" strokeWidth="1.2" fill="none" />
      </g>

      {/* Right arm reaching out */}
      <g filter="url(#wobble3)">
        <path
          d="M 350 340 
             Q 405 320 460 300 
             Q 490 290 515 300 
             Q 505 315 480 320 
             Q 430 335 380 355 Z"
          fill="#1c130d"
        />
        <ellipse cx="514" cy="304" rx="16" ry="12" fill="#c58e6a" />
        <path d="M 528 302 Q 530 298 526 296" stroke="#8a5238" strokeWidth="1.2" fill="none" />
        <path d="M 526 300 Q 528 296 524 294" stroke="#8a5238" strokeWidth="1.2" fill="none" />
      </g>

      {/* Torso — dark suit */}
      <g filter="url(#wobble3)">
        <path
          d="M 195 520 
             C 200 415 220 380 250 365 
             L 265 345 L 295 345 L 310 365 
             C 340 380 360 415 365 520 Z"
          fill="#1f1712"
        />
        <path
          d="M 215 520 C 220 435 235 400 260 388 L 280 388 L 300 388 
             C 325 400 340 435 345 520 Z"
          fill="#2a1f18"
          opacity="0.75"
        />
        {/* Lapels */}
        <path d="M 255 375 L 280 425 L 270 480 L 245 460 Z" fill="#120c08" />
        <path d="M 305 375 L 280 425 L 290 480 L 315 460 Z" fill="#120c08" />
        {/* Shirt V */}
        <path d="M 265 358 L 280 430 L 295 358 Z" fill="#f0e5cf" />
        {/* Tie */}
        <path
          d="M 275 380 L 285 380 L 289 395 L 287 470 L 280 484 L 273 470 L 271 395 Z"
          fill="#151013"
        />
        <path
          d="M 275 380 L 285 380 L 288 392 L 280 398 L 272 392 Z"
          fill="#0a0608"
        />
      </g>

      {/* Neck */}
      <g filter="url(#wobble3)">
        <path
          d="M 265 315 L 265 370 Q 280 380 295 370 L 295 315 Z"
          fill="#c58e6a"
        />
      </g>

      {/* Head */}
      <g filter="url(#wobble3)">
        <path
          d="M 218 215 
             C 218 152 238 120 280 120 
             C 322 120 342 152 342 215 
             C 342 270 320 318 280 324 
             C 240 318 218 270 218 215 Z"
          fill="#d69874"
        />
        <ellipse cx="242" cy="244" rx="17" ry="11" fill="#c96f4b" opacity="0.32" />
        <ellipse cx="318" cy="244" rx="17" ry="11" fill="#c96f4b" opacity="0.32" />
        <path
          d="M 218 215 C 218 152 238 120 280 120 L 280 324 C 240 318 218 270 218 215 Z"
          fill="#a06849"
          opacity="0.16"
        />
        <path
          d="M 238 285 Q 280 328 322 285 Q 310 315 280 320 Q 250 315 238 285 Z"
          fill="#8f5a3d"
          opacity="0.22"
        />
      </g>

      {/* Ears */}
      <g filter="url(#wobble3)">
        <path d="M 218 228 Q 208 244 218 266 Q 226 256 226 236 Z" fill="#c48261" />
        <path d="M 342 228 Q 352 244 342 266 Q 334 256 334 236 Z" fill="#c48261" />
      </g>

      {/* Hair */}
      <g filter="url(#wobble3)">
        <path
          d="M 220 205
             C 220 165 232 128 254 122
             C 262 108 278 100 288 108
             C 298 100 315 108 322 124
             C 338 132 344 165 340 205
             C 334 188 326 176 318 172
             C 310 158 296 154 290 160
             C 282 152 272 152 268 160
             C 258 154 244 160 240 172
             C 232 176 224 188 220 205 Z"
          fill="#1a110a"
        />
      </g>

      {/* Face */}
      <g filter="url(#wobble3)">
        {/* Eyes */}
        <ellipse cx="256" cy="222" rx="7" ry="4" fill="#f5e5cf" />
        <ellipse cx="304" cy="222" rx="7" ry="4" fill="#f5e5cf" />
        <circle cx="256" cy="223" r="3" fill="#1a0f08" />
        <circle cx="304" cy="223" r="3" fill="#1a0f08" />
        <circle cx="257" cy="222" r="0.9" fill="#f5e5cf" />
        <circle cx="305" cy="222" r="0.9" fill="#f5e5cf" />
        {/* Brows raised (happy) */}
        <path d="M 244 208 Q 256 200 268 208" stroke="#1a0f08" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M 292 208 Q 304 200 314 208" stroke="#1a0f08" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        {/* Nose */}
        <path
          d="M 278 240 Q 275 264 272 274 Q 278 280 285 274 Q 283 264 282 240"
          stroke="#8a5238"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Big grin */}
        <path
          d="M 250 288 Q 280 316 310 288"
          stroke="#5a2a1a"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 256 292 Q 280 314 304 292 Q 280 306 256 292 Z"
          fill="#c96a4a"
          opacity="0.35"
        />
        <path d="M 262 296 Q 280 306 298 296" stroke="#f5e5cf" strokeWidth="1.5" fill="none" />
      </g>

      {/* Speed lines & watercolor spatter (celebration marks) */}
      <g
        stroke="#b95a34"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      >
        <path d="M 25 250 L 40 258" />
        <path d="M 20 280 L 38 282" />
        <path d="M 30 320 L 46 322" />
        <path d="M 520 250 L 505 258" />
        <path d="M 528 280 L 510 282" />
        <path d="M 518 320 L 500 322" />
      </g>
      <g opacity="0.55">
        <circle cx="90" cy="150" r="3" fill="#b95a34" />
        <circle cx="105" cy="170" r="1.5" fill="#b95a34" />
        <circle cx="470" cy="150" r="2.6" fill="#5a6d3f" />
        <circle cx="485" cy="170" r="1.2" fill="#5a6d3f" />
      </g>
    </svg>
  );
}
