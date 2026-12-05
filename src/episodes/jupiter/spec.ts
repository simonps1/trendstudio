import { NARRATOR, type EpisodeSpec } from "../../series/types";
import { earth, jupiter, sun } from "../bodies";

// Jupiter: volume 1,321 Earths, equatorial diameter 142,984 km ≈ 11.2 Earths, mass 318 Earths, which is
// about 2.5 times the mass of all the other planets together (NASA Jupiter fact sheet).
// Great Red Spot: about 16,350 km wide in 2017 (NASA, Juno / Hubble), about 1.3 Earths; it is shrinking,
// so the width is labelled an estimate. Rotation period 9.93 hours, the shortest day of any planet.
// The Sun is 109 Earths wide, about ten Jupiters.
export const JUPITER: EpisodeSpec = {
  id: "jupiter",
  series: "Cosmic Scale",
  episode: 25,
  episodeLong: 0,
  cuts: ["short"],
  title: "1,300 Earths fit inside Jupiter",
  voice: NARRATOR,
  ask: "Did you know Jupiter was that big?",
  emphasis: ["thirteen", "hundred", "earths", "jupiter", "heavier", "combined", "storm", "wider", "ten", "hours", "dot", "sun", "earth"],
  beats: [
    { id: "hook", say: "That dot is Earth, and thirteen hundred of them would fit inside Jupiter.", visual: { type: "compare", from: earth, to: jupiter, big: true, open: true } },
    { id: "mass", say: "It is heavier than all the other planets combined.", visual: { type: "body", body: jupiter, fact: "2.5 × the mass of all other planets" } },
    { id: "spot", say: "Its Great Red Spot is a single storm, wider than our whole planet.", visual: { type: "body", body: jupiter, fact: "Great Red Spot: ≈ 16,000 km wide · estimate" } },
    { id: "day", say: "And it spins so fast that a day lasts less than ten hours.", visual: { type: "body", body: jupiter, fact: "one day: 9.9 hours" } },
    { id: "end", say: "But next to the Sun, even Jupiter is just a dot.", visual: { type: "compare", from: jupiter, to: sun, big: true } },
  ],
};
