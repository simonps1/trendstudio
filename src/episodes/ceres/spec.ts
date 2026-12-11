import { NARRATOR, type Body, type EpisodeSpec } from "../../series/types";
import { moon } from "../bodies";

// Ceres: mean diameter 939 km, the largest object in the asteroid belt and a dwarf planet since 2006 (NASA / IAU).
// Texas is about 1,240 km east to west, so Ceres would fit inside it. Ceres holds about a third of the belt's
// mass (NASA "Ceres: Facts"). The whole belt is about 2.4 × 10^21 kg, roughly 3% of the Moon's 7.35 × 10^22 kg.
// Typical spacing between sizeable asteroids is of the order of a million kilometres (NASA), so spacecraft
// cross the belt without course changes.
const ceres: Body = { name: "Ceres", kind: "planet", radius: 0.0737, color: "#8d8a86", surface: "rocky", note: "939 km wide" };

export const CERES: EpisodeSpec = {
  id: "ceres",
  series: "Cosmic Scale",
  episode: 28,
  episodeLong: 0,
  cuts: ["short"],
  title: "The biggest asteroid would fit inside Texas",
  voice: NARRATOR,
  ask: "Asteroid or dwarf planet?",
  emphasis: ["biggest", "asteroid", "ceres", "texas", "third", "belt", "less", "moon", "million", "spacecraft", "dwarf", "planet"],
  beats: [
    { id: "hook", say: "That dot beside the Moon is the biggest asteroid in the solar system.", visual: { type: "compare", from: ceres, to: moon, big: true, open: true } },
    { id: "name", say: "It is called Ceres, and it would fit inside Texas.", visual: { type: "body", body: ceres } },
    { id: "mass", say: "On its own, it holds a third of all the mass in the asteroid belt.", visual: { type: "body", body: ceres, fact: "≈ a third of the belt's mass · estimate" } },
    { id: "belt", say: "And the whole belt put together weighs far less than our Moon.", visual: { type: "body", body: moon, fact: "whole belt ≈ 3% of the Moon · estimate" } },
    { id: "gap", say: "The rocks are so spread out that spacecraft fly straight through.", visual: { type: "body", body: ceres, fact: "typical gap: ≈ 1 million km · estimate" } },
    { id: "end", say: "Ceres is so round that we now call it a dwarf planet.", visual: { type: "shrink", body: ceres } },
  ],
};
