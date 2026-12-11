import { episode as betelgeuse } from "./betelgeuse";
import { episode as blackHoles } from "./black-holes";
import { episode as earthSize } from "./earth-size";
import { episode as ceres } from "./ceres";
import { episode as europa } from "./europa";
import { episode as ganymede } from "./ganymede";
import { episode as jupiterEp } from "./jupiter";
import { episode as moonDistance } from "./moon-distance";
import { episode as nebulae } from "./nebulae";
import { episode as planets } from "./planets";
import { episode as pluto } from "./pluto";
import { episode as r136a1 } from "./r136a1";
import { episode as scale } from "./scale";
import { episode as starSizes } from "./star-sizes";
import { episode as sunlight } from "./sunlight";
import { episode as sunmass } from "./sunmass";
import { episode as titan } from "./titan";
import { episode as tinyStars } from "./tiny-stars";
import { episode as voyager } from "./voyager";

/** Every series episode. Add new episodes here. */
export const EPISODES = [starSizes, earthSize, tinyStars, blackHoles, planets, moonDistance, nebulae, voyager, betelgeuse, sunlight, r136a1, scale, ganymede, pluto, jupiterEp, titan, europa, ceres, sunmass];

export const episodeVideoId = (id: string, variant: "short" | "long") => (variant === "long" ? `${id}-long` : id);
