import type { CutoutOptions } from "../scripts/cutout.mjs";

/**
 * The pictures the pages stand on.
 *
 * Period photographs in their own colour and tone. The most that is done to
 * one is trimming the blank paper from round a camera so it can stand in
 * front of type (scripts/cutout.mjs). Nothing under a licence that forbids
 * derivatives may be listed here; a test holds that line.
 */
export type ObjectSection = "cameras" | "projectors" | "lenses" | "accessories";

export function plateFor(section: ObjectSection, slug: string, hasPhoto: unknown): string | undefined {
  return hasPhoto ? `/plates/${section}/${slug}.webp` : undefined;
}

/**
 * The inks, sampled by eye off Paillard's own Kodachromes of the 1960s:
 * the riding jacket, the beach ball, the lake, the projector's green baize,
 * the 1971 Reporter cover.
 */
export const INK = {
  red: "#c8281e",
  orange: "#e4661b",
  gold: "#dd9410",
  green: "#17692f",
  lake: "#1d7f92",
  navy: "#21346b",
} as const;
export type Ink = keyof typeof INK;

export function inkForFormat(format: string | null | undefined): Ink {
  if (format === "16mm") return "red";
  if (format === "8mm") return "lake";
  if (format === "Super 8") return "orange";
  return "green";
}

export interface ChapterPlate {
  src: string;
  alt: string;
  /** What the picture is, and what it was printed in. */
  caption: string;
  ink: Ink;
  /** `cut` stands on the page; `scene` is a whole photograph, edge to edge. */
  kind: "cut" | "scene";
  /** Which edge of the page a cut-out runs off. */
  side?: "left" | "right";
  cut?: CutoutOptions;
  /** A numbered diagram: left untrimmed and overprinted on bare paper. */
  diagram?: boolean;
}

const CAT65 = "Bolex H8-H16 catalogue, February 1965";
const cat = (f: string) => `/sourced/catalogue/${f}.webp`;

