/**
 * Photographs from outside this archive, and what we are allowed to do
 * with each one.
 *
 * Everything else on the site came off BolexCollector.com. These did
 * not. They come from public collections that publish under licences
 * permitting reuse, and they exist because the original site, for all
 * its depth, had almost no photography of Paillard as a company — the
 * works, the people, the cameras in use rather than on a white
 * background.
 *
 * The rule here is stricter than the licences require. Every entry
 * carries the photographer, the holding institution, the institution's
 * own reference for the item, a link back to the record, and the
 * licence by name and URL. A credit that cannot be checked is not a
 * credit, and an archive that is careless with other people's work has
 * no business asking anyone to be careful with Michael's.
 *
 * What is deliberately absent is as important. bolex.com's historical
 * photographs are the best that exist and are not here, because that
 * site states they are the property of Bolex International SA and may
 * not be reproduced without written permission. Nor is anything marked
 * "Tous droits réservés" on notrehistoire.ch, which includes every
 * photograph found of Bolex cameras actually being assembled and
 * repaired. Those are asked for in research/outreach.md, not taken.
 */

export interface Licence {
  /** As the holding institution names it. */
  name: string;
  /** Where the licence terms are stated. */
  href: string;
  /**
   * True where the licence forbids derivative works. Such a photograph
   * is shown exactly as it was published: no cropping, no blending
   * into the page, no tonal adjustment.
   */
  noDerivatives?: boolean;
  /**
   * True where the licence permits non-commercial use only. The site
   * carries no advertising and sells nothing, so this is satisfied —
   * but if that ever changes these have to come down, and recording it
   * per-photograph is what makes that possible to act on.
   */
  nonCommercial?: boolean;
}

export const PUBLIC_DOMAIN: Licence = {
  name: "Public domain",
  href: "https://creativecommons.org/publicdomain/mark/1.0/",
};

export const CC_BY_SA_4: Licence = {
  name: "CC BY-SA 4.0",
  href: "https://creativecommons.org/licenses/by-sa/4.0/",
};

export const CC_BY_NC_ND_4: Licence = {
  name: "CC BY-NC-ND 4.0",
  href: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
  noDerivatives: true,
  nonCommercial: true,
};

export interface ArchivalPhotograph {
  slug: string;
  src: string;
  /** Plain English, for anyone who cannot see it. */
  alt: string;
  title: string;
  /** As precise as the record is, in words rather than a date format. */
  when: string;
  /**
   * The chronology year this photograph may be shown against, where the
   * entry for that year genuinely concerns what the photograph shows.
   *
   * Absent means the photograph lives on this page only, and that is the
   * normal case rather than a gap. 1964's entry is a list of models that
   * includes the K2 Automatic, so a photograph of a K2 belongs there; the
   * Expo 64 prospectus is from the same year and the entry says nothing
   * about Expo 64, so putting it on that panel would be decoration
   * standing in for a connection. Same test the catalogue plates have to
   * pass, applied by hand because there are nine of these.
   */
  year?: string;
  /** What it shows and why it is here. Ours, not the institution's. */
  note: string;
  photographer: string;
  collection: string;
  /** The institution's own reference for the item. */
  reference: string;
  /** The record this came from. */
  source: string;
  licence: Licence;
}

