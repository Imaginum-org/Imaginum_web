import { Words } from "./ui/motion";
import { Button } from "./ui/primitives";
import { ICONS, PixelArt } from "./Pixel";
import { SantaHatArt, useFestive } from "./Festive";

/** Closing call to action on white, with the contact pixel icon. */
export default function CtaBand({ title = "Let's *build* your product." }: { title?: string }) {
  const festive = useFestive();
  return (
    <section data-tone="light" className="dot-grid relative z-[1] -mt-10 overflow-hidden rounded-t-[36px] pb-40 pt-28 md:-mt-14 md:rounded-t-[56px] md:pb-52 md:pt-40">
      <div className="container-x relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <p className="eyebrow mb-8">Have something in mind? +</p>
          <Words text={title} className="text-[clamp(3rem,7.5vw,7rem)] font-normal leading-[0.95] tracking-[-0.035em]" />
          <p className="mt-10 max-w-md text-[17px] leading-relaxed text-muted">
            Book a free 30-minute call or send us a brief. You'll talk to the people who build it, and we reply within 24 hours.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/contact#book" variant="primary" size="lg" arrow>Book a free call</Button>
            <Button to="/contact#brief" variant="outline" size="lg">Send a brief</Button>
          </div>
        </div>
        <div className="hidden justify-self-end text-cobalt lg:block">
          <div data-anim className="relative animate-floaty will-change-transform [animation-duration:9s]">
            {festive && <SantaHatArt tile={16} rounded onLight className="absolute -left-5 -top-[62px] z-[1] -rotate-[12deg]" />}
            <PixelArt mask={ICONS.chat} tile={22} />
          </div>
        </div>
      </div>
    </section>
  );
}
