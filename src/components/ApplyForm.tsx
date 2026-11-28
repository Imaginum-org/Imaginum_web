import { Field, SmartForm } from "./ui/form";
import { ROLES } from "@/data/roles";

/** Used on /careers (open application) and /careers/:role. */
export default function ApplyForm({ role }: { role?: string }) {
  return (
    <SmartForm
      event="career_apply"
      subject={(d) => `Application: ${d.role || "Open application"} from ${d.name}`}
      submitLabel="Send application"
      successTitle="Application in"
      successBody="Thanks for applying! We look at every application and reply within a week, either way."
    >
      <Field label="Full name">
        <input name="name" required autoComplete="name" className="field" />
      </Field>
      <Field label="Email">
        <input name="email" type="email" required autoComplete="email" className="field" />
      </Field>
      <Field label="Role">
        <select name="role" defaultValue={role ?? "Open application"} className="field">
          <option>Open application</option>
          {ROLES.map((r) => <option key={r.slug}>{r.title}</option>)}
        </select>
      </Field>
      <Field label="College & year" hint="optional">
        <input name="college" className="field" placeholder="e.g. 2nd year, B.Tech" />
      </Field>
      <Field label="Your best work" hint="link">
        <input name="portfolio" type="url" required className="field" placeholder="https://" />
      </Field>
      <Field label="Resume" hint="Drive / Dropbox link">
        <input name="resume" type="url" required className="field" placeholder="https://" />
      </Field>
      <Field label="Why Imaginum? What have you shipped?" full>
        <textarea name="message" required rows={5} className="field resize-y" />
      </Field>
    </SmartForm>
  );
}
