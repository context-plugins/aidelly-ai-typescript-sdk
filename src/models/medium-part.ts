import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeMediumSchema, type TypeMedium } from "./type-medium.js";

export type MediumPart = {
  url?: string;
  type?: TypeMedium;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mediumPartProperties: s.Shape<MediumPart> = {
  url: s.optional(s.string()),
  type: s.optional(s.lazy(() => typeMediumSchema)),
};

export const mediumPartInternalSchema: Schema<MediumPart> = s.object<MediumPart>(mediumPartProperties, {
  additionalProperties: s.json(),
});

export const mediumPartSchema: Schema<MediumPart> = s.lazySchema(() =>
  s.object<MediumPart>(
    {
      ...mediumPartProperties,
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
