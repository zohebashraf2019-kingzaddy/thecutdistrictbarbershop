import { curls, rand } from "@/lib/animations";
import { HAIR, SKIN, SKIN_SHADE } from "./BeforeScene";

/**
 * Scene 02 – A Cut Above.
 * The walnut-and-brass barbershop interior plus the side view of the
 * customer in the chair. Wall layer (.cx-far) moves slower for parallax.
 */

const MIRRORS = [-180, 260, 700, 1140, 1580];
const SCONCES = [150, 590, 1030, 1470];
const PENDANTS = [480, 920, 1360];

export function ShopBackground() {
  const VP = { x: 800, y: 300 };
  const planks: string[] = [];
  for (let xb = -2600; xb <= 4200; xb += 130) {
    const k = (640 - VP.y) / (1500 - VP.y);
    const xt = VP.x + (xb - VP.x) * k;
    planks.push(`M${xt.toFixed(1)} 640 L${xb} 1500`);
  }
  const bottles = Array.from({ length: 26 }, (_, i) => {
    const x = -300 + i * 88 + rand(i) * 30;
    const h = 22 + rand(i + 9) * 22;
    const c = ["#6B3E1E", "#2F4A35", "#8A5A2B", "#3B2A20", "#B98A4A"][i % 5];
    return { x, h, c };
  });

  return (
    <g>
      <g className="cx-far" data-o="800 400">
        {/* wall */}
        <rect x="-1200" y="-2600" width="4000" height="3245" fill="url(#walnut)" />
        <rect x="-1200" y="-2600" width="4000" height="1900" fill="#140C08" />
        {Array.from({ length: 22 }, (_, i) => -1100 + i * 180).map((x) => (
          <g key={x}>
            <rect x={x} y="100" width="160" height="430" fill="none" stroke="#C99A45" strokeOpacity="0.1" strokeWidth="2" />
            <rect x={x + 12} y="112" width="136" height="406" fill="#000" opacity="0.12" />
          </g>
        ))}
        {/* crown molding */}
        <rect x="-1200" y="40" width="4000" height="14" fill="#2A1A11" />
        <rect x="-1200" y="54" width="4000" height="3" fill="#C99A45" opacity="0.35" />

        {/* pendant lights */}
        {PENDANTS.map((x) => (
          <g key={x}>
            <circle cx={x} cy="96" r="190" fill="url(#glow)" opacity="0.55" />
            <line x1={x} y1="-2600" x2={x} y2="62" stroke="#141010" strokeWidth="3" />
            <path d={`M${x - 26} 88 Q${x} 50 ${x + 26} 88 Z`} fill="#B8893C" />
            <ellipse cx={x} cy="90" rx="14" ry="6" fill="#FFE2A8" />
          </g>
        ))}

        {/* arched mirrors */}
        {MIRRORS.map((x) => (
          <g key={x}>
            <path d={`M${x} 470 L${x} 200 A110 110 0 0 1 ${x + 220} 200 L${x + 220} 470 Z`} fill="url(#mirror)" />
            <path
              d={`M${x + 30} 440 L${x + 30} 210 A80 80 0 0 1 ${x + 120} 132`}
              stroke="#F5E8D0"
              strokeOpacity="0.07"
              strokeWidth="18"
              fill="none"
            />
            <path d={`M${x} 470 L${x} 200 A110 110 0 0 1 ${x + 220} 200 L${x + 220} 470 Z`} fill="none" stroke="#B8893C" strokeWidth="9" />
            <path d={`M${x + 7} 466 L${x + 7} 200 A103 103 0 0 1 ${x + 213} 200 L${x + 213} 466`} fill="none" stroke="#6B4A1F" strokeWidth="2" />
          </g>
        ))}

        {/* sconces */}
        {SCONCES.map((x) => (
          <g key={x}>
            <circle cx={x} cy="250" r="150" fill="url(#glow)" />
            <rect x={x - 9} y="270" width="18" height="34" rx="4" fill="#9C7432" />
            <rect x={x - 7} y="214" width="14" height="52" rx="7" fill="#FFE7B5" />
            <rect x={x - 7} y="214" width="14" height="52" rx="7" fill="url(#bulb)" />
          </g>
        ))}

        {/* counter */}
        <rect x="-1200" y="548" width="4000" height="100" fill="#24160E" />
        <rect x="-1200" y="530" width="4000" height="20" fill="url(#marble)" />
        <rect x="-1200" y="548" width="4000" height="3" fill="#C99A45" opacity="0.4" />
        {bottles.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={530 - b.h} width="12" height={b.h} rx="3" fill={b.c} opacity="0.9" />
            <rect x={b.x + 3} y={524 - b.h} width="6" height="7" fill="#1a1a1a" />
            <rect x={b.x + 2} y={534 - b.h} width="2.5" height={b.h - 8} fill="#fff" opacity="0.12" />
          </g>
        ))}
        {[-600, -150, 300, 750, 1200, 1650, 2100].map((x) => (
          <rect key={x} x={x} y="566" width="170" height="64" fill="none" stroke="#C99A45" strokeOpacity="0.12" strokeWidth="2" />
        ))}
      </g>

      {/* floor */}
      <rect x="-1200" y="640" width="4000" height="900" fill="url(#floor)" />
      {planks.map((d, i) => (
        <path key={i} d={d} stroke="#000" strokeOpacity="0.22" strokeWidth="2" />
      ))}
      <rect x="-1200" y="640" width="4000" height="900" fill="url(#floorSheen)" />

      {/* gold ring rug under the chair */}
      <ellipse cx="1030" cy="830" rx="270" ry="62" fill="#000" opacity="0.28" />
      <ellipse cx="1030" cy="830" rx="270" ry="62" fill="none" stroke="#C99A45" strokeOpacity="0.55" strokeWidth="3" />
      <ellipse cx="1030" cy="830" rx="250" ry="55" fill="none" stroke="#C99A45" strokeOpacity="0.2" strokeWidth="1.5" />
    </g>
  );
}

