import { PersonFront } from "./BeforeScene";

/**
 * Scene 05 – The Reveal.
 * Same customer (same face, skin and proportions as Scene 01) –
 * clean fade, sculpted beard, black suit.
 */
export function RevealPerson() {
  return (
    <g className="cx-p5" data-o="1085 820">
      <g transform="translate(905 40) scale(0.9)">
        <PersonFront id="p5" variant="after" />
      </g>
    </g>
  );
}

export const REVEAL_COPY = {
  eyebrow: "The Reveal",
  title: ["Same you.", "Sharper."],
  body: "Walk in as yourself. Walk out elevated.",
};
