import { curls, rand } from "@/lib/animations";
import { HAIR, SKIN, SKIN_SHADE } from "./BeforeScene";
import { ChairBase } from "./BarberShopScene";

/**
 * Scene 03 – The Finer Details.
 * Chair turned away from camera: the barber fades the back of the head
 * from the neckline up while the curls fall away.
 */

/** Curls on the back of the head – sorted bottom→top so the fade climbs. */
export const BACK_CURLS = [
  ...curls(1030, 298, 54, 56, 140, 400, 18, 16, 23, 101),
  ...curls(1030, 290, 32, 34, 150, 390, 10, 16, 21, 131),
  { cx: 1030, cy: 286, r: 24 },
  { cx: 1012, cy: 262, r: 18 },
  { cx: 1050, cy: 262, r: 18 },
].sort((a, b) => b.cy - a.cy);

export const PARTICLES = Array.from({ length: 34 }, (_, i) => ({
  x: 985 + rand(i + 300) * 100,
  y: 250 + rand(i + 400) * 100,
  rot: rand(i + 500) * 180,
  drift: (rand(i + 600) - 0.5) * 120,
  len: 6 + rand(i + 700) * 8,
}));

export function CustomerBack({ uid = "" }: { uid?: string }) {
  return (
    <g>
      <ChairBase />
      {/* chair arms */}
      <rect x="896" y="566" width="40" height="22" rx="11" fill="url(#leather)" />
      <rect x="1124" y="566" width="40" height="22" rx="11" fill="url(#leather)" />
      <rect x="906" y="588" width="10" height="70" fill="#A9AEB5" />
      <rect x="1144" y="588" width="10" height="70" fill="#A9AEB5" />
      <rect x="926" y="640" width="208" height="40" rx="10" fill="url(#chromeV)" />

      {/* cape / shoulders */}
      <path d="M896 660 Q890 476 960 428 Q1030 398 1100 428 Q1170 476 1164 660 Z" fill="#121212" />
      <path d="M960 428 Q1030 398 1100 428" stroke="#2a2a2a" strokeWidth="3" fill="none" />
      {/* neck + neck strip */}
      <rect x="1012" y="330" width="36" height="76" rx="12" fill={SKIN} />
      <path d="M1004 400 Q1030 410 1056 400 L1058 414 Q1030 424 1002 414 Z" fill="#F4F1EA" />

      {/* head from behind */}
      <ellipse cx="980" cy="306" rx="9" ry="15" fill={SKIN_SHADE} />
      <ellipse cx="1080" cy="306" rx="9" ry="15" fill={SKIN_SHADE} />
      <ellipse cx="1030" cy="294" rx="50" ry="60" fill={SKIN} />

      {/* the fade (revealed bottom → top) */}
      <g clipPath={`url(#fadeReveal${uid})`}>
        <g clipPath={`url(#headClip${uid})`}>
          <rect x="976" y="278" width="108" height="80" fill="url(#fadeBack)" />
        </g>
        <path
          className="cx-fadetop"
          d="M980 300 C978 250 1002 234 1030 234 C1058 234 1082 250 1080 300 C1070 290 1050 284 1030 284 C1010 284 990 290 980 300 Z"
          fill={HAIR}
        />
        <path d="M998 262 Q1030 246 1062 262 M994 276 Q1030 262 1066 276" stroke="#3a281d" strokeWidth="2.2" fill="none" />
        <path d="M1004 352 L1056 352" stroke={SKIN_SHADE} strokeWidth="1.5" opacity="0.6" />
      </g>

      {/* messy curls that fall away */}
      {BACK_CURLS.map((c, i) => (
        <g key={i} className={`cx-bc cx-bc-${i}`} data-o={`${c.cx} ${c.cy}`}>
          <circle cx={c.cx} cy={c.cy} r={c.r} fill={HAIR} />
          <circle cx={c.cx - c.r * 0.25} cy={c.cy - c.r * 0.25} r={c.r * 0.42} fill="#3A281D" />
        </g>
      ))}

      {/* backrest (in front of customer – we see the chair back) */}
      <rect x="932" y="402" width="196" height="262" rx="36" fill="url(#leather)" />
      <rect x="944" y="414" width="172" height="238" rx="28" fill="none" stroke="#2E0C0C" strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1, 2, 3].map((c) => <circle key={`${r}-${c}`} cx={966 + c * 42} cy={446 + r * 46} r="4.2" fill="#2E0C0C" />),
      )}
      <rect x="932" y="402" width="196" height="262" rx="36" fill="none" stroke="#C99A45" strokeOpacity="0.45" strokeWidth="2.5" />
    </g>
  );
}

