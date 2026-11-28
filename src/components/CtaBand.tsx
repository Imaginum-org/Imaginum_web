import { Magnetic, Words } from "./ui/motion";
import { Button } from "./ui/primitives";
import { FloatingKeys, FloatingPixel, type FloatKey } from "./Decor";

const KEYS: FloatKey[] = [
  { label: "L", x: 70, y: 14, size: 66, rotate: -8, tone: "blue", hideOnMobile: true },
  { label: "E", x: 79, y: 6, size: 58, rotate: 6, tone: "white", hideOnMobile: true },
  { label: "T", x: 87, y: 17, size: 70, rotate: -4, tone: "blue", hideOnMobile: true },
  { label: "S", x: 82, y: 32, size: 56, rotate: 12, tone: "white", hideOnMobile: true },
];

/** Closing call to action on a white section with oversized type and keycaps. */
export default function CtaBand({ title = "Let's *build* your product." }: { title?: string }) {
  return (
    <section data-tone="light" className="dot-grid relative z-[1] -mt-10 overflow-hidden rounded-t-[36px] py-24 md:-mt-14 md:rounded-t-[56px] md:py-36">
      <FloatingKeys keys={KEYS} className="inset-0 hidden lg:block" />
      <FloatingPixel name="cursor" size={44} className="bottom-24 right-[8%] hidden text-cobalt lg:block" speed={40} />
      <div className="container-x relative">
        <p className="eyebrow mb-8">Have something in mind? +</p>
        <Words text={title} className="max-w-4xl text-[clamp(3rem,8vw,7.5rem)] font-normal leading-[0.95] tracking-[-0.035em]" />
        <div className="mt-12 flex flex-col gap-10 border-t border-line pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-[17px] leading-relaxed text-muted">
            Book a free 30-minute call or send us a brief. You'll talk to a founder, and we reply within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4">
            <Magnetic>
              <Button to="/contact#book" variant="primary" size="lg" arrow legend="↵">Book a free call</Button>
            </Magnetic>
            <Button to="/contact#brief" variant="outline" size="lg">Send a brief</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
