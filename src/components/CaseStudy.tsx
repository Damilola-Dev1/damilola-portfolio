// A dedicated case study page, shown at /work/<slug>.
// The words live in src/data/caseStudies.ts. This file only lays them out.

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { gsap } from "gsap";
import { CASE_STUDIES } from "../data/caseStudies";
import type { CaseStudy as CaseStudyData } from "../data/caseStudies";

// Colours for each band. Body text is set per band so every one stays readable.
const THEMES = {
  paper: {
    section: "bg-paper text-ink",
    label: "text-forest",
    body: "text-ink/85",
    strong: "text-ink",
    rule: "border-ink/80",
  },
  sand: {
    section: "bg-sand text-ink",
    label: "text-forest",
    body: "text-ink/85",
    strong: "text-ink",
    rule: "border-ink/80",
  },
  ink: {
    section: "bg-ink text-paper",
    label: "text-sand",
    body: "text-paper/80",
    strong: "text-paper",
    rule: "border-sand/30",
  },
  forest: {
    section: "bg-forest text-paper",
    label: "text-sand",
    body: "text-paper/85",
    strong: "text-paper",
    rule: "border-sand/30",
  },
} as const;

type Theme = (typeof THEMES)[keyof typeof THEMES];

// Sets the tab title and description while this page is open, then puts the
// home page's back when you leave.
function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    const previousDescription = meta?.content ?? "";
    document.title = title;
    if (meta) meta.content = description;
    return () => {
      document.title = previousTitle;
      if (meta) meta.content = previousDescription;
    };
  }, [title, description]);
}

