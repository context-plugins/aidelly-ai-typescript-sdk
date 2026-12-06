import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeMedium = {
  Image: "image",
  Video: "video",
  Gif: "gif",
  Document: "document",
} as const;
export type TypeMedium = (typeof TypeMedium)[keyof typeof TypeMedium] | (string & {});

export const typeMediumSchema: EnumSchema<TypeMedium> = s.enumOf<TypeMedium>(TypeMedium);
