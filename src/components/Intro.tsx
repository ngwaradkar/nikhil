import { profile } from "@/data/portfolio-data";

// Ledger row: 2 columns on phones, 4 on desktop, hairline rules between cells.
const metricCell = [
  "",
  "border-l border-rule pl-4 md:pl-5",
  "border-t border-rule md:border-t-0 md:border-l md:pl-5",
  "border-l border-t border-rule pl-4 md:border-t-0 md:pl-5",
];

export function Intro() {
  // "I plan vehicle production, and I build the tools …" — second clause set in italic.
  const [lead, ...rest] = profile.headline.split(", ");
  const tail = rest.join(", ");

  return (
    <section aria-labelledby="intro-title">
      <div className="mx-auto max-w-[1280px] px-5 pb-14 pt-14 md:px-10 md:pb-20 md:pt-24">
        <p className="label">
          {profile.roleTitle} <span className="mx-2 text-rule">/</span> {profile.location}
        </p>

        <h1
          id="intro-title"
          className="mt-6 max-w-[24ch] font-serif text-[2.5rem] leading-[1.04] tracking-[-0.015em] md:text-[4.5rem]"
        >
          {lead}
          {tail && (
            <>
              , <em className="italic text-ink/80">{tail}</em>
            </>
          )}
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-x-10">
          <p className="max-w-[60ch] text-[17px] leading-[1.7] text-ink/85 md:col-span-7">{profile.intro}</p>

          <div className="md:col-span-4 md:col-start-9">
            <div className="border-l-2 border-accent pl-5">
              <p className="label">Award · {profile.award.date}</p>
              <p className="mt-2 font-serif text-[1.35rem] leading-snug">{profile.award.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{profile.award.description}</p>
            </div>
            <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a className="link" href={`mailto:${profile.email}`}>
                Email
              </a>
              <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a className="link" href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </p>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 border-t border-ink md:mt-20 md:grid-cols-4">
          {profile.heroMetrics.map((m, i) => (
            <div
              key={m.label}
              className={`py-5 pr-4 md:py-6 ${metricCell[i]}`}
            >
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-serif text-[1.9rem] leading-none tracking-tight md:text-[2.4rem]">{m.value}</dd>
              <dd className="mt-3 max-w-[22ch] text-[13px] leading-snug text-muted">{m.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
