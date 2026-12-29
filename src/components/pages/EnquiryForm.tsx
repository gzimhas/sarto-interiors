"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import type { ContactFields } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { site } from "@/content/site";
import { tourText } from "@/content/tour";
import { href } from "@/lib/routes";
import { forget, KEPT_EVENT, TOUR_KEY, VARIANT_KEY } from "@/lib/selection";

type Path = "private" | "professional" | "developer";
type Status = "idle" | "sending" | "sent" | "error";

const PATHS: Path[] = ["private", "professional", "developer"];
/** Product pages pass ?topic=<expertise key>; it preselects the project type. */
const TOPICS = ["kitchens", "wardrobes", "bathrooms", "interiors"] as const;

/** ?need=<key> preselects what the enquiry is about; order as in f.needs. */
const NEEDS = ["furniture", "outfit", "concept", "open"];

export function EnquiryForm({ locale, f, rooms }: { locale: Locale; f: ContactFields; rooms: Record<string, string> }) {
  const params = useSearchParams();
  const fromQuery = params.get("path");
  const initial: Path = PATHS.includes(fromQuery as Path) ? (fromQuery as Path) : "private";
  const [path, setPath] = useState<Path>(initial);
  const showroom = params.get("type") === "showroom";
  const topicIndex = TOPICS.indexOf(params.get("topic") as (typeof TOPICS)[number]);
  /* Kept apart, so switching roles neither invents nor loses a choice. */
  const [projectType, setProjectType] = useState(topicIndex >= 0 ? f.projectTypes[topicIndex] : "");
  const [objectType, setObjectType] = useState("");
  const [need, setNeed] = useState(f.needs[NEEDS.indexOf(params.get("need") ?? "")] ?? "");
  /* ?variant=a|b comes from the comparison on the developers' page. */
  const variant = ["a", "b"].indexOf(params.get("variant") ?? "");
  const [status, setStatus] = useState<Status>("idle");
  /* ?keep=<zone ids> comes from the showroom tour; unknown ids are ignored. */
  const keptRooms = (params.get("keep") ?? "").split(",").filter((k) => Object.hasOwn(rooms, k)).map((k) => rooms[k]);
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;

  /** The address follows the visible role; no personal data goes into it. */
  function choosePath(p: Path) {
    setPath(p);
    const q = new URLSearchParams(window.location.search);
    q.set("path", p);
    const key = TOPICS[f.projectTypes.indexOf(projectType)];
    if (p !== "developer" && key) q.set("topic", key);
    else q.delete("topic");
    window.history.replaceState(null, "", `${window.location.pathname}?${q}`);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("path", showroom ? "showroom" : path);
    data.set("locale", locale);
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: data });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      forget(TOUR_KEY);
      forget(VARIANT_KEY);
      window.dispatchEvent(new Event(KEPT_EVENT));
      form.reset();
      form.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    const done = showroom ? f.showroom.success : f.success;
    return (
      <div role="status" aria-live="polite" className="pt-2">
        <h2 className="text-h2">{done.title}</h2>
        <p className="mt-6 max-w-lg text-[1rem] text-charcoal/80">{done.text}</p>
      </div>
    );
  }

  const field =
    "w-full border-0 border-b border-charcoal/30 bg-transparent px-0 py-3 text-[1rem] text-charcoal placeholder:text-charcoal/35 focus:border-charcoal focus:outline-none focus-visible:outline-none";
  const label = "eyebrow block text-charcoal/70";
  const isPro = path !== "private";
  const isDev = path === "developer";

  const consent = (
    <label className="flex items-start gap-3 text-[0.875rem] text-charcoal/75">
      <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-charcoal" />
      <span>
        {f.consent}{" "}
        <Link href={href(locale, "privacy")} className="link-line">
          {f.privacyLink}
        </Link>
      </span>
    </label>
  );

  const errorNote = status === "error" && (
    <p role="alert" className="max-w-md text-[0.875rem] text-walnut">
      {f.error}{" "}
      <a href={`mailto:${site.contact.email}`} className="link-line">
        {site.contact.email}
      </a>
    </p>
  );

  /* Showroom waitlist: e-mail is enough. */
  if (showroom) {
    return (
      <form onSubmit={onSubmit} className="space-y-10">
        <div>
          <h2 className="text-h2">{f.showroom.title}</h2>
          <p className="mt-5 max-w-lg text-[1rem] text-charcoal/80">{f.showroom.text}</p>
        </div>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          <Field id={id("email")} label={f.email} required>
            <input id={id("email")} name="email" type="email" required autoComplete="email" className={field} />
          </Field>
          <Field id={id("name")} label={f.showroom.name}>
            <input id={id("name")} name="name" autoComplete="name" className={field} />
          </Field>
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor={id("website")}>Website</label>
          <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
        </div>
        {consent}
        <div className="flex flex-wrap items-center gap-6">
          <button
            type="submit"
            disabled={status === "sending"}
            className="border border-charcoal px-7 py-4 text-[0.8125rem] tracking-[0.08em] transition-colors hover:bg-charcoal hover:text-ivory disabled:opacity-50"
          >
            {status === "sending" ? f.sending : f.showroom.submit}
          </button>
          <Link href={`${href(locale, "contact")}?path=private`} className="link-line text-[0.875rem] text-charcoal/70">
            {f.showroom.other}
          </Link>
          {errorNote}
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-12">
      {/* Path selection */}
      <fieldset>
        <legend className={label}>{f.pathLabel}</legend>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {PATHS.map((p) => {
            const active = path === p;
            return (
              <label
                key={p}
                className={`cursor-pointer border p-5 transition-colors ${
                  active ? "border-charcoal" : "border-charcoal/20 hover:border-charcoal/50"
                }`}
              >
                <input type="radio" name="path-choice" value={p} checked={active} onChange={() => choosePath(p)} className="sr-only" />
                <span className="display block text-[1.4rem] leading-tight">{f.paths[p].label}</span>
                <span className="mt-1 block text-[0.8125rem] text-charcoal/70">{f.paths[p].text}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {isDev && variant >= 0 && (
        <fieldset className="border border-charcoal/25 bg-ivory-deep/60 p-6 md:p-8">
          <legend className="display px-2 text-[1.4rem] leading-tight">{f.costing.title}</legend>
          <div className="space-y-8">
            <Field id={id("variant")} label={f.costing.variant}>
              <textarea id={id("variant")} name="variant" rows={3} defaultValue={f.costing.variants[variant]} className={`${field} resize-y`} />
            </Field>
            <Field id={id("unitTypes")} label={f.costing.types}>
              <textarea id={id("unitTypes")} name="unitTypes" rows={2} placeholder={f.costing.typesHint} className={`${field} resize-y placeholder:text-charcoal/60`} />
            </Field>
            <label className="flex items-start gap-3 text-[0.9375rem] text-charcoal/80">
              <input type="checkbox" name="compare" value={f.costing.compare[variant]} className="mt-1 h-4 w-4 shrink-0 accent-charcoal" />
              {f.costing.compare[variant]}
            </label>
          </div>
        </fieldset>
      )}

      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        <Field id={id("name")} label={f.name} required>
          <input id={id("name")} name="name" required autoComplete="name" className={field} />
        </Field>
        <Field id={id("email")} label={f.email} required>
          <input id={id("email")} name="email" type="email" required autoComplete="email" className={field} />
        </Field>
        <Field id={id("phone")} label={f.phone}>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" className={field} />
        </Field>
        {isPro && (
          <Field id={id("company")} label={f.company} required>
            <input id={id("company")} name="company" required autoComplete="organization" className={field} />
          </Field>
        )}
        <Field id={id("location")} label={f.location}>
          <input id={id("location")} name="location" className={field} />
        </Field>

        {isDev ? (
          <>
            <Select key="objectType" value={objectType} onChange={setObjectType} id={id("objectType")} name="objectType" label={f.objectType} options={f.objectTypes} cls={field} required />
            <Field id={id("units")} label={f.units}>
              <input id={id("units")} name="units" type="number" min={1} inputMode="numeric" className={field} />
              <p className="mt-2 text-[0.75rem] text-charcoal/70">{f.unitsHint}</p>
            </Field>
            <Select id={id("timeframe")} name="timeframe" label={f.timeframe} options={f.timeframes} cls={field} />
            <Select id={id("stage")} name="stage" label={f.stage} options={f.stages} cls={field} />
          </>
        ) : (
          <>
            <Select key="projectType" value={projectType} onChange={setProjectType} id={id("type")} name="projectType" label={f.projectType} options={f.projectTypes} cls={field} />
            <Select id={id("stage")} name="stage" label={f.stage} options={f.stages} cls={field} />
          </>
        )}
      </div>

      {!isDev && projectType === f.projectTypes[2] && need === f.needs[1] && (
        <p role="status" className="max-w-xl border-l-2 border-walnut pl-5 text-[1rem] text-charcoal/85">
          {f.bathNote}
        </p>
      )}

      <fieldset>
        <legend className={label}>{f.need}</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {f.needs.map((n) => (
            <label key={n} className="flex cursor-pointer items-center gap-3 text-[0.9375rem] text-charcoal/80">
              <input type="radio" name="need" value={n} checked={need === n} onChange={() => setNeed(n)} className="h-4 w-4 accent-charcoal" />
              {n}
            </label>
          ))}
        </div>
      </fieldset>

      {isDev && (
        <fieldset>
          <legend className={label}>{f.scope}</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {f.scopes.map((s) => (
              <label key={s} className="flex items-center gap-3 text-[0.9375rem] text-charcoal/80">
                <input type="checkbox" name="scope" value={s} defaultChecked={variant >= 0 && s === f.scopes[0]} className="h-4 w-4 accent-charcoal" />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <Field id={id("message")} label={f.message}>
        <textarea id={id("message")} name="message" rows={5} defaultValue={keptRooms.length ? `${tourText[locale].message} ${keptRooms.join(", ")}.\n` : undefined} placeholder={f.messageHint} className={`${field} resize-y`} />
      </Field>

      <div>
        <label htmlFor={id("files")} className={label}>
          {f.files}
        </label>
        <input
          id={id("files")}
          name="files"
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          className="mt-3 block w-full text-[0.875rem] text-charcoal/70 file:mr-4 file:border file:border-charcoal/30 file:bg-transparent file:px-4 file:py-2 file:text-[0.75rem] file:tracking-[0.06em] file:text-charcoal"
        />
        <p className="mt-2 text-[0.75rem] text-charcoal/70">{f.filesHint}</p>
      </div>

      {/* Honeypot: hidden from people, filled by bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {consent}

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="border border-charcoal px-7 py-4 text-[0.8125rem] tracking-[0.08em] transition-colors hover:bg-charcoal hover:text-ivory disabled:opacity-50"
        >
          {status === "sending" ? f.sending : f.submit}
        </button>
        {errorNote}
      </div>
      <p className="text-[0.75rem] text-charcoal/70">* {f.required}</p>
    </form>
  );
}

function Field({ id, label, required, children }: { id: string; label: string; required?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow block text-charcoal/70">
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      {children}
    </div>
  );
}

function Select({
  id,
  name,
  label,
  options,
  cls,
  required = false,
  value,
  onChange,
}: {
  id: string;
  name: string;
  label: string;
  options: string[];
  cls: string;
  required?: boolean;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <Field id={id} label={label} required={required}>
      <div className="relative">
        <select id={id} name={name} required={required} {...(onChange ? { value: value ?? "", onChange: (e) => onChange(e.target.value) } : { defaultValue: "" })} className={`${cls} appearance-none pr-8`}>
          <option value="" disabled={required}>
            –
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <Caret />
      </div>
    </Field>
  );
}

function Caret() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className="pointer-events-none absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 text-charcoal/70">
      <path d="M1 4l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
