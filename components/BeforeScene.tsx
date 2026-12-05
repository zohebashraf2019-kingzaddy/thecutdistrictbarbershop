import { curls } from "@/lib/animations";

/**
 * Scene 01 – The Before.
 * PersonFront is the customer, drawn once and reused for the reveal
 * (same face, proportions and skin – only hair, beard and outfit change).
 */

export const SKIN = "#B9805A";
export const SKIN_SHADE = "#99633F";
export const HAIR = "#22160F";

const frontCurls = [
  ...curls(200, 100, 62, 56, 186, 354, 13, 17, 24, 11),
  ...curls(200, 96, 38, 34, 196, 344, 8, 16, 21, 29),
  { cx: 200, cy: 54, r: 22 },
  { cx: 176, cy: 58, r: 18 },
  { cx: 224, cy: 58, r: 18 },
  { cx: 166, cy: 82, r: 14 },
  { cx: 190, cy: 80, r: 15 },
  { cx: 214, cy: 79, r: 14 },
  { cx: 237, cy: 84, r: 13 },
  { cx: 147, cy: 112, r: 15 },
  { cx: 253, cy: 112, r: 15 },
  { cx: 146, cy: 130, r: 11 },
  { cx: 255, cy: 131, r: 11 },
];

type Variant = "before" | "after";

