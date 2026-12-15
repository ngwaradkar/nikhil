import { profile } from "@/data/portfolio-data";

const links = [
  { href: "#projects", label: "Projects", mobile: true },
  { href: "#experience", label: "Experience", mobile: false },
  { href: "#skills", label: "Skills", mobile: false },
  { href: "#contact", label: "Contact", mobile: true },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="font-mono text-[13px] font-medium uppercase tracking-[0.12em]">
          {profile.name}
        </a>
        <nav aria-label="Sections" className="flex items-center gap-5 md:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm text-muted transition-colors hover:text-ink ${l.mobile ? "" : "hidden sm:inline"}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
