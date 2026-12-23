import { Chapter } from "@/components/Chapter";
import type { Metadata } from "next";
import { PlateCard } from "@/components/PlateCard";
import { plateFor } from "@/lib/plates";
import { getProjectors } from "@/lib/content";
import { getProjectorRecords } from "@/lib/museum";

export const metadata: Metadata = {
  title: "Projectors",
  description:
    "Paillard-Bolex movie projectors for 8mm, Super 8 and 16mm film, from the multi-gauge Model G of 1936 to the S-series sound projectors.",
};

export default function ProjectorsPage() {
  const models = getProjectorRecords();
  const provenance = getProjectors().provenance;

  return (
    <div className="pb-8">
      <Chapter
        word="Projectors"
        plate="projectors"
        verse={["Draw the curtains.", "Thread the loop.", "The wall becomes a window."]}
      >
        <p className="mt-4 max-w-2xl text-[var(--fg-soft)] leading-relaxed">
          Paillard&rsquo;s single and multi-format projectors for the amateur and home-movie
          market. {models.length} models, each with its original specifications.
        </p>
      </Chapter>

      <ul className="spreads">
        {models.map((model) => (
          <li key={model.slug}>
            <PlateCard
              href={`/projectors/${model.slug}`}
              name={model.name}
              year={[model.format, model.introduced].filter(Boolean).join(", ")}
              src={plateFor("projectors", model.slug, model.images.length)}
            >
              {model.summary && (
                <p className="mt-1.5 leading-snug text-[var(--fg-soft)]">{model.summary}</p>
              )}
            </PlateCard>
          </li>
        ))}
      </ul>

      <aside className="rule mt-16 pt-4 text-xs leading-relaxed text-[var(--fg-soft)] font-[family-name:var(--font-mono)] max-w-2xl">
        <span className="uppercase tracking-[0.18em]">Provenance: </span>
        {provenance}
      </aside>
    </div>
  );
}
