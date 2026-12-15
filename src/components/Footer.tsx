import { profile } from "@/data/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-ink">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:px-10">
        <p className="label">
          {profile.name} · {profile.location.split(",")[0]}, India · {new Date().getFullYear()}
        </p>
        <a href="#top" className="label hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
