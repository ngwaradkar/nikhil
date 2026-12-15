import { skills, education, certifications, profile } from "@/data/portfolio-data";
import { Section } from "@/components/Section";

export function Skills() {
  return (
    <Section id="skills" label="Skills & credentials">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <h3 className="label !text-ink">{group}</h3>
            <ul className="mt-4 border-t border-rule">
              {items.map((s) => (
                <li key={s} className="border-b border-rule py-2 text-[15px]">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-14 grid gap-8 border-t border-ink pt-8 sm:grid-cols-3">
        <div>
          <h3 className="label">Education</h3>
          <ul className="mt-3 space-y-3">
            {education.map((e) => (
              <li key={e.degree}>
                <p className="font-serif text-[1.15rem] leading-snug">{e.degree}</p>
                {(e.institution || e.period) && (
                  <p className="text-sm text-muted">{[e.institution, e.period].filter(Boolean).join(" · ")}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="label">Certification</h3>
          <ul className="mt-3 space-y-3">
            {certifications.map((c) => (
              <li key={c.name}>
                <p className="font-serif text-[1.15rem] leading-snug">{c.name}</p>
                <p className="text-sm text-muted">
                  {c.institution} · {c.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="label">Award</h3>
          <p className="mt-3 font-serif text-[1.15rem] leading-snug">{profile.award.title}</p>
          <p className="text-sm text-muted">{profile.award.date}</p>
        </div>
      </div>
    </Section>
  );
}
