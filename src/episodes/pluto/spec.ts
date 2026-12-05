import { NARRATOR, type Body, type EpisodeSpec } from "../../series/types";
import { earth, moon } from "../bodies";

// Pluto: mean diameter 2,377 km (New Horizons; NASA fact sheet); the Moon is 3,475 km.
// Surface area 4π × 1,188.3² ≈ 17.7 million km²; Russia is 17.1 million km², so "about the size of Russia".
// Orbital period 248 Earth years; discovered in 1930 (Clyde Tombaugh), so its first full orbit since
// discovery ends in 2178. Five known moons: Charon, Styx, Nix, Kerberos, Hydra (NASA).
const pluto: Body = { name: "Pluto", kind: "planet", radius: 0.1865, color: "#c9b29b", surface: "rocky", note: "2,377 km wide" };

export const PLUTO: EpisodeSpec = {
  id: "pluto",
  series: "Cosmic Scale",
  episode: 24,
  episodeLong: 0,
  cuts: ["short"],
  title: "Pluto is smaller than our Moon",
  voice: NARRATOR,
  ask: "Should Pluto be a planet again?",
  emphasis: ["pluto", "smaller", "moon", "russia", "year", "two", "hundred", "forty-eight", "nineteen", "thirty", "five", "moons", "earth"],
  beats: [
    { id: "hook", say: "That dot beside Earth is Pluto, and it is smaller than our Moon.", visual: { type: "compare", from: pluto, to: earth, big: true, open: true } },
    { id: "pair", say: "Put the two side by side, and the Moon is clearly the bigger one.", visual: { type: "pair", a: pluto, b: moon } },
    { id: "russia", say: "Pluto's whole surface would only just cover Russia.", visual: { type: "body", body: pluto, fact: "surface ≈ the area of Russia" } },
    { id: "year", say: "One year there lasts two hundred and forty-eight of ours.", visual: { type: "body", body: pluto, fact: "one year: 248 Earth years" } },
    { id: "orbit", say: "It has not finished a single lap of the Sun since we found it in nineteen thirty.", visual: { type: "body", body: pluto, fact: "first full lap ends in 2178" } },
    { id: "end", say: "And it still has five moons of its own.", visual: { type: "shrink", body: pluto } },
  ],
};
