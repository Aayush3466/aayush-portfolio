// Watercolor portrait — graduation shot with cap, gown, yellow stole & convocation folder.
export default function PortraitGrad({ className = "" }) {
  return (
    <svg
      viewBox="0 0 420 540"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Watercolor illustration of Aayush in graduation gown holding a certificate"
      role="img"
    >
      <defs>
        <filter id="wobble2" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" />
          <feDisplacementMap in="SourceGraphic" scale="1.4" />
        </filter>
        <filter id="wash2" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence baseFrequency="0.02" numOctaves="3" seed="3" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="7" />
        </filter>
        <radialGradient id="halo2" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f2c98f" stopOpacity="0.75" />
          <stop offset="60%" stopColor="#c96a3c" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#c96a3c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo wash */}
      <g filter="url(#wash2)">
        <ellipse cx="210" cy="220" rx="180" ry="200" fill="url(#halo2)" />
        <ellipse cx="180" cy="190" rx="70" ry="85" fill="#e6a26f" opacity="0.22" />
        <ellipse cx="260" cy="300" rx="90" ry="70" fill="#5a6d3f" opacity="0.14" />
      </g>

      {/* Gown body (dark) */}
      <g filter="url(#wobble2)">
        <path
          d="M 70 540 
             C 80 430 110 385 175 370 
             L 210 385 L 245 370 
             C 310 385 340 430 350 540 Z"
          fill="#1c130d"
        />
        {/* Gown inner drape */}
        <path
          d="M 140 540 C 150 470 165 430 200 415 L 220 415 
             C 255 430 270 470 280 540 Z"
          fill="#0f0a06"
          opacity="0.85"
        />
        {/* Sleeve suggestion */}
        <path d="M 80 480 Q 105 440 130 460 Q 118 495 100 520" fill="#0f0a06" opacity="0.8" />
        <path d="M 340 480 Q 315 440 290 460 Q 302 495 320 520" fill="#0f0a06" opacity="0.8" />
      </g>

      {/* Yellow stole draped over shoulders */}
      <g filter="url(#wobble2)">
        <path
          d="M 168 380 L 182 540 L 200 540 L 200 405 Z"
          fill="#f0b93b"
        />
        <path
          d="M 252 380 L 238 540 L 220 540 L 220 405 Z"
          fill="#f0b93b"
        />
        <path
          d="M 168 380 Q 210 390 252 380 L 250 400 Q 210 410 170 400 Z"
          fill="#e0a520"
        />
        {/* Stole shading */}
        <path
          d="M 172 405 L 184 530"
          stroke="#c98a10"
          strokeWidth="2"
          opacity="0.5"
          fill="none"
        />
        <path
          d="M 248 405 L 236 530"
          stroke="#c98a10"
          strokeWidth="2"
          opacity="0.5"
          fill="none"
        />
      </g>

      {/* Shirt collar + tie behind stole gap */}
      <g filter="url(#wobble2)">
        <path
          d="M 195 385 L 210 430 L 225 385 Z"
          fill="#e9dec8"
        />
        <path
          d="M 206 395 L 214 395 L 216 405 L 214 470 L 210 478 L 206 470 L 204 405 Z"
          fill="#131013"
        />
      </g>

      {/* Blue convocation folder (held in front) */}
      <g filter="url(#wobble2)">
        <path
          d="M 165 440 L 265 440 L 268 540 L 162 540 Z"
          fill="#20256a"
        />
        <path
          d="M 165 440 L 265 440 L 262 452 L 168 452 Z"
          fill="#161a55"
        />
        <text
          x="215"
          y="480"
          textAnchor="middle"
          fill="#e5c26a"
          fontFamily="Georgia, serif"
          fontSize="12"
          letterSpacing="2"
          fontStyle="italic"
        >
          CGU
        </text>
        <circle cx="215" cy="505" r="10" fill="none" stroke="#e5c26a" strokeWidth="1.2" />
        <path d="M 210 505 L 215 512 L 220 500" stroke="#e5c26a" strokeWidth="1.2" fill="none" />
        <text
          x="215"
          y="530"
          textAnchor="middle"
          fill="#c9a04a"
          fontFamily="Georgia, serif"
          fontSize="6"
          letterSpacing="1"
        >
          CONVOCATION
        </text>
      </g>

      {/* Neck */}
      <g filter="url(#wobble2)">
        <path
          d="M 195 320 L 195 380 Q 210 390 225 380 L 225 320 Z"
          fill="#c58e6a"
        />
      </g>

      {/* Head */}
      <g filter="url(#wobble2)">
        <path
          d="M 152 220 
             C 152 160 172 128 210 128 
             C 248 128 268 160 268 220 
             C 268 274 248 320 210 326 
             C 172 320 152 274 152 220 Z"
          fill="#d69874"
        />
        <ellipse cx="176" cy="248" rx="16" ry="10" fill="#c96f4b" opacity="0.32" />
        <ellipse cx="244" cy="248" rx="16" ry="10" fill="#c96f4b" opacity="0.32" />
        <path
          d="M 152 220 C 152 160 172 128 210 128 L 210 326 C 172 320 152 274 152 220 Z"
          fill="#a06849"
          opacity="0.16"
        />
      </g>

      {/* Ears */}
      <g filter="url(#wobble2)">
        <path d="M 152 232 Q 142 246 152 268 Q 160 258 160 240 Z" fill="#c48261" />
        <path d="M 268 232 Q 278 246 268 268 Q 260 258 260 240 Z" fill="#c48261" />
      </g>

      {/* Hair (visible below cap) */}
      <g filter="url(#wobble2)">
        <path
          d="M 154 190 Q 156 160 174 148 Q 195 138 210 145 Q 225 138 246 148 Q 264 160 266 190 
             Q 260 178 250 174 Q 240 174 232 178 Q 220 174 210 178 Q 200 174 188 178 Q 180 174 170 174 Q 160 178 154 190 Z"
          fill="#1a110a"
        />
      </g>

      {/* Graduation cap */}
      <g filter="url(#wobble2)">
        {/* Cap headband */}
        <path
          d="M 150 168 Q 210 148 270 168 L 270 190 Q 210 178 150 190 Z"
          fill="#0e0806"
        />
        {/* Mortarboard top */}
        <path
          d="M 100 152 L 210 118 L 320 152 L 210 186 Z"
          fill="#1a110a"
        />
        <path
          d="M 100 152 L 210 118 L 320 152 L 210 186 Z"
          fill="#0a0605"
          opacity="0.5"
        />
        {/* Cap edge highlight */}
        <path
          d="M 110 152 L 210 122 L 315 152"
          stroke="#3a2a20"
          strokeWidth="1"
          fill="none"
          opacity="0.7"
        />
        {/* Tassel button */}
        <circle cx="210" cy="152" r="4.5" fill="#f0b93b" />
        <circle cx="210" cy="152" r="2" fill="#c98a10" />
        {/* Tassel cord */}
        <path
          d="M 210 152 Q 250 155 285 175 Q 290 190 288 205"
          stroke="#f0b93b"
          strokeWidth="1.6"
          fill="none"
        />
        {/* Tassel fringe */}
        <g stroke="#f0b93b" strokeWidth="1.4" strokeLinecap="round">
          <path d="M 285 205 L 282 224" />
          <path d="M 288 205 L 288 226" />
          <path d="M 291 205 L 294 224" />
          <path d="M 294 205 L 300 222" />
          <path d="M 281 205 L 275 222" />
        </g>
      </g>

      {/* Facial features */}
      <g filter="url(#wobble2)">
        {/* Eyes (no sunglasses this time) */}
        <ellipse cx="188" cy="228" rx="7" ry="4" fill="#f5e5cf" />
        <ellipse cx="232" cy="228" rx="7" ry="4" fill="#f5e5cf" />
        <circle cx="188" cy="229" r="3" fill="#1a0f08" />
        <circle cx="232" cy="229" r="3" fill="#1a0f08" />
        <circle cx="189" cy="228" r="0.9" fill="#f5e5cf" />
        <circle cx="233" cy="228" r="0.9" fill="#f5e5cf" />
        {/* Brows */}
        <path
          d="M 178 214 Q 188 208 200 214"
          stroke="#1a0f08"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 220 214 Q 232 208 242 214"
          stroke="#1a0f08"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        {/* Nose */}
        <path
          d="M 208 244 Q 205 268 202 278 Q 208 284 215 278 Q 213 268 212 244"
          stroke="#8a5238"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Big warm smile */}
        <path
          d="M 184 292 Q 210 316 236 292"
          stroke="#5a2a1a"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 190 298 Q 210 312 230 298 Q 210 306 190 298 Z"
          fill="#c96a4a"
          opacity="0.35"
        />
        <path
          d="M 196 300 Q 210 306 224 300"
          stroke="#f5e5cf"
          strokeWidth="1.4"
          fill="none"
        />
      </g>

      {/* Watercolor spatter */}
      <g opacity="0.55">
        <circle cx="60" cy="130" r="3" fill="#f0b93b" />
        <circle cx="72" cy="150" r="1.5" fill="#f0b93b" />
        <circle cx="352" cy="140" r="2.6" fill="#b95a34" />
        <circle cx="366" cy="160" r="1.2" fill="#b95a34" />
        <circle cx="50" cy="420" r="1.8" fill="#5a6d3f" />
      </g>
    </svg>
  );
}
