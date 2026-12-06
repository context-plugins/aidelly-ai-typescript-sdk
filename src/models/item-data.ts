import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ItemData = {
  id?: string;
  queueId?: string;
  contentType?: string;
  contentId?: string;
  captionOverride?: string | null;
  /** Position in queue tail */
  position?: number;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemDataSchema: Schema<ItemData> = s.object<ItemData>(
  {
    id: s.optional(s.string()),
    queueId: s.optional(s.string()),
    contentType: s.optional(s.string()),
    contentId: s.optional(s.string()),
    captionOverride: s.optionalNullable(s.string()),
    position: s.optional(s.int()),
    createdAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
