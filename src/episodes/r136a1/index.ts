import type { EpisodeSpec, Variant } from "../../series/types";
import type { NarrationTrack } from "../../voice/types";
import long from "./narration.long.json";
import short from "./narration.short.json";
import { R136A1 } from "./spec";

export const episode: { spec: EpisodeSpec; dir: string; tracks: Record<Variant, NarrationTrack> } = {
  spec: R136A1,
  dir: "src/episodes/r136a1",
  tracks: { short: short as NarrationTrack, long: long as NarrationTrack },
};
