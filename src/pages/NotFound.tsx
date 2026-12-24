import { Button, Seo } from "@/components/ui/primitives";
import { Words } from "@/components/ui/motion";
import Keypad from "@/components/Keypad";
import { PixelSnow } from "@/components/Festive";
import { LOST_PAD } from "@/data/pads";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page doesn't exist." noindex />
      <section data-tone="cobalt" data-anim className="dot-grid relative overflow-hidden">
        <PixelSnow />
        <Keypad keys={LOST_PAD} cols={3} title="404" className="absolute right-[max(40px,calc((100vw-1360px)/2+40px))] top-[14svh] hidden w-[min(38vw,480px)] lg:block" />
        <div className="container-x relative flex min-h-[90svh] flex-col justify-center pt-28">
          <p className="eyebrow">Error 404 +</p>
          <Words as="h1" text="*Not* shipped." className="mt-6 text-[clamp(3.5rem,9vw,8rem)] lg:max-w-[640px] leading-[0.9] tracking-[-0.035em]" />
          <p className="mt-6 max-w-md text-[18px] text-muted">This page doesn't exist, or we haven't built it yet.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/" variant="light" size="lg" arrow>Back home</Button>
            <Button to="/work" variant="outline" size="lg">See our work</Button>
          </div>
        </div>
      </section>
    </>
  );
}
