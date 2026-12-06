import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediumPartInternalSchema, mediumPartSchema, type MediumPart } from "./medium-part.js";

export type Part = {
  text: string;
  media?: MediumPart[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const partProperties: s.Shape<Part> = {
  text: s.string(),
  media: s.optional(s.array(s.lazy(() => mediumPartInternalSchema))),
};

export const partInternalSchema: Schema<Part> = s.object<Part>(partProperties, {
  additionalProperties: s.json(),
});

export const partSchema: Schema<Part> = s.lazySchema(() =>
  s.object<Part>(
    {
      ...partProperties,
      text: s.string().check(s.minLength(1)),
      media: s.optional(s.array(s.lazy(() => mediumPartSchema)).check(s.maxLength(4))),
    },
    { additionalProperties: s.json() },
  ),
);
