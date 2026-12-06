import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordModel = {
  /** DNS record type (CNAME, A, TXT, MX). */
  type?: string;
  /** Record name or \@ for root. */
  name?: string;
  /** Record value. */
  value?: string;
  /** Time to live. */
  ttl?: string | null;
  /** Priority for MX records. */
  priority?: number | null;
  /** Why this record is needed. */
  reason?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordModelSchema: Schema<RecordModel> = s.object<RecordModel>(
  {
    type: s.optional(s.string()),
    name: s.optional(s.string()),
    value: s.optional(s.string()),
    ttl: s.optionalNullable(s.string()),
    priority: s.optionalNullable(s.int()),
    reason: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);
