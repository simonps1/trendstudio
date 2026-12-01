import { NARRATOR, type Body, type EpisodeSpec } from "../../series/types";
import { sun } from "../bodies";

// R136a1, in the Tarantula Nebula of the Large Magellanic Cloud, about 160,000 light-years away (NASA / ESO).
// Mass about 170–230 Suns, luminosity about 4.7 million Suns, radius about 40 Suns, surface about 46,000 K
// (Brands et al. 2022, A&A 663 A36; Kalari et al. 2022, ApJ 935 162). It is the most massive star known.
// "Seven seconds": one year is 3.156 × 10^7 s; ÷ 4.7 million ≈ 6.7 s. Stars this massive live only a few
// million years. Swapped for the Sun, Earth would receive about 5 million times more light: its equilibrium
// temperature scales with the fourth root, 255 K × 47 ≈ 12,000 K, hotter than the Sun's 5,772 K surface.
const SUN = 109.2;
const r136: Body = { name: "R136a1", kind: "star", radius: 40 * SUN, temp: 1, note: "≈ 40 Suns wide · estimate" };

export const R136A1: EpisodeSpec = {
  id: "r136a1",
  series: "Cosmic Scale",
  episode: 21,
  episodeLong: 0,
  cuts: ["short"],
  title: "This star outshines the Sun five million times",
  voice: NARRATOR,
  ask: "Would you swap suns for one day?",
  emphasis: ["seven", "seconds", "year", "heaviest", "two", "hundred", "millions", "brighter", "hotter", "million", "light-years", "star", "sun", "earth"],
  beats: [
    { id: "hook", say: "This star gives off more light in seven seconds than our Sun does in a year.", visual: { type: "compare", from: sun, to: r136, big: true, open: true } },
    { id: "name", say: "It is the heaviest star ever found, with the mass of about two hundred Suns.", visual: { type: "body", body: r136, fact: "≈ 200 Suns of mass · estimate" } },
    { id: "bright", say: "It is only forty times wider than the Sun, but millions of times brighter.", visual: { type: "body", body: r136, fact: "≈ 5 million × the Sun's light · estimate" } },
    { id: "swap", say: "Swap it for our Sun, and Earth would end up hotter than the Sun's own surface.", visual: { type: "body", body: r136, fact: "Earth: ≈ 12,000 °C · estimate" } },
    { id: "life", say: "It burns so fast that it will last only a few million years.", visual: { type: "body", body: r136, fact: "lifetime: a few million years" } },
    { id: "end", say: "Luckily, it is a hundred and sixty thousand light-years away.", visual: { type: "shrink", body: r136 } },
  ],
};
