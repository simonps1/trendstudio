import { NARRATOR, type EpisodeSpec } from "../../series/types";
import { earth, jupiter, sun } from "../bodies";

// The Sun holds about 99.86% of the solar system's mass (NASA "Sun: Facts"); the video says "ninety-nine point
// eight percent". Jupiter (1.898 × 10^27 kg) is about 71% of the mass of all the planets combined.
// Earth (5.97 × 10^24 kg) ÷ Sun (1.989 × 10^30 kg) ≈ 3.0 × 10^-6, about three millionths, or 0.0003%.
export const SUNMASS: EpisodeSpec = {
  id: "sunmass",
  series: "Cosmic Scale",
  episode: 29,
  episodeLong: 0,
  cuts: ["short"],
  title: "The Sun is 99.8% of our solar system",
  voice: NARRATOR,
  ask: "Did you know the Sun was that much of it?",
  emphasis: ["jupiter", "sun", "ninety-nine", "percent", "every", "fraction", "leftover", "three", "millionths", "crumbs", "earth"],
  beats: [
    { id: "hook", say: "That dot is Jupiter. The Sun is ninety-nine point eight percent of our whole solar system.", visual: { type: "compare", from: jupiter, to: sun, big: true, open: true } },
    { id: "rest", say: "Every planet, moon and asteroid together makes up the last fraction of a percent.", visual: { type: "body", body: sun, fact: "99.8% of the solar system's mass" } },
    { id: "jup", say: "And most of that leftover is Jupiter alone.", visual: { type: "body", body: jupiter, fact: "≈ 70% of all the planets' mass" } },
    { id: "earth", say: "Earth is about three millionths of the total.", visual: { type: "body", body: earth, fact: "Earth: 0.0003% of the total" } },
    { id: "end", say: "We live on the crumbs.", visual: { type: "shrink", body: earth } },
  ],
};
