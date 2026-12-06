import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsInstructionsSchema, type DnsInstructions } from "./dns-instructions.js";
import {
  statusAidellyPublicWhiteLabelApiSchema,
  type StatusAidellyPublicWhiteLabelApi,
} from "./status-aidelly-public-white-label-api.js";

/** Current custom domain status and DNS instructions (read-only). */
export type WhiteLabelDomainWhiteLabelConfig = {
  /** Custom domain hostname. */
  hostname?: string | null;
  /** Domain verification status. */
  status?: StatusAidellyPublicWhiteLabelApi;
  /** ISO timestamp when domain was verified. */
  verifiedAt?: Date | null;
  /** DNS records required for domain verification. */
  dnsInstructions?: DnsInstructions | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const whiteLabelDomainWhiteLabelConfigSchema: Schema<WhiteLabelDomainWhiteLabelConfig> =
  s.object<WhiteLabelDomainWhiteLabelConfig>(
    {
      hostname: s.optionalNullable(s.string()),
      status: s.optional(s.lazy(() => statusAidellyPublicWhiteLabelApiSchema)),
      verifiedAt: s.optionalNullable(s.dateTime()),
      dnsInstructions: s.optionalNullable(s.lazy(() => dnsInstructionsSchema)),
      _keysMap: {
        verifiedAt: "verified_at",
        dnsInstructions: "dns_instructions",
      },
    },
    { additionalProperties: s.json() },
  );