export function PersonFront({ id, variant }: { id: string; variant: Variant }) {
  const after = variant === "after";
  const sleeve = after ? "#111111" : "#59654A";
  return (
    <g className={`cx-${id}-body`}>
      {/* floor shadow */}
      <ellipse cx="200" cy="868" rx="118" ry="13" fill="#000" opacity="0.13" />

      {/* LEFT ARM (viewer's left) – behind torso */}
      <g className={`cx-${id}-armL`} data-o="129 236">
        <Arm x={129} after={after} sleeve={sleeve} foreClass={`cx-${id}-foreL`} />
      </g>
      <g className={`cx-${id}-armR`} data-o="271 236">
        <Arm x={271} after={after} sleeve={sleeve} foreClass={`cx-${id}-foreR`} />
      </g>

      {/* LEGS */}
      {after ? (
        <g>
          <path d="M128 486 L272 486 L264 842 L212 842 L200 572 L188 842 L136 842 Z" fill="#141414" />
          <path d="M162 500 L162 838 M238 500 L238 838" stroke="#262626" strokeWidth="2" />
          <path d="M126 838 L192 838 Q198 858 188 866 L114 866 Q108 850 126 838 Z" fill="#0b0b0b" />
          <path d="M208 838 L274 838 Q292 850 286 866 L212 866 Q202 858 208 838 Z" fill="#0b0b0b" />
          <path d="M130 846 L176 846 M224 846 L270 846" stroke="#3a3a3a" strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M126 470 L274 470 L268 842 L212 842 L200 560 L188 842 L132 842 Z" fill="#6F87A3" />
          <path d="M126 470 L274 470 L273 486 L127 486 Z" fill="#5E7590" />
          <path d="M160 492 L170 840 M240 492 L230 840" stroke="#5E7590" strokeWidth="2" />
          <path d="M200 486 L200 560" stroke="#5E7590" strokeWidth="2" />
          <path d="M128 838 L190 838 Q196 860 186 866 L118 866 Q112 852 128 838 Z" fill="#F2EFE8" />
          <path d="M210 838 L272 838 Q288 852 282 866 L214 866 Q204 860 210 838 Z" fill="#F2EFE8" />
          <path d="M116 861 L188 861 M212 861 L284 861" stroke="#CFC8BB" strokeWidth="4" />
        </g>
      )}

      {/* NECK */}
      <rect x="182" y="160" width="36" height="58" rx="10" fill={SKIN} />
      <path d="M182 192 Q200 204 218 192 L218 214 L182 214 Z" fill={SKIN_SHADE} opacity="0.5" />

      {/* TORSO */}
      {after ? (
        <g>
          <path d="M130 222 Q140 210 172 206 L228 206 Q260 210 270 222 L284 494 Q200 510 116 494 Z" fill="#111111" />
          <path d="M176 207 L200 300 L224 207 Z" fill="#F4F1EA" />
          <path d="M184 207 L200 228 L216 207" fill="none" stroke="#D9D4C8" strokeWidth="3" />
          <path d="M176 207 L200 300 L188 314 L158 252 L170 213 Z" fill="#1E1E1E" />
          <path d="M224 207 L200 300 L212 314 L242 252 L230 213 Z" fill="#1E1E1E" />
          <path d="M236 274 L258 270 L256 280 L238 282 Z" fill="#C99A45" />
          <circle cx="200" cy="382" r="5" fill="#2a2a2a" />
          <path d="M200 312 L200 494" stroke="#1d1d1d" strokeWidth="2" />
          <path d="M268 230 L282 490 Q276 494 270 494 L258 240 Z" fill="#000" opacity="0.35" />
        </g>
      ) : (
        <g>
          <path d="M134 224 Q140 212 170 208 L230 208 Q260 212 266 224 L276 478 L124 478 Z" fill="#59654A" />
          <path d="M180 210 Q200 230 220 210" fill="none" stroke="#48523B" strokeWidth="7" strokeLinecap="round" />
          <path d="M256 228 L276 478 L256 478 L246 236 Z" fill="#000" opacity="0.14" />
          <path d="M150 300 Q170 320 160 380 M240 330 Q230 360 238 410" stroke="#4E5940" strokeWidth="3" fill="none" />
        </g>
      )}

      {/* HEAD */}
      <ellipse cx="151" cy="122" rx="9" ry="15" fill={SKIN_SHADE} />
      <ellipse cx="249" cy="122" rx="9" ry="15" fill={SKIN_SHADE} />
      <ellipse cx="200" cy="118" rx="50" ry="62" fill={SKIN} />
      <path d="M236 80 Q252 120 236 168 Q246 120 236 80 Z" fill={SKIN_SHADE} opacity="0.45" />

      {/* beard */}
      {after ? (
        <g>
          <path
            d="M151 128 C153 170 176 192 200 192 C224 192 247 170 249 128 C246 150 236 158 226 160 C214 163 186 163 174 160 C164 158 154 150 151 128 Z"
            fill={HAIR}
            opacity="0.93"
          />
          <path d="M181 151 Q200 143 219 151 Q200 158 181 151 Z" fill={HAIR} />
        </g>
      ) : (
        <path
          d="M153 132 C156 164 176 180 200 180 C224 180 244 164 247 132 C244 150 236 158 226 160 C214 163 186 163 174 160 C164 158 156 150 153 132 Z"
          fill={HAIR}
          opacity="0.26"
        />
      )}

      {/* eyes / brows / nose */}
      <g className={`cx-${id}-brows`} data-o="200 106">
        <path d="M167 106 Q181 99 193 105" stroke={HAIR} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M207 105 Q219 99 233 106" stroke={HAIR} strokeWidth="4.5" fill="none" strokeLinecap="round" />
      </g>
      <ellipse cx="181" cy="121" rx="4.6" ry="5.2" fill="#1B120D" />
      <ellipse cx="219" cy="121" rx="4.6" ry="5.2" fill="#1B120D" />
      <circle cx="182.6" cy="119.4" r="1.3" fill="#fff" opacity="0.8" />
      <circle cx="220.6" cy="119.4" r="1.3" fill="#fff" opacity="0.8" />
      <path d="M200 120 Q197 138 190 143 Q200 149 210 143" stroke={SKIN_SHADE} strokeWidth="2.6" fill="none" strokeLinecap="round" />

      {/* mouths */}
      <path
        className={`cx-${id}-smile`}
        d="M187 166 Q200 175 213 166"
        stroke="#7A3E30"
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="round"
      />
      {!after && <ellipse className={`cx-${id}-gasp`} cx="200" cy="168" rx="7" ry="9" fill="#4A2018" opacity="0" />}

      {/* HAIR */}
      {after ? (
        <g>
          <path
            d="M148 106 C146 64 170 40 202 40 C234 40 256 62 254 106 C250 92 240 84 226 80 C214 77 186 77 172 80 C160 84 152 92 148 106 Z"
            fill={HAIR}
          />
          <path d="M150 104 L152 142 L159 142 L160 96 Z" fill="url(#fadeSide)" />
          <path d="M252 104 L250 142 L243 142 L242 96 Z" fill="url(#fadeSide)" />
          <path d="M161 86 Q176 69 197 64" stroke="#D9B08C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M180 52 Q206 44 232 56 M176 62 Q204 52 238 66" stroke="#3a281d" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {frontCurls.map((c, i) => (
            <g key={i}>
              <circle cx={c.cx} cy={c.cy} r={c.r} fill={HAIR} />
              <circle cx={c.cx - c.r * 0.25} cy={c.cy - c.r * 0.25} r={c.r * 0.42} fill="#3A281D" />
            </g>
          ))}
          <path d="M150 64 Q132 52 128 34 M246 60 Q266 44 268 26 M200 34 Q204 14 214 6" stroke={HAIR} strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

function Arm({ x, after, sleeve, foreClass }: { x: number; after: boolean; sleeve: string; foreClass: string }) {
  return (
    <g>
      {after ? (
        <rect x={x - 17} y="220" width="34" height="124" rx="16" fill={sleeve} />
      ) : (
        <g>
          <rect x={x - 14} y="262" width="28" height="84" rx="14" fill={SKIN} />
          <rect x={x - 17} y="220" width="34" height="64" rx="16" fill={sleeve} />
        </g>
      )}
      <g className={foreClass} data-o={`${x} 336`}>
        {after ? (
          <g>
            <rect x={x - 15} y="328" width="30" height="100" rx="15" fill={sleeve} />
            <rect x={x - 13} y="418" width="26" height="10" rx="3" fill="#F4F1EA" />
          </g>
        ) : (
          <rect x={x - 14} y="326" width="28" height="104" rx="14" fill={SKIN} />
        )}
        <ellipse cx={x} cy="440" rx="15" ry="18" fill={SKIN} />
      </g>
    </g>
  );
}

/** Scene 01 copy */
export const BEFORE_COPY = {
  eyebrow: "Coming to Reno · 2027",
  title: ["A little off.", "A lot more you."],
  body: "Every great transformation starts somewhere. Find your confidence at The Cut District.",
};
