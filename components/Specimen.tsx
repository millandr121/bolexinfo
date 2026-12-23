import type { CSSProperties, ReactNode } from "react";

/**
 * A framed plate in the manner of a botanical print: a coloured panel in a
 * paper mount, the subject too big for its frame, and small numbered
 * figures down one side.
 */
export function Specimen({
  title,
  subtitle,
  no,
  note,
  motto,
  lines,
  src,
  alt,
  figures,
  panel,
  children,
}: {
  title: string;
  subtitle: string;
  no: string;
  note: string;
  motto: string;
  lines: readonly string[];
  src: string;
  alt: string;
  figures: readonly { src: string; caption: string }[];
  panel: string;
  children?: ReactNode;
}) {
  return (
    <section className="specimen" style={{ "--panel": panel } as CSSProperties}>
      <div className="specimen-head">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div>
          <p>{note}</p>
          <p className="specimen-no">{no}</p>
        </div>
      </div>
      <div className="specimen-panel">
        <div className="specimen-words">
          <p className="specimen-motto">{motto}</p>
          {lines.map((l) => (
            <p key={l} className="specimen-line">{l}</p>
          ))}
        </div>
        <ol className="specimen-figures">
          {figures.map((f, i) => (
            <li key={f.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} alt="" loading="lazy" />
              <p>
                <i>fig. {i + 1}</i> {f.caption}
              </p>
            </li>
          ))}
        </ol>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="specimen-subject" src={src} alt={alt} loading="lazy" />
      {children}
    </section>
  );
}