/** Shared chrome base (footplate + column) */
export function ChairBase() {
  return (
    <g>
      <ellipse cx="1030" cy="826" rx="98" ry="19" fill="#000" opacity="0.45" />
      <ellipse cx="1030" cy="820" rx="96" ry="18" fill="url(#chromeH)" />
      <ellipse cx="1030" cy="816" rx="80" ry="12" fill="#E3E6EA" opacity="0.35" />
      <rect x="1013" y="686" width="34" height="132" fill="url(#chromeH)" />
      <rect x="1006" y="690" width="48" height="12" rx="3" fill="#8C9198" />
    </g>
  );
}

const sideCurls = [
  ...curls(1000, 318, 52, 50, 150, 338, 12, 15, 21, 51),
  ...curls(998, 314, 30, 28, 170, 330, 6, 15, 19, 77),
  { cx: 972, cy: 350, r: 14 },
  { cx: 1030, cy: 286, r: 16 },
];

export function ChairSide() {
  return (
    <g>
      <ChairBase />
      {/* seat base + hydraulic */}
      <rect x="938" y="656" width="204" height="36" rx="8" fill="url(#chromeV)" />
      <path d="M1056 700 L1100 742" stroke="#9EA3AA" strokeWidth="6" strokeLinecap="round" />
      {/* footrest */}
      <path d="M1146 650 L1214 760" stroke="url(#chromeH)" strokeWidth="12" strokeLinecap="round" />
      <rect x="1178" y="756" width="90" height="12" rx="5" fill="#B7BCC3" />
      {/* backrest (reclined) */}
      <path d="M934 640 L898 372 Q896 350 918 348 L986 348 Q1004 350 1002 372 L1012 640 Z" fill="url(#leather)" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1].map((c) => <circle key={`${r}${c}`} cx={932 + c * 36 + r * 3} cy={400 + r * 56} r="4" fill="#2E0C0C" />),
      )}
      <path d="M898 372 L934 640" stroke="#C99A45" strokeOpacity="0.5" strokeWidth="2" />
      {/* headrest */}
      <rect x="902" y="294" width="96" height="44" rx="18" fill="url(#leather)" />
      <rect x="944" y="336" width="10" height="16" fill="#A9AEB5" />
    </g>
  );
}

/** The customer, seated, side profile facing right (scene 2). */
export function CustomerSide() {
  return (
    <g>
      {/* far arm */}
      <path d="M990 440 L1012 560 L1090 566" stroke={SKIN_SHADE} strokeWidth="24" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* torso */}
      <path d="M948 618 L938 446 Q942 410 980 404 L1022 410 Q1052 420 1056 452 L1062 618 Z" fill="#59654A" />
      <path d="M1040 420 Q1056 450 1058 618 L1046 618 Q1046 470 1030 420 Z" fill="#000" opacity="0.15" />
      {/* thigh / shin / shoe */}
      <path d="M956 584 L1156 584 Q1178 590 1174 616 L1168 642 L956 642 Z" fill="#6F87A3" />
      <line x1="1150" y1="618" x2="1214" y2="742" stroke="#6F87A3" strokeWidth="46" strokeLinecap="round" />
      <path d="M1196 738 L1250 738 Q1276 744 1274 764 L1196 766 Z" fill="#F2EFE8" />
      <path d="M1194 764 L1276 764" stroke="#CFC8BB" strokeWidth="4" />
      {/* armrest (in front of body) */}
      <rect x="958" y="566" width="176" height="22" rx="11" fill="url(#leather)" />
      <rect x="1104" y="588" width="10" height="58" fill="#A9AEB5" />
      {/* near arm */}
      <path d="M996 432 L1020 548" stroke="#59654A" strokeWidth="32" strokeLinecap="round" />
      <path d="M1014 520 L1026 554 L1106 556" stroke={SKIN} strokeWidth="25" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="1112" cy="556" rx="16" ry="12" fill={SKIN} />
      {/* neck + head */}
      <rect x="986" y="356" width="32" height="56" rx="10" fill={SKIN} />
      <ellipse cx="1006" cy="328" rx="46" ry="54" fill={SKIN} />
      <path d="M1048 316 Q1066 338 1050 350 Z" fill={SKIN} />
      <path d="M1032 352 Q1046 368 1028 380 Q1008 386 990 372" fill={HAIR} opacity="0.3" />
      <ellipse cx="994" cy="334" rx="9" ry="14" fill={SKIN_SHADE} />
      <ellipse cx="1036" cy="318" rx="3.6" ry="4.4" fill="#1B120D" />
      <path d="M1026 304 Q1036 299 1046 304" stroke={HAIR} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M1036 362 Q1042 366 1046 362" stroke="#7A3E30" strokeWidth="3" fill="none" strokeLinecap="round" />
      {sideCurls.map((c, i) => (
        <g key={i}>
          <circle cx={c.cx} cy={c.cy} r={c.r} fill={HAIR} />
          <circle cx={c.cx - c.r * 0.25} cy={c.cy - c.r * 0.25} r={c.r * 0.42} fill="#3A281D" />
        </g>
      ))}
    </g>
  );
}

export const ABOVE_COPY = {
  eyebrow: "The District",
  title: ["A cut", "above."],
  body: "More than a haircut. An experience built around precision, personality and confidence.",
};