// One chapter of the page. The label sits in a left column on wider screens
// and stays in view while its chapter scrolls past.
function Chapter({
  id,
  tone,
  label,
  heading,
  children,
}: {
  id: string;
  tone: keyof typeof THEMES;
  label: string;
  heading: string;
  children: (t: Theme) => ReactNode;
}) {
  const t = THEMES[tone];
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${t.section} px-6 py-24 md:px-10 md:py-32`}
    >
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[2fr_7fr] md:gap-16">
        <p
          className={`font-mono text-xs uppercase tracking-widest md:sticky md:top-28 md:self-start ${t.label}`}
        >
          {label}
        </p>
        <div>
          <h2
            id={`${id}-title`}
            className="max-w-3xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight md:text-5xl"
          >
            {heading}
          </h2>
          <div className={`mt-8 md:mt-10 ${t.body}`}>{children(t)}</div>
        </div>
      </div>
    </section>
  );
}

// With `lead`, the first paragraph is set larger, like the standfirst of an
// article. Use it when that paragraph is short. The rest are body text.
function Prose({
  paragraphs,
  strong,
  lead = false,
}: {
  paragraphs: string[];
  strong: string;
  lead?: boolean;
}) {
  return (
    <div className="space-y-5">
      {paragraphs.map((text, i) => (
        <p
          key={text}
          className={
            lead && i === 0
              ? `max-w-2xl text-xl leading-snug md:text-2xl ${strong}`
              : "max-w-2xl text-lg leading-relaxed"
          }
        >
          {text}
        </p>
      ))}
    </div>
  );
}

function BrowserDots() {
  return (
    <>
      <span className="h-2 w-2 rounded-full bg-forest/30" />
      <span className="h-2 w-2 rounded-full bg-forest/30" />
      <span className="h-2 w-2 rounded-full bg-forest/30" />
    </>
  );
}

// The project shown in a small browser window. Clicking it opens the live
// site. With no screenshot, a simple page outline is drawn instead.
function BrowserFrame({ study, url }: { study: CaseStudyData; url: string }) {
  const host = new URL(url).host;
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group/shot mx-auto block max-w-5xl overflow-hidden rounded-lg bg-paper ring-1 ring-paper/15 shadow-[0_12px_24px_-12px_rgba(0,0,0,0.6)]"
    >
      <span className="sr-only">
        Open {study.name} live (opens in a new tab)
      </span>
      <div
        aria-hidden="true"
        className="flex items-center gap-3 border-b border-ink/10 bg-paper px-3 py-2.5"
      >
        <span className="flex items-center gap-1.5">
          <BrowserDots />
        </span>
        <span className="min-w-0 truncate rounded-full bg-sand/60 px-3 py-0.5 font-mono text-xs text-ink/70">
          {host}
        </span>
      </div>
      {study.image ? (
        <img
          src={study.image}
          alt={`Screenshot of ${study.name}`}
          decoding="async"
          className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover/shot:scale-[1.03]"
        />
      ) : (
        <div aria-hidden="true" className="aspect-[16/10] bg-paper p-6 md:p-10">
          <div className="h-5 w-3/5 rounded bg-forest/20 md:h-8" />
          <div className="mt-3 h-3 w-2/5 rounded bg-forest/10 md:h-4" />
          <div className="mt-6 h-8 w-28 rounded-full bg-vermilion/70 md:h-10 md:w-40" />
          <div className="mt-8 grid grid-cols-3 gap-3 md:mt-12 md:gap-6">
            <div className="h-20 rounded bg-forest/10 md:h-36" />
            <div className="h-20 rounded bg-forest/10 md:h-36" />
            <div className="h-20 rounded bg-forest/10 md:h-36" />
          </div>
        </div>
      )}
    </a>
  );
}

const pillLink =
  "rounded-full px-8 py-4 text-base font-semibold transition-transform hover:-translate-y-0.5";

// A list with a ruled line between items: a title, then its words.
function Rows({
  items,
  rule,
}: {
  items: { title: string; text: string }[];
  rule: string;
}) {
  return (
    <ul className={`border-b ${rule}`}>
      {items.map((item) => (
        <li
          key={item.title}
          className={`group grid gap-2 border-t py-7 md:grid-cols-[1fr_1.3fr] md:gap-8 md:py-8 ${rule}`}
        >
          <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-ink transition-colors group-hover:text-vermilion md:text-3xl">
            {item.title}
          </h3>
          <p className="whitespace-pre-line text-lg leading-relaxed">
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

function CaseStudyPage({ study }: { study: CaseStudyData }) {
  const pageRef = useRef<HTMLElement>(null);

  // Sections that are shown, in order. Numbers count only these, so a page
  // with no overview starts at 01.
  const shown = [
    ["overview", Boolean(study.overview)],
    ["challenge", true],
    ["approach", true],
    ["features", Boolean(study.features && study.features.length > 0)],
    ["technical", true],
    ["decisions", Boolean(study.decisions && study.decisions.length > 0)],
    ["outcome", true],
    [
      "takeaways",
      Boolean(study.takeaways && study.takeaways.paragraphs.length > 0),
    ],
  ]
    .filter(([, show]) => show)
    .map(([key]) => key as string);
  const label = (key: string, word: string) =>
    study.numbered ? String(shown.indexOf(key) + 1).padStart(2, "0") : word;
  const overview = study.overview;
  const liveUrl = study.liveUrl;
  const considerations = study.challenge.considerations ?? [];

  usePageMeta(
    `${study.name} case study | Damilola Samuel.A`,
    study.seoDescription,
  );

  // One moment of motion: the opening of the page settles in on arrival.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-in", {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const meta: { label: string; value: ReactNode; span?: string }[] = [
    {
      label: "Project type",
      value: study.type,
      span: "col-span-2 md:col-span-1",
    },
    ...(study.year ? [{ label: "Year", value: study.year }] : []),
    ...(study.status
      ? [
          {
            label: "Status",
            value: study.status,
            span: study.year ? undefined : "col-span-2 md:col-span-1",
          },
        ]
      : []),
    ...(study.community
      ? [
          {
            label: "Community",
            value: study.community,
            span: "col-span-2 md:col-span-1",
          },
        ]
      : []),
    ...(liveUrl
      ? [
          {
            label: study.liveLabel ?? "Live site",
            span: study.year ? "col-span-2 md:col-span-1" : "col-span-2",
            value: (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion"
              >
                {new URL(liveUrl).host}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ),
          },
        ]
      : []),
    {
      label: study.headings?.categoryLabel ?? "Category",
      value: study.category,
      span: "col-span-2",
    },
    { label: "My role", value: study.role, span: "col-span-2" },
  ];

  return (
    <main ref={pageRef}>
      {/* OPENING */}
      <section className="bg-paper px-6 pb-16 pt-32 text-ink md:px-10 md:pb-24 md:pt-40">
        <div className="mx-auto max-w-6xl">
          <Link
            to="/#work"
            className="hero-in inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-forest transition-colors hover:text-vermilion md:text-base"
          >
            <span aria-hidden="true" className="nudge-left inline-block">
              ←
            </span>
            Back to projects
          </Link>

          <p className="hero-in mt-12 font-mono text-xs uppercase tracking-widest text-forest md:mt-16">
            Case study
          </p>
          <h1 className="hero-in mt-4 font-display text-[clamp(3rem,14vw,9rem)] font-extrabold leading-[0.95] tracking-tight">
            <span className="relative inline-block">
              {study.name}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-vermilion md:-bottom-3 md:h-4"
              >
                <path
                  d="M2 8 C 40 2, 80 12, 120 6 S 180 4, 198 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </h1>
          <p className="hero-in mt-10 max-w-2xl font-display text-xl font-semibold leading-snug md:mt-12 md:text-3xl">
            {study.tagline}
          </p>

          <dl className="hero-in mt-14 grid grid-cols-2 gap-x-8 md:mt-20 md:grid-cols-4">
            {meta.map((m) => (
              <div
                key={m.label}
                className={`border-t border-ink/80 py-4 ${m.span ?? ""}`}
              >
                <dt className="font-mono text-xs text-forest">{m.label}</dt>
                <dd className="mt-1.5 text-base text-ink md:text-lg">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* THE PROJECT */}
      {!study.textOnly && liveUrl && (
        <section
          aria-label={`${study.name} preview`}
          className="bg-forest px-6 py-14 md:px-10 md:py-24"
        >
          <BrowserFrame study={study} url={liveUrl} />
        </section>
      )}

      {/* OVERVIEW */}
      {overview && (
        <Chapter
          id="overview"
          tone={study.textOnly ? "sand" : "paper"}
          label={label("overview", "Overview")}
          heading={overview.heading}
        >
          {(t) => (
            <Prose lead paragraphs={overview.paragraphs} strong={t.strong} />
          )}
        </Chapter>
      )}

      {/* CHALLENGE */}
      <Chapter
        id="challenge"
        tone="ink"
        label={label("challenge", "The challenge")}
        heading={study.challenge.heading}
      >
        {(t) => (
          <>
            <Prose paragraphs={study.challenge.paragraphs} strong={t.strong} />
            {considerations.length > 0 && (
              <>
                <h3 className="mt-14 font-display text-xl font-extrabold tracking-tight text-paper md:text-2xl">
                  {study.headings?.considerations ?? "What it had to do"}
                </h3>
                <ul className={`mt-5 border-b ${t.rule}`}>
                  {considerations.map((c) => (
                    <li
                      key={typeof c === "string" ? c : c.title}
                      className={`border-t py-5 text-lg text-paper md:text-xl ${t.rule}`}
                    >
                      {typeof c === "string" ? (
                        c
                      ) : (
                        <>
                          <strong>{c.title}:</strong> {c.text}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </Chapter>

      {/* APPROACH */}
      <Chapter
        id="approach"
        tone="sand"
        label={label("approach", "My approach")}
        heading={study.approach.heading}
      >
        {(t) => (
          <>
            <Prose paragraphs={study.approach.paragraphs} strong={t.strong} />
            {study.approach.path && study.approach.path.length > 0 && (
              <>
                <h3 className="mt-14 font-display text-xl font-extrabold tracking-tight text-ink md:text-2xl">
                  {study.headings?.path ?? "How people use it"}
                </h3>
                <ol className="mt-8 border-l-2 border-ink/30">
                  {study.approach.path.map((step, i) => (
                    <li
                      key={step.title}
                      className="relative pb-10 pl-8 last:pb-0 md:pl-10"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-sand bg-vermilion"
                      />
                      <p className="font-mono text-xs text-forest">
                        Step {i + 1}
                      </p>
                      <h4 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
                        {step.title}
                      </h4>
                      <p className="mt-2 max-w-md text-lg leading-relaxed">
                        {step.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </>
        )}
      </Chapter>

      {/* FEATURES */}
      {study.features && study.features.length > 0 && (
        <Chapter
          id="features"
          tone="paper"
          label={label("features", "Features")}
          heading={study.headings?.features ?? "What it does."}
        >
          {(t) => <Rows items={study.features ?? []} rule={t.rule} />}
        </Chapter>
      )}

      {/* TECHNICAL */}
      <Chapter
        id="technical"
        tone="forest"
        label={label("technical", "Technical")}
        heading={study.headings?.technical ?? "How it’s built."}
      >
        {(t) => (
          <>
            {study.headings?.techIntro && (
              <p className="mb-12 max-w-2xl text-lg leading-relaxed">
                {study.headings.techIntro}
              </p>
            )}

            {study.tech.core && (
              <>
                <h3 className="font-display text-xl font-extrabold tracking-tight text-paper md:text-2xl">
                  Core technologies
                </h3>
                <ul className="mt-5 flex flex-wrap gap-3">
                  {study.tech.core.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-paper/40 px-5 py-2.5 text-base font-semibold text-paper"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {study.tech.integrations && study.tech.integrations.length > 0 && (
              <>
                <h3
                  className={`font-display text-xl font-extrabold tracking-tight text-paper md:text-2xl ${study.tech.core ? "mt-12" : ""}`}
                >
                  {study.headings?.stack ?? "Third-party integrations"}
                </h3>
                <dl className={`mt-5 border-b ${t.rule}`}>
                  {study.tech.integrations.map((it) => (
                    <div
                      key={it.name}
                      className={`grid gap-1 border-t py-4 sm:grid-cols-[12rem_1fr] sm:gap-6 ${t.rule}`}
                    >
                      <dt className="text-lg font-semibold text-paper">
                        {it.name}
                      </dt>
                      <dd className="text-lg">{it.purpose}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            {study.tech.deployment && (
              <>
                <h3 className="mt-12 font-display text-xl font-extrabold tracking-tight text-paper md:text-2xl">
                  Deployment
                </h3>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed">
                  {study.tech.deployment}
                </p>
              </>
            )}
            {study.tech.summary && (
              <p className="mt-12 max-w-2xl text-lg leading-relaxed">
                {study.tech.summary}
              </p>
            )}
          </>
        )}
      </Chapter>

      {/* DECISIONS */}
      {study.decisions && study.decisions.length > 0 && (
        <Chapter
          id="decisions"
          tone="paper"
          label={label("decisions", "Decisions")}
          heading={
            study.headings?.decisions ?? "Choices that shaped the project."
          }
        >
          {(t) =>
            study.textOnly ? (
              <Rows items={study.decisions ?? []} rule={t.rule} />
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2">
                {study.decisions?.map((d) => (
                  <li
                    key={d.title}
                    className="rounded-2xl border border-ink/80 p-6 md:p-7"
                  >
                    <h3 className="font-display text-xl font-extrabold leading-tight tracking-tight text-ink md:text-2xl">
                      {d.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed md:text-lg">
                      {d.text}
                    </p>
                  </li>
                ))}
              </ul>
            )
          }
        </Chapter>
      )}

      {/* RESULTS */}
      <Chapter
        id="outcome"
        tone="ink"
        label={label("outcome", "Outcome")}
        heading={study.results.heading}
      >
        {(t) => (
          <>
            <Prose
              lead
              paragraphs={study.results.paragraphs}
              strong={t.strong}
            />
            {study.metrics && study.metrics.length > 0 && (
              <dl className="mt-12 grid gap-6 sm:grid-cols-3">
                {study.metrics.map((m) => (
                  <div key={m.label} className={`border-t pt-4 ${t.rule}`}>
                    <dt className={`font-mono text-xs ${t.label}`}>
                      {m.label}
                    </dt>
                    <dd className="mt-2 font-display text-4xl font-extrabold tracking-tight text-paper md:text-5xl">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {study.results.outcomes.length > 0 && (
              <ul className={`mt-12 border-b ${t.rule}`}>
                {study.results.outcomes.map((o) => (
                  <li
                    key={o}
                    className={`border-t py-5 text-lg text-paper md:text-xl ${t.rule}`}
                  >
                    {o}
                  </li>
                ))}
              </ul>
            )}
            {study.testimonial && (
              <figure
                className={`mt-12 rounded-3xl border p-6 md:p-10 ${t.rule}`}
              >
                <blockquote className="font-display text-xl font-semibold leading-snug text-paper md:text-2xl">
                  <p>“{study.testimonial.quote}”</p>
                </blockquote>
                <figcaption className={`mt-5 font-mono text-xs ${t.label}`}>
                  {study.testimonial.name}, {study.testimonial.role}
                </figcaption>
              </figure>
            )}
          </>
        )}
      </Chapter>

      {/* TAKEAWAYS */}
      {study.takeaways && study.takeaways.paragraphs.length > 0 && (
        <Chapter
          id="takeaways"
          tone="paper"
          label={label("takeaways", "Key takeaways")}
          heading={study.takeaways.heading}
        >
          {(t) => (
            <Prose
              paragraphs={study.takeaways?.paragraphs ?? []}
              strong={t.strong}
            />
          )}
        </Chapter>
      )}

      {/* CLOSING */}
      <section className="bg-forest px-6 py-24 text-paper md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">
            {study.headings?.closingTitle ?? `See ${study.name} for yourself.`}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/85">
            {study.headings?.closing ??
              "Take a look, then see what else I’ve built."}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className={`${pillLink} bg-vermilion text-ink`}
              >
                {study.liveLabel
                  ? `View ${study.liveLabel.toLowerCase()}`
                  : `Visit ${study.name}`}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <Link
              to="/#contact"
              className={`${pillLink} border border-paper/40 text-paper transition-colors hover:bg-paper/10`}
            >
              Work with me
            </Link>
          </div>
          <Link
            to="/#work"
            className="group mt-10 inline-flex items-center gap-3 text-xl font-semibold text-paper underline decoration-vermilion decoration-2 underline-offset-8 transition-colors hover:text-sand md:text-2xl"
          >
            Explore more of my work
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-2"
            >
              <span className="nudge inline-block">→</span>
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}

// Finds the case study for the address. An address with no matching case
// study sends the visitor to the projects section instead of a blank page.
export default function CaseStudy() {
  const { slug } = useParams();
  const study = slug ? CASE_STUDIES[slug] : undefined;
  if (!study) return <Navigate to="/#work" replace />;
  return <CaseStudyPage study={study} />;
}
