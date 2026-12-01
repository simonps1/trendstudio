import { NARRATOR, type EpisodeSpec } from "../../series/types";
import { earth, sun } from "../bodies";

// Energy made in the Sun's core takes a very long time to work its way out through the dense interior:
// NASA ("Sun: Facts") gives up to about 170,000 years to reach the top of the convective zone; published
// estimates range from about 10,000 to 170,000 years, so the video says "more than a hundred thousand
// years" and labels it an estimate. The oldest cities are about 10,000–11,000 years old.
// Core temperature about 15 million °C (NASA). Sun to Earth: 149.6 million km ÷ 299,792 km/s = 499 s = 8 min 19 s.
// Mass turned into energy: 3.8 × 10^26 W ÷ c² ≈ 4.2 million tonnes per second. Remaining life on the
// main sequence: about 5 billion years (NASA).
const AU = 23455; // Earth radii

export const SUNLIGHT: EpisodeSpec = {
  id: "sunlight",
  series: "Cosmic Scale",
  episode: 20,
  episodeLong: 0,
  cuts: ["short"],
  title: "The sunlight on your face is 100,000 years old",
  voice: NARRATOR,
  ask: "Did you know sunlight was that old?",
  emphasis: ["sunlight", "older", "city", "core", "hundred", "thousand", "eight", "minutes", "tonnes", "second", "billion", "sun", "light", "earth"],
  beats: [
    { id: "hook", say: "The sunlight on your face is older than every city on Earth.", visual: { type: "compare", from: earth, to: sun, big: true, open: true } },
    { id: "core", say: "It was made in the Sun's core, more than a hundred thousand years ago.", visual: { type: "body", body: sun, fact: "made ≈ 100,000+ years ago · estimate" } },
    { id: "trapped", say: "The inside of the Sun is so dense that light spends all that time fighting its way out.", visual: { type: "body", body: sun, fact: "core: 15 million °C" } },
    { id: "trip", say: "Once it escapes, the trip to you takes just eight minutes.", visual: { type: "gap", a: earth, b: sun, distance: AU, trip: { label: "8 min 19 s" } } },
    { id: "burn", say: "To make that light, the Sun burns through four million tonnes of itself every second.", visual: { type: "body", body: sun, fact: "4 million tonnes every second" } },
    { id: "end", say: "And it has enough left for another five billion years.", visual: { type: "shrink", body: sun } },
  ],
};
