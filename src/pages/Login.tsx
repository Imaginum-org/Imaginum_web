import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { motion, useAnimationControls } from "framer-motion";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { ICONS, PixelArt } from "@/components/Pixel";
import Voxels from "@/components/Voxels";
import { PixelSnow } from "@/components/Festive";
import { LOGIN } from "@/data/voxels";
import { Reveal, Words } from "@/components/ui/motion";
import { Field } from "@/components/ui/form";
import { toast } from "@/components/ui/toast";
import { Seo } from "@/components/ui/primitives";
import { login, useAccount } from "@/lib/auth";

export default function Login() {
  const account = useAccount();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get("next")?.startsWith("/portal") ? params.get("next")! : "/portal";
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const shake = useAnimationControls();

  if (account) return <Navigate to={next} replace />;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      if (await login(String(form.get("username") ?? ""), String(form.get("password") ?? ""))) {
        navigate(next, { replace: true });
        return;
      }
    } catch {
      setError("We couldn't check your login just now. Try again in a minute.");
      return;
    } finally {
      setBusy(false);
    }
    setError("Wrong username or password.");
    shake.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.4 } });
    toast({ title: "Access denied", body: "That username and password don't match. Check with your Imaginum contact.", icon: "lock" });
  }

  return (
    <>
      <Seo title="Client login" description="Client portal login for Imaginum clients and team." noindex />

      <section data-tone="cobalt" data-anim className="dot-grid relative flex min-h-[100svh] items-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-56 -top-10 size-[900px] bg-[radial-gradient(closest-side,rgba(58,85,255,0.42),transparent)]" />
        <PixelSnow />
        <div className="container-x relative grid grid-cols-1 items-center gap-14 pb-24 pt-36 lg:grid-cols-[1fr_460px] lg:gap-24">
          <div>
            <Reveal y={10}>
              <p className="eyebrow mb-8">Client portal +</p>
            </Reveal>
            <Words as="h1" text="Your project, *live.*" className="text-[clamp(3rem,7vw,6rem)] font-normal leading-[0.95] tracking-[-0.035em]" />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-[18px] leading-relaxed text-muted">
                Milestones, weekly updates and every link you need, in one place. Log in with the details your Imaginum contact shared with you.
              </p>
            </Reveal>
            <Voxels models={LOGIN} title="Client portal" className="mt-10 hidden w-[min(300px,38svh)] lg:block" />
          </div>

          <Reveal delay={0.15}>
            <motion.form
              animate={shake}
              onSubmit={onSubmit}
              data-tone="light"
              className="rounded-[28px] bg-white p-7 shadow-[0_40px_100px_-40px_rgba(3,8,69,0.8)] md:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="key key-blue grid size-12 place-items-center">
                  <span className="relative">
                    <PixelArt mask={ICONS.lock} tile={2.6} variant="solid" />
                  </span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Secure area</span>
              </div>
              <h2 className="mt-8 text-[30px] font-medium tracking-tight">Client login</h2>
              <p className="mt-2 text-[15px] text-muted">For clients and the Imaginum team.</p>

              <div className="mt-8 space-y-5">
                <Field label="Username">
                  <input name="username" required autoComplete="username" autoCapitalize="none" spellCheck={false} className="field" aria-invalid={!!error} />
                </Field>
                <Field label="Password">
                  <div className="relative">
                    <input name="password" type={show ? "text" : "password"} required autoComplete="current-password" className="field pr-14" aria-invalid={!!error} />
                    <span className="absolute inset-y-0 right-2 flex items-center">
                      <button
                        type="button"
                        onClick={() => setShow((s) => !s)}
                        className="key key-white grid size-9 place-items-center !rounded-[9px] text-cobalt"
                        aria-label={show ? "Hide password" : "Show password"}
                      >
                        {show ? <EyeOff className="relative size-4" /> : <Eye className="relative size-4" />}
                      </button>
                    </span>
                  </div>
                </Field>
              </div>

              {error && <p role="alert" className="mt-4 font-mono text-[12px] text-red-600">{error}</p>}

              <button type="submit" disabled={busy} className="key key-blue mt-8 inline-flex h-14 w-full items-center justify-center gap-2 text-[16px] font-medium disabled:opacity-60">
                <span className="key-legend">↵</span>
                {busy ? <Loader2 className="relative size-4 animate-spin" /> : <span className="relative">Log in</span>}
              </button>

              <p className="mt-6 text-center text-[14px] text-muted">
                Not working with us yet?{" "}
                <Link to="/contact" className="text-fg underline underline-offset-4">
                  Start a project
                </Link>
              </p>
            </motion.form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
