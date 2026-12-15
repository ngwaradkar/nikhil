import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  label: string;
  note?: string;
  children: ReactNode;
}

// One row of the sheet: a ruled top edge, a mono label in the left
// columns (sticky on wide screens) and content in the remaining columns.
export function Section({ id, label, note, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-ink">
      <div className="mx-auto grid max-w-[1280px] gap-y-8 px-5 py-14 md:grid-cols-12 md:gap-x-10 md:px-10 md:py-20">
        <div className="md:col-span-3">
          <div className="md:sticky md:top-24">
            <h2 className="label !text-ink">{label}</h2>
            {note && <p className="label mt-1">{note}</p>}
          </div>
        </div>
        <div className="min-w-0 md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
