import { experience } from "@/data/portfolio-data";
import { Section } from "@/components/Section";

export function ExperienceTimeline() {
  return (
    <Section id="experience" label="Experience" note="12+ years, automotive">
      <ol>
        {experience.map((job, i) => (
          <li
            key={job.company + job.period}
            className={`grid gap-4 py-8 md:grid-cols-9 md:gap-x-8 ${i > 0 ? "border-t border-rule" : "pt-0"}`}
          >
            <div className="md:col-span-2">
              <p className="font-mono text-[13px] text-ink">
                {job.current && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" />}
                {job.period}
              </p>
              {job.duration && <p className="mt-1 font-mono text-[12px] text-muted">{job.duration}</p>}
            </div>
            <div className="md:col-span-7">
              <h3 className="font-serif text-[1.5rem] leading-tight">{job.role}</h3>
              <p className="mt-1 text-[15px] text-muted">
                {job.company}
                {job.subtitle && <span> · {job.subtitle}</span>}
                <span> · {job.location}</span>
              </p>
              <ul className="mt-5 space-y-2.5">
                {job.achievements.map((a) => (
                  <li key={a} className="grid grid-cols-[1.25rem_1fr] text-[15px] leading-relaxed text-ink/85">
                    <span className="text-muted">–</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
