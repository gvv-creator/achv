export interface PageMedia {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  position?: string;
}

export const pageMedia = {
  palazzoStudy: {
    src: "/images/editorial/palazzo-four-stage.webp",
    alt: "The Palazzo Ferreria atrium transitioning from graphite and blueprint drawings into the finished stone interior",
    caption: "Palazzo Ferreria, Valletta · Architectural study",
    width: 981,
    height: 1602,
    position: "center 54%",
  },
  indis: {
    src: "/images/editorial/indis-ta-qali.webp",
    alt: "Excavators and reinforced foundations at the INDIS Ta’ Qali worksite",
    caption: "INDIS Ta’ Qali, Malta",
    width: 675,
    height: 1200,
    position: "center 64%",
  },
  trident: {
    src: "/images/editorial/trident-park.webp",
    alt: "The limestone entrance to Trident Park at dusk",
    caption: "Trident Park, Mrieħel",
    width: 1400,
    height: 787,
  },
  mercury: {
    src: "/images/editorial/mercury-towers.webp",
    alt: "An upward view of the curved facade at Mercury Towers during construction",
    caption: "Mercury Towers, St Julian’s",
    width: 1200,
    height: 1600,
    position: "center 46%",
  },
  hardRock: {
    src: "/images/projects/hard-rock-hotel-spa-gym-arch-fitout.jpg",
    alt: "Curved wall and arch under construction in the Hard Rock Hotel spa fit-out",
    caption: "Hard Rock Hotel spa and gym fit-out, Malta",
    width: 1600,
    height: 720,
    position: "46% center",
  },
  mercuryFitout: {
    src: "/images/projects/mercury-towers-balcony-gypsum.jpg",
    alt: "Sheathing being installed along a curved Mercury Towers balcony",
    caption: "Mercury Towers, St Julian’s · Fit-out in progress",
    width: 1536,
    height: 2048,
  },
  palazzo: {
    src: "/images/editorial/palazzo-ferreria.webp",
    alt: "The restored limestone atrium and glazed roof at Palazzo Ferreria",
    caption: "Palazzo Ferreria, Valletta",
    width: 900,
    height: 1600,
    position: "center 40%",
  },
  naxxar: {
    src: "/images/projects/mcdonalds-malta-naxxar-seating.jpg",
    alt: "Curved blue booth seating and circular lighting at the McDonald’s Naxxar fit-out",
    caption: "McDonald’s fit-out, Naxxar",
    width: 1500,
    height: 2000,
    position: "center 64%",
  },
} satisfies Record<string, PageMedia>;
