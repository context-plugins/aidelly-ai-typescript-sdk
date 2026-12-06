import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAidellyPublicEcommerceApi = {
  Active: "active",
  Syncing: "syncing",
  Errored: "errored",
  Disconnected: "disconnected",
} as const;
export type StatusAidellyPublicEcommerceApi =
  | (typeof StatusAidellyPublicEcommerceApi)[keyof typeof StatusAidellyPublicEcommerceApi]
  | (string & {});

export const statusAidellyPublicEcommerceApiSchema: EnumSchema<StatusAidellyPublicEcommerceApi> =
  s.enumOf<StatusAidellyPublicEcommerceApi>(StatusAidellyPublicEcommerceApi);
