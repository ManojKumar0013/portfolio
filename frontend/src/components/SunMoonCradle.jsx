import './SunMoonCradle.css';

const cloud = 'M-15 4a6 6 0 0 1 4-6 9 9 0 0 1 17-2 7 7 0 1 1 2 14H-9a6 6 0 0 1-6-6Z';

export default function SunMoonCradle() {
  return (
    <svg className="sun-moon-cradle" viewBox="0 0 360 152" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cradle-dawn" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#ffdcad" /><stop offset="1" stopColor="#fff1dd" />
        </linearGradient>
        <linearGradient id="cradle-dusk" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#222747" /><stop offset="1" stopColor="#51466f" />
        </linearGradient>
        <clipPath id="cradle-sky"><rect x="1" y="1" width="358" height="150" rx="29" /></clipPath>
      </defs>
      <g clipPath="url(#cradle-sky)">
        <rect width="360" height="152" fill="url(#cradle-dawn)" />
        <rect className="cradle-night" width="360" height="152" fill="url(#cradle-dusk)" />
        <g className="cradle-stars" fill="#fff3cc">
          <path d="m38 45 1.7 4.3L44 51l-4.3 1.7L38 57l-1.7-4.3L32 51l4.3-1.7ZM312 31l1.3 3.7L317 36l-3.7 1.3L312 41l-1.3-3.7L307 36l3.7-1.3Z" />
          <circle cx="68" cy="32" r="1.3" /><circle cx="291" cy="64" r="1.6" /><circle cx="329" cy="72" r="1" />
        </g>
        <path d="M0 125Q45 107 90 127T182 129T281 118T360 113V152H0Z" fill="#99769e" opacity=".24" />
        <path d="M0 140Q73 119 132 137T250 136T360 127V152H0Z" fill="#866791" opacity=".25" />
        <g stroke="#8f8292" strokeWidth="1.4">
          <path d="M112 25h136" strokeWidth="3" strokeLinecap="round" />
          {[149, 180, 211].map(x => <g key={x} transform={`translate(${x} 25)`}>
            <path d="M0 0v70" /><path d={cloud} transform="translate(0 71)" fill="#fff9f1" />
          </g>)}
        </g>
        <g className="cradle-sun">
          <path d="M118 25v57" stroke="#a48674" strokeWidth="1.4" />
          <g transform="translate(118 97)">
            <g fill="none" stroke="#a05121" strokeWidth="2.5" strokeLinecap="round">
              {[0, 45, 90, 135].map(angle => <path key={angle} transform={`rotate(${angle})`} d="M0-19v3M0 16v3" />)}
            </g>
            <circle r="12" fill="#ffbf48" stroke="#a85821" strokeWidth="1.5" />
            <circle cx="-3" cy="-4" r="3.5" fill="#ffdf8d" />
          </g>
        </g>
        <g className="cradle-moon">
          <path d="M242 25v60" stroke="#9f92ad" strokeWidth="1.4" />
          <path d="M246 83a15 15 0 1 0 10 23 15 15 0 0 1-10-23Z" fill="#f4e5ff" stroke="#73648a" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}
