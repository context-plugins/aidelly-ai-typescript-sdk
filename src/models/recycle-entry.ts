import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindSchema, type Kind } from "./kind.js";

export type RecycleEntry = {
  kind: Kind;
  /** Seconds after the source publishes when this recycle fires. */
  offsetSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recycleEntryProperties: s.Shape<RecycleEntry> = {
  kind: kindSchema,
  offsetSeconds: s.int(),
  _keysMap: {
    offsetSeconds: "offset_seconds",
  },
};

export const recycleEntryInternalSchema: Schema<RecycleEntry> = s.object<RecycleEntry>(
  recycleEntryProperties,
  { additionalProperties: s.json() },
);

export const recycleEntrySchema: Schema<RecycleEntry> = s.lazySchema(() =>
  s.object<RecycleEntry>(
    {
      ...recycleEntryProperties,
      offsetSeconds: s.int().check(s.gte(3600), s.lte(31536000)),
    },
    { additionalProperties: s.json() },
  ),
);