export const ARCHIVAL_PHOTOGRAPHS: readonly ArchivalPhotograph[] = [
  {
    slug: "paillard-projector-1937",
    src: "/archival/eth-pi-38-g-0023.jpg",
    alt:
      "Studio photograph of a Paillard cine projector with two film reels mounted, " +
      "the upper reel full and the lower one part-wound.",
    title: "A Paillard cine projector",
    when: "10 January 1937",
    note:
      "Photographed on a glass plate in a studio, lit to show the mechanism. " +
      "The Paillard name is legible on the lower reel. This is the earliest " +
      "photograph of Paillard equipment this project has found that may be reused.",
    photographer: "Photographisches Institut der ETH Zürich",
    collection: "ETH Library Zurich, Image Archive",
    reference: "PI_38-G-0023",
    source:
      "https://ba.e-pics.ethz.ch/#main-search-text=Paillard&main-search-mode=and&detail-asset=0f918230-5032-4419-8846-cbe6ca3c6d06",
    licence: CC_BY_SA_4,
  },
  {
    slug: "paillard-eclipse-camera-1951",
    src: "/archival/eth-pi-51-s-0086.jpg",
    alt:
      "A Paillard 16mm camera clamped into a wooden and metal mount on a bench, " +
      "tilted upward with a lens and solar attachment fitted.",
    title: "A Paillard 16mm camera rigged for an eclipse",
    when: "December 1951",
    note:
      "Built into a mount for the Swiss Federal Observatory to film the " +
      "total solar eclipse, ordered by Max Waldmeier, ETH professor of " +
      "astrophysics. A Bolex doing serious scientific work, photographed " +
      "before it left for the expedition.",
    photographer: "Photographisches Institut der ETH Zürich",
    collection: "ETH Library Zurich, Image Archive",
    reference: "PI_51-S-0086",
    source:
      "https://ba.e-pics.ethz.ch/#main-search-text=Paillard&main-search-mode=and&detail-asset=0cb8ff00-983a-44ed-a804-42b8619f51e7",
    licence: CC_BY_SA_4,
  },
  {
    slug: "usine-paillard-visite-1",
    src: "/archival/paillard-ste-croix-visite-1.webp",
    alt:
      "A group of men and women in 1950s dress standing outside a concrete " +
      "building with PAILLARD S.A. in raised letters above the entrance.",
    title: "Outside the works at Sainte-Croix",
    when: "1950s",
    note:
      "Paillard periodically invited its dealers to tour the Sainte-Croix " +
      "workshops so that the people selling the cameras had seen them made. " +
      "This is one such party outside the entrance. It was published by " +
      "Claudio Abächerli, whose father kept a photographic shop in Lugano " +
      "and is in the middle of the group.",
    photographer: "Paillard SA",
    collection: "notreHistoire.ch, published by Claudio Abächerli",
    reference: "Une visite à l'usine Paillard à Sainte-Croix",
    source: "https://notrehistoire.ch/documents/01k81dp6kz476vhbdvf81t2kf2",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "usine-paillard-visite-2",
    src: "/archival/paillard-ste-croix-visite-2.webp",
    alt:
      "The same party of visitors standing beside a coach among pine trees, " +
      "the women in suits and hats, the men in overcoats.",
    title: "The dealers arrive",
    when: "1950s",
    note:
      "The same visit, as the coach brings the party up from Yverdon.",
    photographer: "Paillard SA",
    collection: "notreHistoire.ch, published by Claudio Abächerli",
    reference: "Une visite à l'usine Paillard à Sainte-Croix",
    source: "https://notrehistoire.ch/documents/01k81dp6kz476vhbdvf81t2kf2",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "bolex-150-super-1967",
    src: "/archival/eth-com-c16-049-005.jpg",
    alt:
      "A Paillard Bolex 150 Super super-8 camera beside a Kodak Retina S2 " +
      "stills camera, photographed for a magazine feature.",
    title: "The 150 Super, for a feature on amateur film-making",
    when: "1967",
    year: "1967",
    note:
      "Shot by the press agency Comet for a piece titled Fototipps für " +
      "Amateure. The 150 Super is on the left, a Kodak Retina S2 on the " +
      "right. The chronology records the 150 Super's introduction in this " +
      "same year.",
    photographer: "Jack Metzger (1918–1999)",
    collection: "ETH Library Zurich, Image Archive",
    reference: "Com_C16-049-005",
    source:
      "https://ba.e-pics.ethz.ch/#main-search-text=Bolex&main-search-mode=and&detail-asset=18a48e98-9b51-4840-94fe-a1f38325115e",
    licence: CC_BY_SA_4,
  },
  {
    slug: "k2-trafalgar-square",
    src: "/archival/k2-trafalgar-square.webp",
    alt:
      "A young man in sunglasses filming with a Bolex Paillard K2 in " +
      "Trafalgar Square, a pigeon standing on top of the camera and another " +
      "perched on his shoulder, the National Gallery behind him.",
    title: "Filming in Trafalgar Square with a K2",
    when: "1960s",
    year: "1964",
    note:
      "Jean-Fred Friederich, who has filmed on Bolex cameras since 1963, " +
      "photographed by his brother Eric while being overrun by pigeons. He " +
      "rates the K2 the best of them for its Kern-Switar lens, and his 8mm " +
      "film Trois jours à Londres came out of this trip. The record's period " +
      "field reads 1930s, which the colour film and the camera both " +
      "contradict; the 1960s is his own account.",
    photographer: "Eric Friederich",
    collection: "notreHistoire.ch, published by Jean-Fred Friederich",
    reference: "Caméra Bolex Paillard K2 à Trafalgar Square Londres",
    source: "https://notrehistoire.ch/documents/01kqfbvc263cgzzh3e9w7yeeh0",
    licence: CC_BY_NC_ND_4,
  },
  {
    slug: "route-bolex-expo64-recto",
    src: "/archival/route-bolex-expo64-recto.webp",
    alt:
      "A folded four-language prospectus headed ROUTE BOLEX, with a red " +
      "and black cover showing a man filming on a tripod, the Bolex Paillard " +
      "roundel and a Swiss cross.",
    title: "The Route Bolex prospectus for Expo 64",
    when: "1964",
    note:
      "For the Swiss National Exhibition at Lausanne, 30 April to 25 October " +
      "1964, Paillard marked out a route through the grounds for amateur " +
      "film-makers, signposting the best places to shoot so that a visitor " +
      "came home with a film that cut together. The leaflet went to photographic " +
      "shops across Switzerland and is printed in French, German, Italian and " +
      "English. This copy carries the stamp of Foto Studio L. Abächerli of " +
      "Lugano, the shop whose dealers' visit to Sainte-Croix appears above.",
    photographer: "Photographer unrecorded",
    collection: "notreHistoire.ch, published by Claudio Abächerli",
    reference: "La Route Bolex à l’Expo 64 à Lausanne — Recto",
    source: "https://notrehistoire.ch/documents/01k81cwmrt2e2wq635hk15b95r",
    licence: CC_BY_NC_ND_4,
  },
  {
    slug: "route-bolex-expo64-verso",
    src: "/archival/route-bolex-expo64-verso.webp",
    alt: "The reverse of the Route Bolex prospectus.",
    title: "The Route Bolex prospectus, reverse",
    when: "1964",
    note: "The other side of the same leaflet.",
    photographer: "Photographer unrecorded",
    collection: "notreHistoire.ch, published by Claudio Abächerli",
    reference: "La Route Bolex à l’Expo 64 à Lausanne — Verso",
    source: "https://notrehistoire.ch/documents/01k81cwmrt2e2wq635hk15b960",
    licence: CC_BY_NC_ND_4,
  },
  {
    slug: "sainte-croix-works-1996",
    src: "/archival/eth-sik-03-080632.jpg",
    alt:
      "A long five-storey factory block in evening light with an older " +
      "gabled house standing in front of it and a grass slope below.",
    title: "The Paillard-Bolex-Hermes works, Sainte-Croix",
    when: "November 1996",
    note:
      "Photographed by the industrial historian Hans-Peter Bärtschi, who " +
      "spent his working life recording Swiss industry as it closed. The " +
      "chronology this site recovered ends in 1970; the building outlasted " +
      "it, and was offered for sale in 2002.",
    photographer: "Hans-Peter Bärtschi (1950–2022)",
    collection: "ETH Library Zurich, Image Archive",
    reference: "SIK_03-080632",
    source:
      "https://ba.e-pics.ethz.ch/#main-search-text=Bolex&main-search-mode=and&detail-asset=ab26806d-469c-430d-b607-c6906d260de9",
    licence: CC_BY_SA_4,
  },

  /*
   * ## The period press
   *
   * The entries below are not photographs from an institution's
   * collection but pages out of the trade's own printed matter,
   * scanned and published by the Internet Archive. They are here
   * because a third of the chronology's bare years are not about
   * Bolex at all: Michael wrote in Birt Acres, Bell & Howell, the
   * Pathé Baby and Kodak's 16mm because they are the ground Bolex
   * was standing on, and nobody photographs those years for us.
   * Their own advertising does, and it is far better company than a
   * camera on a white background.
   *
   * Everything here was published in the United States before 1931
   * and is therefore in the public domain, and a faithful scan of a
   * flat printed page carries no new copyright of its own. That
   * cutoff is the reason some obvious years are still bare: Kodak's
   * 8mm arrives in 1932 and its advertising does not come free until
   * 2028.
   *
   * `photographer` reads oddly for commercial work nobody signed.
   * It says so rather than inventing a name, and the publisher is in
   * the title where a reader will actually see it.
   */
  {
    slug: "cine-kodak-1924-ad",
    src: "/archival/cine-kodak-1924-ad.webp",
    alt:
      "A magazine page headed The Ciné-Kodak makes motion pictures. Above it a " +
      "photograph of a fox hunt moving off from a pillared brick house, a rider up " +
      "and a pack of hounds milling on the drive, captioned The motor cranks the camera.",
    title: "Eastman Kodak advertises the Ciné-Kodak",
    when: "1924",
    note:
      "Placed in The World's Work the year after Kodak introduced 16mm. It names " +
      "both machines this entry does, the Ciné-Kodak and the Kodascope, and prices " +
      "the pair at $335 complete, which is the part that says most about who 16mm " +
      "was for at the start.",
    photographer: "Uncredited; published by the Eastman Kodak Company",
    collection: "Internet Archive",
    reference: "CineKodakAd1924",
    source: "https://archive.org/details/CineKodakAd1924",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "paillard-works-1925",
    src: "/archival/paillard-works-1925.webp",
    alt:
      "An aerial photograph of a Swiss hillside town. A long four-storey " +
      "factory block stands in the middle with a yard and sheds behind it, " +
      "terraced workers' houses and kitchen gardens on either side, and a road " +
      "curving past the front.",
    title: "The Paillard works at Sainte-Croix from the air",
    when: "5 November 1925",
    year: "1930",
    note:
      "Five years before the year this entry records, and the works Bolex was " +
      "about to be absorbed into. The archive's own caption lists what Paillard " +
      "was making at the time: music boxes, gramophones, typewriters, " +
      "calculating machines and metronomes. Cine cameras are not on the list. " +
      "They bought the company that made them.",
    photographer: "Photographer unrecorded, Luftbild Schweiz",
    collection: "ETH Library Zurich, Image Archive",
    reference: "LBS_MH03-0948",
    source:
      "https://ba.e-pics.ethz.ch/#main-search-text=Paillard&detail-asset=96df1463-7398-42bd-8ddc-00b5e2ea4fd0",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "bol-cinegraphe-patent",
    src: "/archival/bol-cinegraphe-patent.webp",
    alt:
      "A sheet of eight numbered patent drawings. The first cuts away a flat " +
      "case holding a coiled spring motor and two film spools. Others show the " +
      "same machine stood upright on a base with a lamp house and a reel above " +
      "it, set up to project, and a small perspective view of the closed body " +
      "with its lens.",
    title: "Bogopolsky's drawings of the BOL-Cinégraphe",
    when: "1925",
    year: "1924",
    note:
      "Spanish patent 92.533, signed at Madrid on 9 February 1925, for \"un " +
      "aparato foto-cinematográfico\". The text claims one machine that takes " +
      "views, prints positives from them and projects them, still or moving, " +
      "which is the combination this entry records. Figures 3 and 4 are the " +
      "same body stood on end with a lamp behind it, which is how a camera " +
      "became a projector.",
    photographer: "Drawn for Jacques Bogopolsky, 7 rue Verte, Geneva",
    collection: "Oficina Española de Patentes y Marcas",
    reference: "ES 92.533 A1",
    source: "https://consultas2.oepm.es/pdf/ES/0000/000/00/09/25/ES-0092533_A1.pdf",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "bogopolsky-patent-drawing",
    src: "/archival/bogopolsky-patent-drawing.webp",
    alt:
      "Two patent drawings of a cine camera, one above the other. The upper one " +
      "cuts away the film side: two spools in a rounded case, the film threaded " +
      "past a claw and a gate, every part numbered. The lower one cuts away the " +
      "other side: a gear train, a governor and a spring motor. Underneath, in " +
      "ink, Escala variable and the signature Jacques Bogopolsky.",
    title: "Bogopolsky's drawings of an automatic cine camera",
    when: "1926",
    year: "1929",
    note:
      "From Spanish patent 104.557, which claims a Swiss priority of 9 October " +
      "1926. The two cutaways are the two halves of the camera the text " +
      "describes: a case divided by a central wall, the motor and its gear train " +
      "sealed on one side and the film on the other, each with its own door. It " +
      "does not name the Auto Cine, because a patent names nothing; it is " +
      "Bogopolsky's own drawing of the kind of machine the Auto Cine was, made " +
      "in the years he was designing it, and the signature at the foot is his.",
    photographer: "Drawn for Jacques Bogopolsky, Rue du Léopard, Geneva",
    collection: "Oficina Española de Patentes y Marcas",
    reference: "ES 104.557 A1",
    source: "https://consultas2.oepm.es/pdf/ES/0000/000/00/10/45/ES-0104557_A1.pdf",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "filmo-75-1928",
    src: "/archival/filmo-75-1928.webp",
    alt:
      "A still life on draped silk: an oval cine camera densely engraved with " +
      "scrollwork and fitted with a leather strap, an open carrying case lined " +
      "in plush behind it, flowers in a jug, and an open pocket watch on its " +
      "chain lying in front. Inset at the top right, a woman holding the same " +
      "camera to her eye.",
    title: "Bell & Howell announce the Filmo 75",
    /* Cropped wide on purpose. The first crop was taller and read
       beautifully as a picture, but a full-bleed slide cuts the top
       and bottom off a 4:3 frame, and what it cut was the watch —
       which is the one thing on the page that has to survive. */
    when: "1928",
    year: "1928",
    note:
      "The watch is the argument. This entry records a camera sold as " +
      "\"watch-thin\", and the advertisement makes the claim by laying one " +
      "beside it. Printed in black and orange in Amateur Movie Makers the same " +
      "year, and the copy promises it in colours at your dealer's.",
    photographer: "Uncredited; published by Bell & Howell Co., Chicago",
    collection: "Internet Archive",
    reference: "amateurmoviemake31amat, page 297",
    source: "https://archive.org/details/amateurmoviemake31amat",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "victor-model-5-1930",
    src: "/archival/victor-model-5-1930.webp",
    alt:
      "A magazine page in deco lettering reading VISUAL FOCUSING, VICTOR MODEL 5, " +
      "the words curving around a grey disc. On the disc, a three-quarter view of " +
      "a 16mm cine camera with a long lens and a folding winding crank.",
    title: "Victor Animatograph advertises the Model 5",
    when: "1930",
    year: "1910",
    note:
      "Twenty years after the founding this entry records, and the only picture " +
      "of the Victor Animatograph Corporation this project has found that may be " +
      "reused. The footer still gives Davenport, Iowa, which is where the entry " +
      "leaves them.",
    photographer: "Uncredited; published by the Victor Animatograph Corporation",
    collection: "Internet Archive",
    reference: "moviemakers05amat, page 463",
    source: "https://archive.org/details/moviemakers05amat",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "pathex-1926-at-home",
    src: "/archival/pathex-1926-at-home.webp",
    alt:
      "A darkened room lit only by a projector beam. A woman and a child sit on " +
      "a sofa, a small child lies sprawled on the floor, and a boy works the " +
      "projector; the beam crosses the room to a small screen with figures on it.",
    title: "A Pathex film shown at home",
    when: "1926",
    year: "1922",
    note:
      "Pathex was what Pathé called the Pathé Baby system in America, and this " +
      "is its catalogue selling the thing the entry describes: not a camera but " +
      "a way of buying films outright and keeping them. The pages after it offer " +
      "Harold Lloyd, Will Rogers and Our Gang by the reel.",
    photographer: "Uncredited; published by Pathex, Inc., New York",
    collection: "Media History Digital Library, at the Internet Archive",
    reference: "catalogofpathexm1926path",
    source: "https://archive.org/details/catalogofpathexm1926path",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "cine-kodak-1927-toboggan",
    src: "/archival/cine-kodak-1927-toboggan.webp",
    alt:
      "A snowy toboggan run. One man kneels low in the snow filming with a " +
      "Ciné-Kodak as a sledge comes down towards him; two others stand at the " +
      "top of the slope in plaid jackets and breeches, one holding a second " +
      "camera at his waist.",
    title: "Filming a toboggan run on 16mm",
    when: "1927",
    year: "1923",
    note:
      "A full-page plate in Kodak's own booklet, captioned \"When it's playtime " +
      "have Ciné-Kodak there\". Printed sideways across the page and turned " +
      "upright here. Four years after the year this entry records, and the " +
      "earliest photograph this project has found of somebody actually shooting " +
      "16mm rather than holding the camera for a catalogue.",
    photographer: "Uncredited; published by the Eastman Kodak Company",
    collection: "Internet Archive",
    reference: "CineKodakMotionPicturesTheKodakWay1927",
    source: "https://archive.org/details/CineKodakMotionPicturesTheKodakWay1927",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "filmo-1925-cover",
    src: "/archival/filmo-1925-cover.webp",
    alt:
      "A hand-tinted cover photograph of a young woman in a dark dress and white " +
      "collar holding a Filmo cine camera up to one eye, a lake and trees behind " +
      "her, under the words What You See You Get with Filmo.",
    title: "The cover of Bell & Howell's Filmo booklet",
    when: "1925",
    year: "1927",
    note:
      "Bell & Howell selling the Filmo to people who had never owned a cine camera. " +
      "The camera is a Filmo 70, two years before the turret Model C this entry " +
      "announces; the tinting is done by hand over a photograph.",
    photographer: "Uncredited; published by Bell & Howell Co., Chicago",
    collection: "Internet Archive",
    reference: "filmo-camera-what-you-see-you-get-1925",
    source: "https://archive.org/details/filmo-camera-what-you-see-you-get-1925",
    licence: PUBLIC_DOMAIN,
  },
  /*
   * Home Movies, and why it is usable.
   *
   * The two below come out of bound volumes of Home Movies, the Los
   * Angeles amateur monthly, scanned by the Library of Congress for the
   * Media History Digital Library. The Library states on each item that it
   * is "unaware of any copyright restrictions", which is the same footing
   * as the pre-1931 trade press already here and not an assumption made on
   * this end.
   *
   * It matters because it breaks a wall. Everything else in this file from
   * a magazine is pre-1931, since that is where American copyright reliably
   * runs out, and the practical effect was that the chronology could be
   * illustrated up to 1930 and then not at all. These volumes are 1939 and
   * 1948, and they are full of Paillard's American advertising, which is
   * the only widely published photography of these cameras when they were
   * new. There are three volumes in all: 1939, 1941 and 1948.
   */
  {
    slug: "bolex-h8-1939-ad",
    src: "/archival/bolex-h8-1939-ad.webp",
    alt:
      "A full-page advertisement headed When Professional Cameramen Buy, with " +
      "BOLEX IS THE PREDOMINANT CHOICE reversed out of a black band across the " +
      "top. A Paillard Bolex H camera fills the left of the page, three lenses " +
      "on its turret and a long telephoto at the front, photographed against " +
      "white. A list of features runs up the lower left and a price table sits " +
      "at the foot beside a small photograph of a woman holding the camera.",
    title: "The American Bolex Company prices the H-8",
    when: "1939",
    year: "1938",
    note:
      "The price table is the point: \"Model H-8 with Hugo Meyer f 1.5 12.5mm " +
      "lens $275.00\", and under it \"Model H-8 for Double Eight film and H-16 " +
      "for 16mm film\". This is the camera announced the year before, being " +
      "sold in America a year later, by the company at 155 East 44th Street " +
      "that was its sole distributor. The body shown is an H turret camera; " +
      "the 8 and the 16 are outwardly the same machine, which is rather the " +
      "point of the page.",
    photographer: "Uncredited; published by the American Bolex Company, New York",
    collection: "Library of Congress, via the Media History Digital Library",
    reference: "Home Movies, April 1939, page 151",
    source: "https://archive.org/details/homemovies06unse",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "bolex-masterpiece-1948",
    src: "/archival/bolex-masterpiece-1948.webp",
    alt:
      "A full-page advertisement on a torn-edged sheet of textured paper. A " +
      "Paillard Bolex H-16 is photographed in three-quarter view with a leather " +
      "carrying handle and three lenses on the turret, the largest a 75mm. A " +
      "card clipped to the page reads BOLEX, and the word Masterpiece is set in " +
      "script beneath.",
    title: "Masterpiece",
    when: "1948",
    year: "1949",
    note:
      "The turret plate reads H 16 F 25. Paillard sold the H-16 on being Swiss " +
      "and hand-built rather than on any one feature: \"fashioned from the " +
      "finest materials by consummately skilled Swiss craftsmen\". The copy " +
      "names no model and gives no price, which for a camera costing what this " +
      "one did was the confident thing to do.",
    photographer: "Uncredited; published by the American Bolex Company, New York",
    collection: "Library of Congress, via the Media History Digital Library",
    reference: "Home Movies, May 1948",
    source: "https://archive.org/details/homemovies15unse",
    licence: PUBLIC_DOMAIN,
  },
  {
    slug: "bolex-l8-1948-winner",
    src: "/archival/bolex-l8-1948-winner.webp",
    alt:
      "A full-page advertisement headed The Winner, on points. A line drawing " +
      "across the top shows four men in hats and overcoats judging a setter at " +
      "a dog show while a fifth kneels with a cup. Below it, photographed large, " +
      "a small chromium-trimmed Bolex L-8 with a round winding knob on its side " +
      "and a Kern-Paillard Yvar lens. BOLEX is set across the foot in red.",
    title: "The Winner, on points",
    when: "1948",
    year: "1942",
    note:
      "The camera the entry announces, photographed six years later and named " +
      "outright: \"BOLEX L-8 (Double-8mm) with Kern-Paillard Yvar ½\" F/2.8 " +
      "lens\". The argument of the page is that picking a small camera is like " +
      "judging a dog, and the copy keeps score in the margin. \"The L-8 is the " +
      "easiest to operate, and it is small enough to be carried in a coat " +
      "pocket\", which is what the entry means by Paillard's first small 8 " +
      "aimed at amateurs.",
    photographer: "Uncredited; published by the American Bolex Company, New York",
    collection: "Library of Congress, via the Media History Digital Library",
    reference: "Home Movies, 1948",
    source: "https://archive.org/details/homemovies15unse",
    licence: PUBLIC_DOMAIN,
  },
];

/** Photographs belonging to a given chronology year, if any. */
export function archivalFor(year: string): ArchivalPhotograph[] {
  return ARCHIVAL_PHOTOGRAPHS.filter((p) => p.year !== undefined && p.year === year);
}

/** One credit line, the same wherever a photograph appears. */
export function creditLine(p: ArchivalPhotograph): string {
  return `${p.photographer}, ${p.collection} / ${p.reference}`;
}