export const CHAPTER_PLATES = {
  rex4: {
    src: cat("rex4-zoom"),
    alt: "An H-16 Rex 4 with a long Vario-Switar zoom, its cable release curling beneath it",
    caption: `H-16 Rex 4 with the Vario-Switar 86EE. ${CAT65}`,
    ink: "red",
    kind: "cut",
  },
  father: {
    src: cat("father-and-son"),
    alt: "A small boy in a green pullover aiming a Bolex 150 Super upwards, his father's hand steadying him",
    caption: "The 150 Super, in small hands. Bolex 18-5 Super brochure, 1960s",
    ink: "green",
    kind: "scene",
  },
  lake: {
    src: "/sourced/scenes/lake-and-boat.webp",
    alt: "A woman walking out of a lake towards the camera, a red ball floating near her and a motor boat behind",
    caption: "Bolex 18-5 Super brochure, 1960s",
    ink: "lake",
    kind: "scene",
  },
  cameras: {
    src: cat("rex4-turret"),
    alt: "An H-16 Rex 4, three Switar lenses on its turret",
    caption: `H-16 Rex 4 with Switar lenses. ${CAT65}`,
    ink: "red",
    kind: "cut",
  },
  projectors: {
    src: cat("proj185-cover"),
    alt: "An 18-5 Super projector on green, a bright metal reel above it and its beam crossing the frame",
    caption: "18-5 Super. From its brochure, 1960s",
    ink: "green",
    kind: "scene",
  },
  lenses: {
    src: cat("vario86ee"),
    alt: "A Vario-Switar 86EE zoom on the front of an H-16",
    caption: `Vario-Switar 86EE. ${CAT65}`,
    ink: "lake",
    kind: "cut",
    side: "left",
  },
  accessories: {
    src: "/sourced/scenes/diver-surfacing.webp",
    alt: "A diver breaking the surface, holding the Bolex underwater housing",
    caption: "Bolex Underwater Housing brochure",
    ink: "orange",
    kind: "scene",
  },
  ephemera: {
    src: "/sourced/scenes/b8-portrait-1946.webp",
    alt: "A woman in a tied blouse filming with a small Bolex against a blue sky",
    caption: "Bolex: The World\'s Finest Movie Cameras, 1946 catalogue",
    ink: "red",
    kind: "scene",
  },
  technicians: {
    src: "/images/cameras/h16reflex_5.jpg",
    alt: "Two hands threading film through the open side of an H-16 Reflex",
    caption: "Threading, from the H-16 Reflex instruction book",
    ink: "green",
    kind: "cut",
    diagram: true,
  },
  manuals: {
    src: "/images/cameras/h16reflex_3.jpg",
    alt: "An H-16 Reflex with its controls numbered one to ten",
    caption: "From the H-16 Reflex instruction book",
    ink: "green",
    kind: "cut",
    diagram: true,
  },
  serials: {
    src: cat("h16m4"),
    alt: "An H-16 M-4, its nameplate above the winding lever",
    caption: `H-16 M-4. ${CAT65}`,
    ink: "navy",
    kind: "cut",
  },
  prices: {
    src: cat("s221"),
    alt: "An S-221 sound projector with two large reels",
    caption: `S-221 sound projector. ${CAT65}`,
    ink: "gold",
    kind: "cut",
  },
  h8: {
    src: cat("h8rex4"),
    alt: "An H-8 Rex 4 with three Switar lenses",
    caption: `H-8 Rex 4. ${CAT65}`,
    ink: "lake",
    kind: "cut",
  },
  duo: {
    src: cat("proj185"),
    alt: "An 18-5 Automatic projector, both reels fitted",
    caption: `18-5 Automatic. ${CAT65}`,
    ink: "green",
    kind: "cut",
  },
  mechanism: {
    src: "/images/cameras/h16rex_3.jpg",
    alt: "The clockwork of an H-16 Reflex with its side taken off, gears and levers showing",
    caption: "H-16 Reflex, with the side off",
    ink: "gold",
    kind: "scene",
  },
  glossary: {
    src: "/archival/bogopolsky-patent-drawing.webp",
    alt: "Patent drawing of an automatic cine camera, every part numbered",
    caption: "Bogopolsky's automatic camera, patent drawing, 1926",
    ink: "navy",
    kind: "cut",
    diagram: true,
  },
  answers: {
    src: "/sourced/scenes/ebm-on-the-shoulder.webp",
    alt: "A man with an H-16 EBM up to his eye, shooting handheld",
    caption: "An H-16 EBM, handheld. H16 range brochure",
    ink: "orange",
    kind: "scene",
  },
  window: {
    src: "/sourced/scenes/students-at-the-window.webp",
    alt: "Three students silhouetted against a tall bright window",
    caption: "A film workshop. Bolex Reporter, volume 20",
    ink: "gold",
    kind: "scene",
  },
  field: {
    src: "/sourced/scenes/crew-on-a-building-site.webp",
    alt: "Four people filming on a building site under a tower crane",
    caption: "An H-16 EL at work. H16 range brochure",
    ink: "gold",
    kind: "scene",
  },
} satisfies Record<string, ChapterPlate>;

export type ChapterName = keyof typeof CHAPTER_PLATES;
export const chapterPlate = (name: ChapterName): ChapterPlate => CHAPTER_PLATES[name];

/** Outlines drawn by hand round the people, in the photograph's own pixels. */
export const FOREGROUND: Partial<Record<ChapterName, string>> = {
  father:
    "0,590 40,520 90,470 150,430 220,410 320,404 420,403 500,410 560,440 620,490 665,540 688,590 690,640 712,690 760,685 830,662 900,655 915,637 960,634 980,642 977,610 992,585 990,520 1002,497 1037,487 1057,457 1050,400 1057,377 1085,367 1100,380 1125,374 1165,357 1195,364 1225,382 1290,427 1330,468 1385,415 1372,405 1465,295 1555,327 1593,455 1560,510 1475,625 1510,680 1570,780 1595,850 1595,960 1560,1010 1500,1180 1440,1310 1480,1500 1505,1622 0,1622",
};

/**
 * Where the February 1965 catalogue prints the same camera far larger than
 * the scan the original site had, the page opening uses the catalogue. The
 * gallery below it still shows Michael's.
 */
export const BETTER_SCANS: Record<string, string> = {
  "cameras/h16rex4": cat("rex4-turret"),
  "cameras/h8rex4": cat("h8rex4"),
  "cameras/h16m4": cat("h16m4"),
  "projectors/s221": cat("s221"),
};
