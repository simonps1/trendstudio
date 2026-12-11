import { NARRATOR, type Body, type EpisodeSpec } from "../../series/types";
import { earth, moon } from "../bodies";

// Europa: diameter 3,122 km (the Moon is 3,475 km). Ice shell about 15–25 km thick over a salt-water ocean
// about 60–150 km deep, holding roughly twice the water of all Earth's oceans (NASA "Europa: Facts").
// Europa Clipper launched on 14 October 2024 and is due at Jupiter in April 2030 (NASA).
const europa: Body = { name: "Europa", kind: "planet", radius: 0.245, color: "#cfc3ad", surface: "rocky", note: "3,122 km wide" };

export const EUROPA: EpisodeSpec = {
  id: "europa",
  series: "Cosmic Scale",
  episode: 27,
  episodeLong: 0,
  cuts: ["short"],
  title: "This moon has twice the water of Earth",
  voice: NARRATOR,
  ask: "Do you think something lives there?",
  emphasis: ["moon", "twice", "water", "europa", "smaller", "ice", "kilometres", "ocean", "hundred", "life", "twenty", "thirty", "jupiter", "earth"],
  beats: [
    { id: "hook", say: "That dot beside Earth is a moon with twice as much water as our whole planet.", visual: { type: "compare", from: europa, to: earth, big: true, open: true } },
    { id: "name", say: "It is Europa, one of Jupiter's moons, and it is smaller than our own Moon.", visual: { type: "pair", a: europa, b: moon } },
    { id: "ice", say: "Its surface is a shell of ice, many kilometres thick.", visual: { type: "body", body: europa, fact: "ice shell: ≈ 15–25 km · estimate" } },
    { id: "ocean", say: "Underneath is a salty ocean about a hundred kilometres deep.", visual: { type: "body", body: europa, fact: "ocean: ≈ 60–150 km deep · estimate" } },
    { id: "life", say: "It is one of the best places we know to look for life.", visual: { type: "body", body: europa, fact: "a top target in the search for life" } },
    { id: "end", say: "A NASA spacecraft is on its way, and it arrives in twenty thirty.", visual: { type: "shrink", body: europa } },
  ],
};
