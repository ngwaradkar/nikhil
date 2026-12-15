import { projects } from "@/data/portfolio-data";
import type { Project } from "@/data/portfolio-data";
import { Section } from "@/components/Section";

export function ProjectList() {
  return (
    <Section id="projects" label="Projects" note={`${String(projects.length).padStart(2, "0")} tools in daily use`}>
      <p className="mb-10 max-w-[58ch] text-[15px] text-muted">
        Each one replaced a manual spreadsheet routine on the shopfloor. Open a project to see the problem, what I built,
        the result, and full-size screens from the live app.
      </p>
      <ol className="border-t border-rule">
        {projects.map((p) => (
          <li key={p.id} className="border-b border-rule">
            <ProjectRow project={p} />
          </li>
        ))}
      </ol>
    </Section>
  );
}

function ProjectRow({ project: p }: { project: Project }) {
  const cover = p.screenshots[0];
  const screens = p.screenshots.length;

  return (
    <a
      href={`#/project/${p.id}`}
      data-testid="project-card"
      className="group grid gap-6 py-8 md:grid-cols-9 md:gap-x-8 md:py-10"
      aria-label={`Open project ${p.number}: ${p.title}`}
    >
      <div className="flex flex-col md:col-span-4">
        <p className="font-mono text-[13px] text-muted">
          <span className="text-accent">{p.number}</span>
          {p.appUrl && <span className="ml-3">{p.appUrl}</span>}
        </p>
        <h3 className="mt-3 font-serif text-[1.65rem] leading-[1.15] tracking-[-0.01em] md:text-[1.9rem]">
          {p.title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.tagline}</p>
        <p className="mt-4 font-mono text-[12px] text-muted">{p.technologies.slice(0, 4).join(" / ")}</p>
        <p className="mt-6 text-sm font-medium md:mt-auto md:pt-6">
          <span className="border-b border-ink pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent">
            Open project · {screens} {screens === 1 ? "screen" : "screens"}
          </span>
          <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
        </p>
      </div>

      <div className="md:col-span-5">
        <figure className="overflow-hidden rounded-[3px] border border-ink bg-ink transition-[border-color] group-hover:border-accent">
          <div className="flex h-7 items-center justify-between px-3 font-mono text-[11px] text-paper/70">
            <span>{p.appUrl ?? p.title}</span>
            <span>{cover.title}</span>
          </div>
          <img
            src={cover.card}
            alt={`${p.title}: ${cover.title}`}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </figure>
      </div>
    </a>
  );
}
