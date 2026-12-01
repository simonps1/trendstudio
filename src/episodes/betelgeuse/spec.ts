import { NARRATOR, type Body, type EpisodeSpec } from "../../series/types";
import { sun } from "../bodies";

// Radii in Earth radii. Betelgeuse: about 700–800 solar radii (Joyce et al. 2020: 764 R☉; the channel uses
// ≈ 700 throughout) = about 3.3 AU, so in place of the Sun it would reach past Mars (1.52 AU) but not Jupiter.
// Distance about 550 light-years (Joyce et al. 2020: 548). Age about 8–11 million years (Dolan et al. 2016;
// Joyce et al. 2020). Supernova expected within about 100,000 years (NASA; Joyce et al. 2020).
// At peak it would be about as bright as the half Moon for more than three months and visible in daylight
// (Goldberg & Bauer 2020, ApJ 895 L45). Supernovae are thought to be dangerous within about 50 light-years (NASA).
// Great Dimming: late 2019 to February 2020, down to about 35–40% of its usual brightness; Hubble showed an
// ejected cloud of hot gas that cooled into dust (Dupree et al. 2020; Montargès et al. 2021, Nature 594, 365).
// The remnant is expected to be a neutron star (about 20 km wide).
const SUN = 109.2;
const betelgeuse: Body = { name: "Betelgeuse", kind: "star", radius: 700 * SUN, temp: 0.08, note: "≈ 700 Suns wide · estimate" };
const neutron: Body = { name: "Neutron star", kind: "star", radius: 0.0017, temp: 1, note: "≈ 20 km wide" };
const ORBITS = [{ name: "Mercury", au: 0.39, label: false }, { name: "Venus", au: 0.72, label: false }, { name: "Earth", au: 1 }, { name: "Mars", au: 1.52 }];

export const BETELGEUSE: EpisodeSpec = {
  id: "betelgeuse",
  series: "Cosmic Scale",
  episode: 18,
  episodeLong: 19,
  title: "This star is going to explode",
  titleLong: "The night Betelgeuse started to fade",
  voice: NARRATOR,
  ask: "Would you stay up to watch it?",
  askLong: "Did you notice it dimming in 2020?",
  emphasis: ["explode", "daylight", "betelgeuse", "orion", "mars", "moon", "months", "hundred", "thousand", "safe", "fade", "brightness", "hubble", "dust", "dying", "supernova", "neutron", "centuries", "shoulder", "sun", "star"],
  beats: [
    { id: "hook", only: "short", say: "This star is going to explode, and it will be visible in broad daylight.", visual: { type: "compare", from: sun, to: betelgeuse, big: true, open: true } },
    { id: "name", only: "short", say: "It is Betelgeuse, the red shoulder of Orion.", visual: { type: "body", body: betelgeuse } },
    { id: "mars", only: "short", say: "Put it where our Sun is, and it would swallow Mars.", visual: { type: "orbits", body: betelgeuse, radiusAu: 3.26, orbits: ORBITS } },
    { id: "bright", only: "short", say: "When it blows, it will shine about as bright as the half Moon, for months.", visual: { type: "body", body: betelgeuse, fact: "as bright as the half Moon · estimate" } },
    { id: "when", only: "short", say: "Astronomers expect it within a hundred thousand years. For a star, that is any moment now.", visual: { type: "body", body: betelgeuse, fact: "within ≈ 100,000 years · estimate" } },
    { id: "end", only: "short", say: "And at five hundred and fifty light-years away, we get the show without the danger.", visual: { type: "shrink", body: betelgeuse } },

    // ---- long cut: the Great Dimming, and what the real explosion will look like
    { id: "hook-l", only: "long", say: "In twenty nineteen, one of the brightest stars in the sky started to fade.", visual: { type: "compare", from: sun, to: betelgeuse, big: true, open: true } },
    { id: "dim", only: "long", say: "Within months, Betelgeuse had lost nearly two thirds of its brightness.", visual: { type: "body", body: betelgeuse, fact: "down to ≈ 35% of normal · February 2020" } },
    { id: "wonder", only: "long", say: "Some astronomers wondered whether it was about to explode.", visual: { type: "body", body: betelgeuse, fact: "a supernova in waiting" } },
    { id: "dust", only: "long", say: "It wasn't. Hubble showed that the star had thrown off a huge cloud of gas, which cooled into dust and hid it.", visual: { type: "body", body: betelgeuse, fact: "hidden by its own dust" } },
    { id: "dying", only: "long", say: "But the explosion is coming. Betelgeuse is only about ten million years old, and it is already dying.", visual: { type: "body", body: betelgeuse, fact: "≈ 10 million years old · estimate" } },
    { id: "size-l", only: "long", say: "It is about seven hundred times wider than our Sun.", visual: { type: "compare", from: sun, to: betelgeuse } },
    { id: "mars-l", only: "long", say: "In place of the Sun, it would swallow Mercury, Venus, Earth and Mars.", visual: { type: "orbits", body: betelgeuse, radiusAu: 3.26, orbits: ORBITS } },
    { id: "when-l", only: "long", say: "Astronomers expect it to explode within about a hundred thousand years.", visual: { type: "body", body: betelgeuse, fact: "within ≈ 100,000 years · estimate" } },
    { id: "bright-l", only: "long", say: "When it does, it will shine about as bright as the half Moon.", visual: { type: "body", body: betelgeuse, fact: "as bright as the half Moon · estimate" } },
    { id: "day", only: "long", say: "You could see it in the daytime sky for months.", visual: { type: "body", body: betelgeuse, fact: "visible in daylight for months" } },
    { id: "safe", only: "long", say: "We are about five hundred and fifty light-years away, far too distant to be harmed.", visual: { type: "body", body: betelgeuse, fact: "≈ 550 light-years away · estimate" } },
    { id: "past", only: "long", say: "That also means we see it as it was five and a half centuries ago.", visual: { type: "body", body: betelgeuse, fact: "its light is ≈ 550 years old" } },
    { id: "remnant", only: "long", say: "What it leaves behind will be a neutron star, only about twenty kilometres wide.", visual: { type: "body", body: neutron } },
    { id: "end-l", only: "long", say: "Until then, look for the red star at Orion's shoulder. It is still there, for now.", visual: { type: "shrink", body: betelgeuse } },
    { id: "cta", only: "long", say: "Follow for more cosmic scale.", visual: { type: "stars" } },
  ],
};
