import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PlatformAidellyPublicCreatorsApi = {
  X: "x",
  Youtube: "youtube",
  Threads: "threads",
  Bluesky: "bluesky",
  Pinterest: "pinterest",
} as const;
export type PlatformAidellyPublicCreatorsApi =
  | (typeof PlatformAidellyPublicCreatorsApi)[keyof typeof PlatformAidellyPublicCreatorsApi]
  | (string & {});

export const platformAidellyPublicCreatorsApiSchema: EnumSchema<PlatformAidellyPublicCreatorsApi> =
  s.enumOf<PlatformAidellyPublicCreatorsApi>(PlatformAidellyPublicCreatorsApi);
