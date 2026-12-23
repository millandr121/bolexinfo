import type { CSSProperties, ReactNode } from "react";
import { wordWidth } from "@/lib/word-width";
import { FOREGROUND, INK, chapterPlate, type ChapterName, type Ink } from "@/lib/plates";

/**
 * A page opening, set like a poster.
 *
 * One enormous word in a colour taken out of a Bolex Kodachrome, a period
 * photograph standing in front of it, and a few typewritten lines in the
 * space that is left. The same frame opens a section, an object and the
 * front page, so the whole site turns like one book.
 */
export function Poster({
  word,
  as: Tag = "h1",
  verse,
  ink,
  picture,
  compact,
  children,
}: {
  word: string;
  as?: "h1" | "h2" | "p";
  verse?: readonly string[];
  /** Shorter, for a page whose tool should not be a whole screen away. */
  compact?: boolean;
  ink: Ink;
  picture?: {
    src: string;
    alt: string;
    caption?: string;
    kind: "cut" | "scene";
    side?: "left" | "right";
    front?: string;
    diagram?: boolean;
  };
  children?: ReactNode;
}) {
  const style = { "--ink": INK[ink], "--w": Math.max(wordWidth(word), 2.2) } as CSSProperties;
  const half = verse ? Math.ceil(verse.length / 2) : 0;
  return (
    <header
      className="poster"
      style={style}
      data-kind={picture?.kind ?? "bare"}
      data-side={picture?.side ?? "right"}
      data-compact={compact ? "" : undefined}
      data-diagram={picture?.diagram ? "" : undefined}
      data-long={word.length > 13 ? "" : undefined}
    >
      {verse && (
        <p className="verse poster-verse">
          <span>{verse.slice(0, half).map((l) => <span key={l}>{l} </span>)}</span>
          <span>{verse.slice(half).map((l) => <span key={l}>{l} </span>)}</span>
        </p>
      )}
      <Tag className="word">{word}</Tag>
      {picture && (
        <figure className="poster-picture">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={picture.src} alt={picture.alt} fetchPriority={Tag === "h1" ? "high" : undefined} loading={Tag !== "h1" && picture.kind === "scene" ? "lazy" : undefined} />
          {picture.caption && picture.kind === "cut" && (
            <figcaption className="fig">{picture.caption}</figcaption>
          )}
        </figure>
      )}
      {picture?.front && (
        /* The people again, over the letters, so the word passes behind them. */
        /* eslint-disable-next-line @next/next/no-img-element */
        <img className="poster-front" src={picture.front} alt="" loading="lazy" />
      )}
      {picture?.caption && picture.kind === "scene" && <p className="fig">{picture.caption}</p>}
      {children && <div className="poster-words">{children}</div>}
    </header>
  );
}

/** A poster built from one of the named plates. */
export function Chapter({
  word,
  plate,
  as,
  verse,
  compact,
  children,
}: {
  word: string;
  plate: ChapterName;
  compact?: boolean;
  as?: "h1" | "h2" | "p";
  verse?: readonly string[];
  children?: ReactNode;
}) {
  const p = chapterPlate(plate);
  return (
    <Poster
      word={word}
      as={as}
      verse={verse}
      ink={p.ink}
      compact={compact}
      picture={{
        src: `/plates/chapter/${plate}.webp`,
        alt: p.alt,
        caption: p.caption,
        kind: p.kind,
        side: p.side,
        diagram: p.diagram,
        front: FOREGROUND[plate] ? `/plates/chapter/${plate}-front.webp` : undefined,
      }}
    >
      {children}
    </Poster>
  );
}
