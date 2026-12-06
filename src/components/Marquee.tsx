import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { ICONS, PixelArt } from "./Pixel";
import { SNOWFLAKE, useFestive } from "./Festive";

/** What we build, in the hero's type language: sans and pixel, alternating. */
const WORDS = ["MVPs", "AI products", "Web platforms", "Mobile apps", "Internal tools", "Launch websites"];

/**
 * A white type band between the cobalt hero and the page: what we build,
 * scrolling slowly, separated by the pixel sparkle from Services.
 */
export default function Marquee() {
  // December: snowflakes instead of sparkles between the words
  const festive = useFestive();
  const row = (
    <div className="flex shrink-0 items-center">
      {WORDS.map((w, i) => (
        <Fragment key={w}>
          <span
            className={cn(
              "whitespace-nowrap px-8 leading-none text-cobalt md:px-12",
              i % 2 === 0
                ? "text-[clamp(2.25rem,4.6vw,4rem)] font-normal tracking-[-0.03em]"
                : "font-pixel text-[clamp(2rem,4.1vw,3.6rem)] font-bold uppercase",
            )}
          >
            {w}
          </span>
          <span className={cn("shrink-0", festive ? "text-cobalt/35" : "text-cobalt/25")}>
            <PixelArt mask={festive ? SNOWFLAKE : ICONS.sparkle} tile={festive ? 4 : 2.4} variant="solid" />
          </span>
        </Fragment>
      ))}
    </div>
  );

  return (
    <div data-tone="light" className="relative overflow-hidden border-b border-line bg-white py-9 md:py-12" aria-label="What we build: MVPs, AI products, web platforms, mobile apps, internal tools and launch websites">
      <div data-anim className="flex w-max animate-marquee will-change-transform [animation-duration:55s]" aria-hidden>
        {row}
        {row}
      </div>
    </div>
  );
}
