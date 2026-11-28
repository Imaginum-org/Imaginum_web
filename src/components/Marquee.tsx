import { Fragment } from "react";

const ITEMS = ["Unideals", "Glyph", "iFlow", "CSED VIT", "Your product next"];

export default function Marquee() {
  return (
    <div data-tone="deep" className="group overflow-hidden border-y border-line py-7">
      <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
            {[...ITEMS, ...ITEMS].map((t, i) => (
              <Fragment key={i}>
                <span className="whitespace-nowrap px-8 text-[clamp(1.75rem,3.5vw,3rem)] font-normal tracking-tight text-white/90">{t}</span>
                <span className="font-pixel text-2xl text-accent">✦</span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
