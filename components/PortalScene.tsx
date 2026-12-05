/**
 * Scene 04 – Leave the Old Behind.
 * A dark portal opens under the chair; the chair + customer sink through it
 * (clipped by #sinkClip) while the barber stays put.
 */
export function Portal() {
  return (
    <g className="cx-portal" data-o="1030 830">
      <ellipse cx="1030" cy="830" rx="246" ry="60" fill="#C99A45" opacity="0.22" filter="url(#soft)" />
      <ellipse cx="1030" cy="830" rx="240" ry="58" fill="url(#portal)" />
      <ellipse cx="1030" cy="830" rx="240" ry="58" fill="none" stroke="#C99A45" strokeWidth="3" />
      <ellipse cx="1030" cy="834" rx="200" ry="44" fill="none" stroke="#C99A45" strokeOpacity="0.25" strokeWidth="1.5" />
    </g>
  );
}

/** Front lip of the portal, drawn over the sinking chair for depth. */
export function PortalLip() {
  return (
    <g className="cx-portal-lip" data-o="1030 830">
      <path d="M790 830 A240 58 0 0 0 1270 830 L1270 842 A240 58 0 0 1 790 842 Z" fill="#0a0705" opacity="0.9" />
      <path d="M790 830 A240 58 0 0 0 1270 830" fill="none" stroke="#C99A45" strokeWidth="3" />
    </g>
  );
}

export const BEHIND_COPY = {
  eyebrow: "The Change",
  title: ["Leave the", "old behind."],
  body: "A fresh cut. A fresh perspective. A better version of yourself.",
};
