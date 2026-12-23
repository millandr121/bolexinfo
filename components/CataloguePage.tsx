import type { CSSProperties, ReactNode } from "react";
import { INK, type Ink } from "@/lib/plates";

/**
 * An equipment page, set after Paillard's own February 1965 catalogue.
 *
 * That catalogue gave a camera one sheet: a wide black heading, the camera
 * large and high on the right, and everything there was to say about it in
 * small columns that run down beside the picture and then along underneath
 * it, each fact opening with its name in bold capitals. A coloured rule
 * and a coloured page tab were the only decoration. This is that sheet.
 */
export interface Entry {
  label: string;
  text: string;
}

/**
 * How many entries go in the tall left-hand column.
 *
 * The picture takes the top of the two right-hand columns, so the left one
 * is longer by the height of the picture. `picture` is that height counted
 * in characters of text; the three columns then come out level.
 */
export function splitEntries(entries: readonly Entry[], lead: number, picture = 900): number {
  const size = (e: Entry) => e.label.length + e.text.length + 34;
  const total = entries.reduce((n, e) => n + size(e), lead);
  const want = (total + 2 * picture) / 3;
  let run = lead;
  let i = 0;
  for (; i < entries.length; i++) {
    const next = size(entries[i]!);
    if (run + next / 2 > want) break;
    run += next;
  }
  /* One short orphan under the picture looks like a mistake. */
  return entries.length - i <= 2 ? entries.length : i;
}

function Entries({ entries }: { entries: readonly Entry[] }) {
  return (
    <dl className="cat-entries">
      {entries.map((e, i) => (
        <div key={`${i}-${e.label}`}>
          <dt>{e.label}.</dt> <dd>{e.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CataloguePage({
  name,
  ink,
  plate,
  tab,
  crumb,
  lead,
  leadLength = 0,
  entries,
  facts,
}: {
  name: string;
  ink: Ink;
  plate?: string;
  /** What the coloured page tab carries: the year, where one is known. */
  tab?: string | number | null;
  crumb: ReactNode;
  lead?: ReactNode;
  leadLength?: number;
  entries: readonly Entry[];
  facts?: ReactNode;
}) {
  const at = plate ? splitEntries(entries, leadLength) : Math.ceil(entries.length / 3);
  return (
    <header
      className="cat"
      style={{ "--ink": INK[ink] } as CSSProperties}
      data-bare={plate ? undefined : ""}
      data-short={entries.length - at < 3 ? "" : undefined}
    >
      <nav aria-label="Breadcrumb" className="crumb">{crumb}</nav>
      <h1 data-long={name.length > 16 ? "" : undefined}>{name}</h1>
      <div className="cat-sheet">
        <div className="cat-left">
          {lead && <div className="cat-lead">{lead}</div>}
          {facts}
          <Entries entries={entries.slice(0, at)} />
        </div>
        {plate && (
          <figure className="cat-picture">
            {/* The gallery below carries the described photograph. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={plate} alt="" fetchPriority="high" />
          </figure>
        )}
        {at < entries.length && (
          <div className="cat-under">
            <Entries entries={entries.slice(at)} />
          </div>
        )}
      </div>
      <div className="cat-foot">{tab ? <span>{tab}</span> : null}</div>
    </header>
  );
}
