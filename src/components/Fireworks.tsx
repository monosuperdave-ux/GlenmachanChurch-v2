// Gentle fireworks for the New Year banner: bursts of sparks in the sky on either
// side of the heading, each repeating at its own pace. Drawn in SVG. Hidden for
// anyone whose device asks for reduced motion (see .fireworks in pages.css).

type Burst = { x: number; y: number; colour: string; size: number; delay: number; every: number };

const bursts: Burst[] = [
  { x: 160, y: 190, colour: '#f6d58b', size: 110, delay: 0.4, every: 3.6 },
  { x: 310, y: 320, colour: '#a8dfed', size: 80, delay: 1.9, every: 4.2 },
  { x: 1040, y: 170, colour: '#ffffff', size: 100, delay: 1.1, every: 3.9 },
  { x: 920, y: 300, colour: '#f3981c', size: 78, delay: 2.7, every: 4.6 },
  { x: 1120, y: 320, colour: '#f6d58b', size: 70, delay: 3.4, every: 5.1 },
  { x: 90, y: 330, colour: '#ffffff', size: 64, delay: 2.2, every: 5.4 },
];

const SPARKS = 18;

export default function Fireworks() {
  return (
    <svg className="fireworks" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id="spark-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {bursts.map((b, i) => {
        const begin = `${b.delay}s`;
        const dur = `${b.every}s`;
        return (
          <g key={i} transform={`translate(${b.x} ${b.y})`}>
            {/* the flash in the middle */}
            <circle r="0" fill={b.colour} opacity="0">
              <animate attributeName="r" values={`0;${b.size * 0.18};0;0`} keyTimes="0;0.06;0.2;1" dur={dur} begin={begin} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;0.9;0;0" keyTimes="0;0.06;0.2;1" dur={dur} begin={begin} repeatCount="indefinite" />
            </circle>
            {Array.from({ length: SPARKS }, (_, s) => {
              const angle = (s / SPARKS) * Math.PI * 2;
              const dx = Math.cos(angle) * b.size;
              const dy = Math.sin(angle) * b.size + b.size * 0.25; // a little droop, like gravity
              return (
                <line key={s} x1="0" y1="0" x2="0" y2="0" stroke={b.colour} strokeWidth="3.5" strokeLinecap="round" opacity="0" filter="url(#spark-glow)">
                  {/* the head of each spark flies out first, and its tail follows, so it leaves a short trail */}
                  <animate attributeName="x2" values={`0;${dx * 0.85};${dx};${dx}`} keyTimes="0;0.3;0.45;1" dur={dur} begin={begin} repeatCount="indefinite" />
                  <animate attributeName="y2" values={`0;${dy * 0.7};${dy};${dy}`} keyTimes="0;0.3;0.45;1" dur={dur} begin={begin} repeatCount="indefinite" />
                  <animate attributeName="x1" values={`0;${dx * 0.45};${dx * 0.92};${dx * 0.92}`} keyTimes="0;0.3;0.45;1" dur={dur} begin={begin} repeatCount="indefinite" />
                  <animate attributeName="y1" values={`0;${dy * 0.35};${dy * 0.9};${dy * 0.9}`} keyTimes="0;0.3;0.45;1" dur={dur} begin={begin} repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0;1;0.8;0;0" keyTimes="0;0.04;0.3;0.45;1" dur={dur} begin={begin} repeatCount="indefinite" />
                </line>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
