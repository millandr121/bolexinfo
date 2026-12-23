import { Chapter } from "@/components/Chapter";
import type { Metadata } from "next";
import { PlateCard } from "@/components/PlateCard";
import { INK, inkForFormat, plateFor } from "@/lib/plates";
import { distinctionFor } from "@/lib/distinction";
import { getCameras } from "@/lib/content";
import { getCameraRecords, type ModelRecord } from "@/lib/museum";

export const metadata: Metadata = {
  title: "Cameras",
  description:
    "Paillard-Bolex motion picture cameras: the H-16 and H-8 lineages, the Auto Cine, the B, C, D and L series, the Zoom Reflex and Automatic lines, and the Super 8 models.",
};

/**
 * Film gauges, in the order the collection reads best. Every recovered model
 * declares its own gauge on its archived page, so there is no catch-all
 * bucket — a model whose gauge somehow can't be read is surfaced under
 * "Gauge unrecorded" rather than silently misfiled.
 */
const FORMAT_ORDER = ["16mm", "8mm", "Super 8", "9.5mm"] as const;
const UNKNOWN_GROUP = "Gauge unrecorded";

function groupKey(m: ModelRecord): string {
  return m.format && (FORMAT_ORDER as readonly string[]).includes(m.format) ? m.format : UNKNOWN_GROUP;
}

export default function CamerasPage() {
  const models = getCameraRecords();
  const provenance = getCameras().provenance;

  /*
   * Chronological within each gauge.
   *
   * The catalogue's own order is recovered-first then alphabetical, which
   * reads oddly here — it puts the H-16 M-3 of 1964 above the H-16 Reflex of
   * 1956, and it buries anything sourced rather than recovered at the bottom
   * of its gauge regardless of date. By year, a reader scrolling the 16mm
   * list watches the line actually develop, and a model added since lands
   * among its contemporaries instead of in an appendix.
   *
   * Models whose year was never recorded keep the alphabetical order and
   * follow the dated ones, rather than being guessed into a position.
   */
  const byYear = (a: ModelRecord, b: ModelRecord) => {
    if (a.introduced && b.introduced) return a.introduced - b.introduced || a.name.localeCompare(b.name);
    if (a.introduced) return -1;
    if (b.introduced) return 1;
    return a.name.localeCompare(b.name);
  };

  const groups = [...FORMAT_ORDER, UNKNOWN_GROUP]
    .map((format) => ({
      format,
      models: models.filter((m) => groupKey(m) === format).sort(byYear),
    }))
    .filter((g) => g.models.length > 0);

  return (
    <div className="pb-8">
      <Chapter
        word="Cameras"
        plate="cameras"
        verse={["A spring to wind,", "a turret to turn,", "a hundred feet of film", "and the light going gold."]}
      >
        <p className="mt-4 max-w-2xl text-[var(--fg-soft)] leading-relaxed">
          Paillard built these at Sainte-Croix for four decades, from the first H-16 of 1935
          to the Super 8 Macrozoom series. {models.length} models, with their specifications,
          serial ranges and photographs.
        </p>
      </Chapter>

      {groups.map((group) => (
        <section key={group.format} aria-label={group.format}>
          <h2 className="part" style={{ color: INK[inkForFormat(group.format)] }}>{group.format}</h2>
          <ul className="spreads">
            {group.models.map((model) => (
              <li key={model.slug}>
                <PlateCard
                  href={`/cameras/${model.slug}`}
                  name={model.name}
                  year={model.introduced}
                  ink={inkForFormat(model.format)}
                  src={plateFor("cameras", model.slug, model.images.length)}
                >
                  {/* What makes this one different. See lib/distinction.ts. */}
                  {distinctionFor(model) && (
                    <p className="mt-1.5 leading-snug text-[var(--fg-soft)]">{distinctionFor(model)}</p>
                  )}
                </PlateCard>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <aside className="rule mt-16 pt-4 text-xs leading-relaxed text-[var(--fg-soft)] font-[family-name:var(--font-mono)] max-w-2xl">
        <span className="uppercase tracking-[0.18em]">Provenance: </span>
        {provenance}
      </aside>
    </div>
  );
}
