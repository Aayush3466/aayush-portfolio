// Hand-drawn watercolor portrait of Aayush in a suit with sunglasses.
// Built as layered SVG paths with a paper-grain filter and multiply blends
// to give a hand-painted, editorial feel.
export default function PortraitSuit({ className = "" }) {
  return (
    <svg
      viewBox="0 0 420 520"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Watercolor illustration of Aayush in a dark suit and sunglasses"
      role="img"
    >
      <defs>
        <filter id="paperWobble1" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="4"
          />
          <feDisplacementMap in="SourceGraphic" scale="1.6" />
        </filter>
        <filter id="watercolor1" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02"
            numOctaves="3"
            seed="7"
            result="t"
          />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="6" />
        </filter>
        <filter id="grain1">
          <feTurbulence baseFrequency="1.4" numOctaves="1" seed="9" />
          <feColorMatrix values="0 0 0 0 0.18  0 0 0 0 0.10  0 0 0 0 0.06  0 0 0 0.35 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <radialGradient id="halo1" cx="55%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#f5cfa8" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#e0a172" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#e0a172" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Watercolor halo behind the figure */}
      <g filter="url(#watercolor1)">
        <ellipse cx="210" cy="230" rx="180" ry="200" fill="url(#halo1)" />
        <ellipse
          cx="240"
          cy="180"
          rx="70"
          ry="90"
          fill="#d68a5a"
          opacity="0.22"
        />
        <ellipse
          cx="160"
          cy="310"
          rx="90"
          ry="60"
          fill="#c96a3c"
          opacity="0.14"
        />
      </g>

      {/* Wash strokes — loose brushwork */}
      <g filter="url(#watercolor1)" style={{ mixBlendMode: "multiply" }}>
        <path
          d="M 60 380 Q 210 340 360 380 L 360 500 L 60 500 Z"
          fill="#b95a34"
          opacity="0.16"
        />
      </g>

      {/* Body — dark suit, slightly wobbled outline */}
      <g filter="url(#paperWobble1)">
        <path
          d="M 100 520 
             C 110 430 130 400 175 380 
             L 190 355 L 230 355 L 245 380 
             C 290 400 310 430 320 520 Z"
          fill="#1f1712"
        />
        {/* Suit inner shadow */}
        <path
          d="M 120 520 C 130 445 148 415 190 400 L 210 400 L 230 400 
             C 272 415 290 445 300 520 Z"
          fill="#2a1f18"
          opacity="0.75"
        />
        {/* Lapels */}
        <path
          d="M 180 385 L 210 435 L 200 480 L 172 460 Z"
          fill="#120c08"
        />
        <path
          d="M 240 385 L 210 435 L 220 480 L 248 460 Z"
          fill="#120c08"
        />
        {/* Shirt collar V */}
        <path
          d="M 190 365 L 210 435 L 230 365 Z"
          fill="#f0e5cf"
        />
        <path
          d="M 195 368 L 210 415 L 225 368"
          stroke="#c9b892"
          strokeWidth="1.2"
          fill="none"
        />
        {/* Tie */}
        <path
          d="M 205 388 L 215 388 L 220 402 L 218 470 L 212 484 L 206 470 L 200 402 Z"
          fill="#151013"
        />
        <path
          d="M 205 388 L 215 388 L 218 400 L 212 406 L 207 400 Z"
          fill="#0a0608"
        />
      </g>

      {/* Neck */}
      <g filter="url(#paperWobble1)">
        <path
          d="M 195 320 L 195 372 Q 210 384 225 372 L 225 320 Z"
          fill="#c58e6a"
        />
        <path
          d="M 197 355 Q 210 366 223 355"
          stroke="#8a5a3f"
          strokeWidth="1.4"
          fill="none"
          opacity="0.55"
        />
      </g>

      {/* Head — warm skin tone */}
      <g filter="url(#paperWobble1)">
        <path
          d="M 148 220 
             C 148 155 168 122 210 122 
             C 252 122 272 155 272 220 
             C 272 275 250 322 210 328 
             C 170 322 148 275 148 220 Z"
          fill="#d69874"
        />
        {/* Cheek warmth */}
        <ellipse cx="172" cy="248" rx="18" ry="12" fill="#c96f4b" opacity="0.32" />
        <ellipse cx="250" cy="248" rx="18" ry="12" fill="#c96f4b" opacity="0.32" />
        {/* Left-side shadow */}
        <path
          d="M 148 220 C 148 155 168 122 210 122 L 210 328 C 170 322 148 275 148 220 Z"
          fill="#a06849"
          opacity="0.18"
        />
        {/* Jaw shadow */}
        <path
          d="M 170 288 Q 210 335 250 288 Q 240 315 210 322 Q 180 315 170 288 Z"
          fill="#8f5a3d"
          opacity="0.25"
        />
      </g>

      {/* Hair — spiky dark shape sitting on top of the head */}
      <g filter="url(#paperWobble1)">
        <path
          d="M 148 210
             C 145 175 155 135 175 125
             C 180 108 200 100 210 108
             C 218 100 235 105 245 122
             C 265 128 278 165 274 210
             C 268 190 260 178 250 172
             C 245 158 232 152 225 158
             C 218 148 205 148 200 158
             C 190 152 178 158 173 172
             C 162 178 154 190 148 210 Z"
          fill="#1a110a"
        />
        {/* Hair highlight tuft */}
        <path
          d="M 190 128 Q 210 118 225 130 Q 220 140 210 138 Q 200 140 190 128 Z"
          fill="#3a251a"
          opacity="0.65"
        />
        {/* Little side sideburn hints */}
        <path d="M 152 210 Q 158 232 162 245" stroke="#1a110a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 268 210 Q 262 232 258 245" stroke="#1a110a" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* Ears */}
      <g filter="url(#paperWobble1)">
        <path d="M 148 232 Q 138 246 148 268 Q 156 258 156 240 Z" fill="#c48261" />
        <path d="M 272 232 Q 282 246 272 268 Q 264 258 264 240 Z" fill="#c48261" />
      </g>

      {/* Sunglasses */}
      <g filter="url(#paperWobble1)">
        {/* Bridge */}
        <path d="M 199 218 L 221 218" stroke="#0a0608" strokeWidth="2.4" strokeLinecap="round" />
        {/* Left lens */}
        <path
          d="M 156 214 
             C 156 208 162 204 172 204 
             L 200 204 
             C 204 204 205 208 204 214
             L 200 232
             C 199 240 190 244 178 244
             C 168 244 160 238 158 228 Z"
          fill="#0a0608"
        />
        {/* Right lens */}
        <path
          d="M 264 214 
             C 264 208 258 204 248 204 
             L 220 204 
             C 216 204 215 208 216 214
             L 220 232
             C 221 240 230 244 242 244
             C 252 244 260 238 262 228 Z"
          fill="#0a0608"
        />
        {/* Frame highlight */}
        <path d="M 165 210 Q 175 207 195 208" stroke="#3a2a20" strokeWidth="1" fill="none" opacity="0.75" />
        <path d="M 225 208 Q 245 207 255 210" stroke="#3a2a20" strokeWidth="1" fill="none" opacity="0.75" />
        {/* Lens shine */}
        <path d="M 168 215 Q 175 210 188 213" stroke="#e5c9a5" strokeWidth="1.2" fill="none" opacity="0.5" />
        <path d="M 226 215 Q 233 210 246 213" stroke="#e5c9a5" strokeWidth="1.2" fill="none" opacity="0.5" />
      </g>

      {/* Nose + mouth */}
      <g filter="url(#paperWobble1)">
        <path
          d="M 208 244 Q 205 268 202 278 Q 208 284 215 278 Q 213 268 212 244"
          stroke="#8a5238"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
          opacity="0.75"
        />
        {/* Smile */}
        <path
          d="M 190 296 Q 210 306 232 296"
          stroke="#5a2a1a"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 194 298 Q 210 304 228 298"
          stroke="#c96a4a"
          strokeWidth="1"
          fill="none"
          opacity="0.5"
        />
      </g>

      {/* Grain overlay on face */}
      <g style={{ mixBlendMode: "multiply", opacity: 0.35 }}>
        <ellipse cx="210" cy="230" rx="70" ry="105" filter="url(#grain1)" fill="#d69874" />
      </g>

      {/* Loose ink sketch overlines */}
      <g
        fill="none"
        stroke="#2a1a12"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
        filter="url(#paperWobble1)"
      >
        <path d="M 152 218 Q 148 275 178 320" />
        <path d="M 268 218 Q 272 275 242 320" />
        <path d="M 195 320 Q 210 332 225 320" />
      </g>

      {/* Watercolor spatter accents */}
      <g opacity="0.5">
        <circle cx="70" cy="120" r="3" fill="#b95a34" />
        <circle cx="82" cy="140" r="1.5" fill="#b95a34" />
        <circle cx="345" cy="130" r="2.4" fill="#5a6d3f" />
        <circle cx="360" cy="150" r="1.2" fill="#5a6d3f" />
        <circle cx="40" cy="400" r="2" fill="#b95a34" />
      </g>
    </svg>
  );
}
