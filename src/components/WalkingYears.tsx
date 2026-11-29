import { useEffect, useRef, useState } from 'react';

// The New Year animation: the old year's numbers walk off to the left, the last
// digit dawdles looking back at the new year, notices the others have gone and
// runs to catch up, then the new year walks on and waves.
// Drawn in SVG; the movement uses SVG's own animation (SMIL), so it needs no
// extra libraries. Anyone whose device asks for reduced motion sees the new year
// standing and smiling, without the walking.

type Props = { oldYear: number; newYear: number; playKey: number };

const SPACING = 132;
const START_X = 404; // centre of the first digit, so the four digits sit in the middle of the 1200-wide scene
const BASELINE = 300;

function Digit({
  ch,
  x,
  colour,
  look,
  children,
  legs,
  rightArm,
}: {
  ch: string;
  x: number;
  colour: string;
  look: React.ReactNode;
  children?: React.ReactNode;
  legs: React.ReactNode;
  rightArm?: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x} 0)`}>
      {legs}
      {/* left arm */}
      <g transform="translate(-46 232)">
        <line x1="0" y1="0" x2="-20" y2="34" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <circle cx="-20" cy="36" r="8" fill="#fff" />
      </g>
      {/* right arm (the 7 swaps this for a waving one) */}
      {rightArm ?? (
        <g transform="translate(46 232)">
          <line x1="0" y1="0" x2="20" y2="34" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          <circle cx="20" cy="36" r="8" fill="#fff" />
        </g>
      )}
      <text
        x="0"
        y={BASELINE}
        textAnchor="middle"
        fontFamily="'DM Sans', sans-serif"
        fontWeight={700}
        fontSize="200"
        fill={colour}
        stroke="#0b2233"
        strokeWidth="5"
        paintOrder="stroke"
      >
        {ch}
      </text>
      {/* eyes */}
      <g transform="translate(0 196)">
        <circle cx="-17" cy="0" r="15" fill="#fff" stroke="#0b2233" strokeWidth="3" />
        <circle cx="17" cy="0" r="15" fill="#fff" stroke="#0b2233" strokeWidth="3" />
        {look}
      </g>
      {children}
    </g>
  );
}

// Two legs that swing while walking. Each entry in `walks` is [from, to, step]:
// swing between `from` and `to` seconds, one step every `step` seconds.
function Legs({ walks = [] }: { walks?: [number, number, number][] }) {
  const leg = (hip: number, phase: string) => (
    <g transform={`translate(${hip} ${BASELINE - 4})`}>
      <g>
        {walks.map(([from, to, step]) => (
          <animateTransform
            key={from}
            attributeName="transform"
            type="rotate"
            values={phase}
            dur={`${step}s`}
            begin={`${from}s`}
            end={`${to}s`}
            repeatCount="indefinite"
          />
        ))}
        <line x1="0" y1="0" x2="0" y2="46" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="-7" cy="50" rx="14" ry="7" fill="#fff" />
      </g>
    </g>
  );
  return (
    <>
      {leg(-20, '22;-22;22')}
      {leg(20, '-22;22;-22')}
    </>
  );
}

// Pupils looking one way (dx), optionally switching to another at `at` seconds
function Pupils({ dx, switchTo, at }: { dx: number; switchTo?: number; at?: number }) {
  return (
    <g transform={`translate(${dx} 2)`}>
      {switchTo !== undefined && at !== undefined && (
        <animateTransform attributeName="transform" type="translate" from={`${dx} 2`} to={`${switchTo} 2`} begin={`${at}s`} dur="0.15s" fill="freeze" />
      )}
      <circle cx="-17" cy="0" r="6.5" fill="#0b2233" />
      <circle cx="17" cy="0" r="6.5" fill="#0b2233" />
    </g>
  );
}

export default function WalkingYears({ oldYear, newYear, playKey }: Props) {
  const [still, setStill] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  // Start the animation from the beginning whenever it appears (or "Play again" is pressed)
  useEffect(() => {
    svgRef.current?.setCurrentTime(0);
    svgRef.current?.unpauseAnimations();
  }, [playKey, still]);

  const oldDigits = String(oldYear).split('');
  const newDigits = String(newYear).split('');
  const lastOld = oldDigits.length - 1;
  const lastNew = newDigits.length - 1;
  const gold = '#f6d58b';
  const blue = '#a8dfed';

  // Reduced motion: just the new year, smiling, no walking
  if (still) {
    return (
      <svg className="walking-years" viewBox="0 0 1200 380" role="img" aria-label={`The number ${newYear} with a smiling face, waving hello`}>
        {newDigits.map((d, i) => (
          <Digit key={i} ch={d} x={START_X + i * SPACING} colour={gold} look={<Pupils dx={0} />} legs={<Legs />} />
        ))}
      </svg>
    );
  }

  return (
    <svg
      key={playKey}
      ref={svgRef}
      className="walking-years"
      viewBox="0 0 1200 380"
      role="img"
      aria-label={`Cartoon numbers: ${oldYear} walks off to the left, its last digit looking back and then running to catch up, while ${newYear} walks on and waves hello`}
    >
      {/* ── The old year: first digits walk steadily off the left ── */}
      <g>
        <animateTransform attributeName="transform" type="translate" from="0 0" to="-1150 0" begin="0.3s" dur="7.5s" fill="freeze" />
        {oldDigits.slice(0, lastOld).map((d, i) => (
          <Digit key={i} ch={d} x={START_X + i * SPACING} colour={blue} look={<Pupils dx={-6} />} legs={<Legs walks={[[0.3, 7.8, 0.6]]} />} />
        ))}
      </g>

      {/* ── The old year's last digit: dawdles, looking back at the new year, then notices and runs ── */}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0 0; -150 0; -150 0; -150 -26; -150 0; -1250 0"
          keyTimes="0; 0.42; 0.5; 0.54; 0.58; 1"
          begin="0.3s"
          dur="8s"
          fill="freeze"
        />
        <Digit
          ch={oldDigits[lastOld]}
          x={START_X + lastOld * SPACING}
          colour={blue}
          look={<Pupils dx={6} switchTo={-6} at={4.3} />}
          legs={<Legs walks={[[0.3, 3.66, 0.9], [4.94, 8.3, 0.28]]} />}
        >
          {/* "!" when it realises it's been left behind */}
          <text x="0" y="132" textAnchor="middle" fontFamily="'DM Sans', sans-serif" fontWeight={700} fontSize="64" fill={gold} opacity="0">
            !
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.8;1" begin="4.3s" dur="1.6s" fill="freeze" />
          </text>
        </Digit>
      </g>

      {/* ── The new year walks on from the right, then the last digit waves ── */}
      <g transform="translate(1000 0)">
        <animateTransform attributeName="transform" type="translate" from="1000 0" to="0 0" begin="1.5s" dur="7.5s" fill="freeze" />
        {newDigits.map((d, i) => (
          <Digit
            key={i}
            ch={d}
            x={START_X + i * SPACING}
            colour={gold}
            look={<Pupils dx={-6} switchTo={0} at={9} />}
            legs={<Legs walks={[[1.5, 9, 0.6]]} />}
            rightArm={
              i === lastNew ? (
                <g transform="translate(46 232)">
                  <g>
                    <animateTransform attributeName="transform" type="rotate" values="0;-150;-120;-150;-120;-150" keyTimes="0;0.2;0.4;0.6;0.8;1" begin="9.2s" dur="2s" fill="freeze" />
                    <animateTransform attributeName="transform" type="rotate" values="-150;-120;-150" begin="11.2s" dur="0.8s" repeatCount="indefinite" />
                    <line x1="0" y1="0" x2="20" y2="34" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
                    <circle cx="20" cy="36" r="9" fill="#fff" />
                  </g>
                </g>
              ) : undefined
            }
          >
            {i === lastNew && (
              <g opacity="0" transform="translate(70 92)">
                <animate attributeName="opacity" from="0" to="1" begin="9.4s" dur="0.3s" fill="freeze" />
                <rect x="0" y="0" width="118" height="54" rx="27" fill="#fff" />
                <path d="M18 50 L8 72 L38 52 Z" fill="#fff" />
                <text x="59" y="37" textAnchor="middle" fontFamily="'DM Sans', sans-serif" fontWeight={700} fontSize="26" fill="#0b2233">Hello!</text>
              </g>
            )}
          </Digit>
        ))}
      </g>
    </svg>
  );
}
