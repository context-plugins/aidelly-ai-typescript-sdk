import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MediaKind = {
  None: "none",
  Image: "image",
  Video: "video",
  Carousel: "carousel",
} as const;
export type MediaKind = (typeof MediaKind)[keyof typeof MediaKind] | (string & {});

export const mediaKindSchema: EnumSchema<MediaKind> = s.enumOf<MediaKind>(MediaKind);
