import { Button, Seo } from "@/components/ui/primitives";
import { Words } from "@/components/ui/motion";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page doesn't exist." noindex />
      <section data-tone="cobalt" className="dot-grid">
        <div className="container-x flex min-h-[90svh] flex-col justify-center pt-28">
          <p className="eyebrow">Error 404 +</p>
          <Words as="h1" text="*404* Not shipped." className="mt-6 text-[clamp(3.5rem,11vw,9rem)] leading-[0.9] tracking-[-0.035em]" />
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
