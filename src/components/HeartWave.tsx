import { useId } from 'react';

// One 720px tile: a soft swell with a heartbeat in it. Starts and ends at the same height and slope, so it repeats cleanly.
const FRONT = 'M0 96 C 60 96, 110 78, 170 78 S 250 92, 290 92 Q 304 78, 318 92 L 334 92 L 342 100 L 358 24 L 374 126 L 384 92 L 402 92 Q 420 70, 438 92 C 500 92, 540 108, 600 108 S 680 96, 720 96';
const BACK = 'M0 84 C 70 84, 100 104, 160 104 L 176 104 L 184 112 L 198 48 L 214 130 L 224 104 L 240 104 Q 256 86, 272 104 C 350 104, 400 62, 480 62 S 640 84, 720 84';
const FILL = ' L 720 150 L 0 150 Z';

/** Moving heartbeat line over a soft wave, at the bottom of a coloured section. */
export function HeartWave() {
  const id = 'hw' + useId().replace(/:/g, '');
  return (
    <div className="heart-wave" aria-hidden="true">
      <svg className="back">
        <defs>
          <pattern id={id + 'b'} width="720" height="150" patternUnits="userSpaceOnUse">
            <path d={BACK + FILL} fill="#0F8B8D" opacity=".28" />
          </pattern>
        </defs>
        <rect width="100%" height="150" fill={`url(#${id}b)`} />
      </svg>
      <svg>
        <defs>
          <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1BB3B0" stopOpacity=".6" />
            <stop offset="1" stopColor="#0F8B8D" stopOpacity=".3" />
          </linearGradient>
          <pattern id={id + 'f'} width="720" height="150" patternUnits="userSpaceOnUse">
            <path d={FRONT + FILL} fill={`url(#${id}g)`} />
            <path d={FRONT} fill="none" stroke="#7FE3DE" strokeWidth="2.5" strokeLinejoin="round" />
          </pattern>
        </defs>
        <rect width="100%" height="150" fill={`url(#${id}f)`} />
      </svg>
    </div>
  );
}
