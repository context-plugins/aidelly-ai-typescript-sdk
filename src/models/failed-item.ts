import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailedItem = {
  id?: string;
  platform?: string;
  lastErrorCode?: string | null;
  lastErrorMessage?: string | null;
  failedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedItemSchema: Schema<FailedItem> = s.object<FailedItem>(
  {
    id: s.optional(s.string()),
    platform: s.optional(s.string()),
    lastErrorCode: s.optionalNullable(s.string()),
    lastErrorMessage: s.optionalNullable(s.string()),
    failedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
