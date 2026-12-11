import { NARRATOR, type Body, type EpisodeSpec } from "../../series/types";
import { mercury, saturn } from "../bodies";

// Titan: diameter 5,150 km (Mercury 4,879 km); the only moon with a dense atmosphere, surface pressure about
// 1.45 bar; surface about −179 °C; methane rain, rivers, lakes and seas such as Kraken Mare (NASA "Titan: Facts",
// Cassini–Huygens). NASA's Dragonfly rotorcraft is planned to launch in 2028 and arrive in 2034.
const titan: Body = { name: "Titan", kind: "planet", radius: 0.404, color: "#d9a441", surface: "plain", note: "5,150 km wide" };

export const TITAN: EpisodeSpec = {
  id: "titan",
  series: "Cosmic Scale",
  episode: 26,
  episodeLong: 0,
  cuts: ["short"],
  title: "This moon has rain, rivers and seas",
  voice: NARRATOR,
  ask: "Would you visit Titan?",
  emphasis: ["moon", "rain", "rivers", "seas", "titan", "bigger", "mercury", "atmosphere", "methane", "water", "minus", "drone", "saturn", "earth"],
  beats: [
    { id: "hook", say: "That dot beside Saturn is a moon with rain, rivers and seas.", visual: { type: "compare", from: titan, to: saturn, big: true, open: true } },
    { id: "name", say: "It is Titan, and it is bigger than the planet Mercury.", visual: { type: "pair", a: mercury, b: titan } },
    { id: "air", say: "It is the only moon with a thick atmosphere, denser than Earth's.", visual: { type: "body", body: titan, fact: "air pressure: 1.5 × Earth's" } },
    { id: "seas", say: "But the rain and the seas are liquid methane, not water.", visual: { type: "body", body: titan, fact: "seas of liquid methane" } },
    { id: "cold", say: "That is because the surface sits near minus one hundred and eighty degrees.", visual: { type: "body", body: titan, fact: "surface: −179 °C" } },
    { id: "end", say: "And NASA is sending a flying drone there to look around.", visual: { type: "shrink", body: titan } },
  ],
};
