import { profile } from "@/data/portfolio-data";
import { Section } from "@/components/Section";

export function Contact() {
  return (
    <Section id="contact" label="Contact">
      <p className="max-w-[24ch] font-serif text-[2rem] leading-[1.15] md:text-[2.75rem]">
        Thank you for looking through my work.
      </p>
      <dl className="mt-10 grid gap-6 border-t border-rule pt-8 sm:grid-cols-2">
        <div>
          <dt className="label">Email</dt>
          <dd className="mt-1 text-lg">
            <a className="link break-all" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="label">Phone</dt>
          <dd className="mt-1 text-lg">
            <a className="link" href={profile.phoneHref}>
              {profile.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="label">LinkedIn</dt>
          <dd className="mt-1 text-lg">
            <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">
              nikhil-waradkar ↗
            </a>
          </dd>
        </div>
        <div>
          <dt className="label">GitHub</dt>
          <dd className="mt-1 text-lg">
            <a className="link" href={profile.github} target="_blank" rel="noreferrer">
              ngwaradkar ↗
            </a>
          </dd>
        </div>
      </dl>
      <p className="label mt-10">Based in {profile.location}</p>
    </Section>
  );
}