export function Barber() {
  const SK = "#9E6744";
  return (
    <g>
      {/* far arm */}
      <path d="M1330 392 L1342 520" stroke="#161616" strokeWidth="30" strokeLinecap="round" />
      <path d="M1342 512 L1344 566" stroke={SK} strokeWidth="24" strokeLinecap="round" />
      {/* legs + shoes */}
      <path d="M1246 600 L1296 600 L1292 822 L1258 822 Z" fill="#1A1A1A" />
      <path d="M1296 600 L1340 600 L1336 822 L1300 822 Z" fill="#161616" />
      <path d="M1232 820 L1294 820 L1294 836 L1226 836 Q1224 826 1232 820 Z" fill="#0a0a0a" />
      <path d="M1278 820 L1338 820 L1338 836 L1272 836 Q1270 826 1278 820 Z" fill="#0a0a0a" />
      {/* torso */}
      <path d="M1236 362 Q1290 338 1346 362 L1352 612 L1230 612 Z" fill="#161616" />
      {/* apron */}
      <path d="M1226 430 L1302 430 L1308 700 L1230 700 Z" fill="#3B2A20" />
      <path d="M1226 430 L1302 430 L1308 700 L1230 700 Z" fill="none" stroke="#C99A45" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="5 5" />
      <path d="M1240 430 L1262 366 M1296 430 L1300 370" stroke="#3B2A20" strokeWidth="6" />
      <circle cx="1240" cy="436" r="3.5" fill="#C99A45" />
      <circle cx="1296" cy="436" r="3.5" fill="#C99A45" />
      <rect x="1244" y="520" width="44" height="40" rx="4" fill="#2E2018" />
      <path d="M1252 520 L1256 500 M1270 520 L1274 494" stroke="#C9CDD2" strokeWidth="3" strokeLinecap="round" />

      {/* head */}
      <g className="cx-barber-head" data-o="1290 320">
        <rect x="1272" y="296" width="34" height="56" rx="10" fill={SK} />
        <ellipse cx="1290" cy="264" rx="40" ry="48" fill={SK} />
        <path d="M1252 256 Q1236 276 1253 284 Z" fill={SK} />
        <ellipse cx="1302" cy="270" rx="8" ry="13" fill="#85543A" />
        <path
          d="M1248 280 C1248 310 1266 322 1288 320 C1308 318 1322 300 1324 278 L1308 280 C1302 294 1284 298 1268 292 Z"
          fill={HAIR}
        />
        <path d="M1250 282 Q1260 278 1270 284" stroke={HAIR} strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="1264" cy="256" rx="3.4" ry="4" fill="#1B120D" />
        <path d="M1256 244 Q1266 239 1276 244" stroke={HAIR} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path
          d="M1250 246 C1248 212 1270 202 1296 204 C1318 206 1332 222 1330 256 C1324 246 1314 238 1300 236 C1282 234 1262 238 1250 246 Z"
          fill={HAIR}
        />
        <rect x="1298" y="234" width="32" height="40" fill="url(#fadeSide)" />
        <path d="M1258 228 Q1284 212 1316 220" stroke="#D9B08C" strokeWidth="1.8" fill="none" opacity="0.8" />
      </g>

      {/* working arm with clippers */}
      <g className="cx-barber-arm" data-o="1262 384">
        <path d="M1262 384 L1196 424" stroke="#161616" strokeWidth="30" strokeLinecap="round" />
        <path d="M1196 424 L1118 346" stroke={SK} strokeWidth="24" strokeLinecap="round" />
        <rect x="1056" y="330" width="56" height="22" rx="8" fill="#1A1A1A" />
        <rect x="1060" y="336" width="40" height="4" rx="2" fill="#C99A45" />
        <rect x="1046" y="331" width="12" height="20" rx="2" fill="#D4D8DD" />
        <circle cx="1116" cy="342" r="15" fill={SK} />
      </g>
    </g>
  );
}

export function HairParticles() {
  return (
    <g>
      {PARTICLES.map((p, i) => (
        <g key={i} className={`cx-pt cx-pt-${i}`} data-o={`${p.x} ${p.y}`} opacity="0">
          <path d={`M${p.x} ${p.y} q3 ${-p.len / 2} 0 ${-p.len}`} stroke={HAIR} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

export const DETAILS_COPY = {
  eyebrow: "The Craft",
  title: ["The finer", "details."],
  body: "Precision in every fade. Intention in every detail. Craftsmanship in every cut.",
};
