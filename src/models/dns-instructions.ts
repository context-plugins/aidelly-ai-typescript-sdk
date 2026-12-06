import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

/** DNS records required for domain verification. */
export type DnsInstructions = {
  /** DNS provider (e.g., 'vercel'). */
  provider?: string;
  /** Hostname to configure. */
  hostname?: string;
  records?: RecordModel[];
  /** Alternative DNS records if primary fails. */
  fallbackRecords?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsInstructionsSchema: Schema<DnsInstructions> = s.object<DnsInstructions>(
  {
    provider: s.optional(s.string()),
    hostname: s.optional(s.string()),
    records: s.optional(s.array(s.lazy(() => recordModelSchema))),
    fallbackRecords: s.optional(s.array(s.record(s.string(), s.unknown()))),
  },
  { additionalProperties: s.json() },
);
