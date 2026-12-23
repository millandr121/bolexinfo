import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { INK, type Ink } from "@/lib/plates";

/**
 * One object in a catalogue spread: the plate first and large, then its
 * name. No box and no border, because a printed plate has neither.
 *
 * The alt text is empty for the same reason it always was on the old
 * thumbnails: the name is in the same link, and describing the picture as
 * well makes a screen reader say everything twice.
 */
export function PlateCard({
  href,
  name,
  year,
  src,
  ink,
  children,
}: {
  href: string;
  name: string;
  year?: string | number | null;
  src?: string;
  ink?: Ink;
  children?: ReactNode;
}) {
  return (
    <Link href={href} className="plate-card group" style={ink && ({ "--ink": INK[ink] } as CSSProperties)}>
      <span className="plate-card__picture">
        {src ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={src} alt="" loading="lazy" decoding="async" />
        ) : (
          <span className="plate-card__none">No photograph is known</span>
        )}
      </span>
      <span className="plate-card__title">
        <h3>{name}</h3>
        {year && <span className="plate-card__year">{year}</span>}
      </span>
      {children}
    </Link>
  );
}
