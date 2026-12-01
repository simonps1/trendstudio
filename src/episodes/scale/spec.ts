import { NARRATOR, type Beat, type EpisodeSpec, type Variant } from "../../series/types";
import { BETELGEUSE } from "../betelgeuse/spec";
import { BLACK_HOLES } from "../black-holes/spec";
import { EARTH_SIZE } from "../earth-size/spec";
import { PLANETS } from "../planets/spec";
import { STAR_SIZES } from "../star-sizes/spec";
import { TINY_STARS } from "../tiny-stars/spec";

/**
 * The long YouTube video (16:9): the channel's episodes in one continuous journey, smallest to largest.
 * Every line is taken word for word from an episode, so the facts and sources are the ones documented there
 * and the narrator's existing takes are reused (`SOURCES` maps each beat back to the take it came from).
 */
type Pick = { spec: EpisodeSpec; variant: Variant; prefix: string; ids?: string[]; drop?: string[] };
const CHAPTERS: { title: string; picks: Pick[] }[] = [
  { title: "Earth and the rocky worlds", picks: [{ spec: EARTH_SIZE, variant: "long", prefix: "es", drop: ["cta"] }] },
  { title: "Saturn", picks: [{ spec: PLANETS, variant: "long", prefix: "pl", drop: ["cta"] }] },
  { title: "The Sun and the biggest stars", picks: [{ spec: STAR_SIZES, variant: "long", prefix: "ss", drop: ["cta"] }] },
  { title: "Betelgeuse, the star that will explode", picks: [{ spec: BETELGEUSE, variant: "long", prefix: "bg", drop: ["cta", "size-l"] }] },
  { title: "What the Sun will become", picks: [{ spec: TINY_STARS, variant: "long", prefix: "ts", drop: ["cta"] }] },
  {
    title: "Black holes",
    picks: [
      { spec: BLACK_HOLES, variant: "long", prefix: "bh", drop: ["cta", "every", "end-l"] },
      { spec: BLACK_HOLES, variant: "short", prefix: "bx", ids: ["orbits", "ton", "end"] },
    ],
  },
];

const usable = (b: Beat) => b.visual.type !== "gap" && b.visual.type !== "photo";
const beatsOf = (p: Pick) =>
  p.spec.beats
    .filter((b) => (!b.only || b.only === p.variant) && usable(b))
    .filter((b) => (p.ids ? p.ids.includes(b.id) : !p.drop?.includes(b.id)));

/** Beat id in this video → the video and line its narration take was recorded for. */
export const SOURCES: Record<string, { video: string; line: string }> = {};
/** First beat id of each chapter (for the YouTube description). */
export const CHAPTER_STARTS: { title: string; beat: string }[] = [];

const beats: Beat[] = CHAPTERS.flatMap((c) => {
  const out = c.picks.flatMap((p) =>
    beatsOf(p).map((b): Beat => {
      const id = `${p.prefix}-${b.id}`;
      SOURCES[id] = { video: p.variant === "long" ? `${p.spec.id}-long` : p.spec.id, line: b.id };
      return { ...b, id, only: undefined };
    }),
  );
  CHAPTER_STARTS.push({ title: c.title, beat: out[0].id });
  return out;
});

export const SCALE: EpisodeSpec = {
  id: "scale",
  series: "Cosmic Scale",
  episode: 0,
  episodeLong: 22,
  cuts: ["long"],
  title: "The scale of the universe, from an asteroid to the biggest black hole",
  voice: NARRATOR,
  ask: "Which part made you feel smallest?",
  emphasis: [...new Set(CHAPTERS.flatMap((c) => c.picks.flatMap((p) => p.spec.emphasis ?? [])))],
  beats,
};
