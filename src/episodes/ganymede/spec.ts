import { NARRATOR, type Body, type EpisodeSpec } from "../../series/types";
import { jupiter, mercury } from "../bodies";

// Ganymede: mean diameter 5,268 km, the largest moon in the solar system; Mercury is 4,879 km (NASA fact sheets).
// It is the only moon known to generate its own magnetic field (Galileo, 1996; NASA "Ganymede: Facts").
// Hubble observations of its aurorae (NASA, 2015) point to a salt-water ocean under the ice that may hold
// more water than all of Earth's surface water. Jupiter has 95 confirmed moons (NASA, count as of 2023).
const ganymede: Body = { name: "Ganymede", kind: "planet", radius: 0.4134, color: "#9a8f80", surface: "rocky", note: "5,268 km wide" };

export const GANYMEDE: EpisodeSpec = {
  id: "ganymede",
  series: "Cosmic Scale",
  episode: 23,
  episodeLong: 0,
  cuts: ["short"],
  title: "This moon is bigger than a planet",
  voice: NARRATOR,
  ask: "Moon or planet: what would you call it?",
  emphasis: ["moon", "bigger", "planet", "mercury", "ganymede", "largest", "wider", "water", "oceans", "magnetic", "ninety-five", "jupiter", "earth"],
  beats: [
    { id: "hook", say: "That dot next to Jupiter is a moon, and it is bigger than a planet.", visual: { type: "compare", from: ganymede, to: jupiter, big: true, open: true } },
    { id: "name", say: "It is Ganymede, the largest moon in the solar system.", visual: { type: "body", body: ganymede } },
    { id: "pair", say: "Put it beside Mercury, and the moon is the wider of the two.", visual: { type: "pair", a: mercury, b: ganymede } },
    { id: "ocean", say: "Under its ice, it may hold more water than all of Earth's oceans.", visual: { type: "body", body: ganymede, fact: "more water than Earth's oceans · estimate" } },
    { id: "field", say: "And it is the only moon known to have its own magnetic field.", visual: { type: "body", body: ganymede, fact: "the only moon with a magnetic field" } },
    { id: "end", say: "It is just one of Jupiter's ninety-five known moons.", visual: { type: "shrink", body: ganymede } },
  ],
};
