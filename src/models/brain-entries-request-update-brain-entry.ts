import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type BrainEntriesRequestUpdateBrainEntry = {
  type?: Type;
  title?: string;
  content?: string;
  tags?: string[];
  platforms?: string[];
  importance?: number;
  /**
   * Pin or unpin the entry. pinned=true is not supported for agency entries (400
   * BRAIN_AGENCY_PIN_UNSUPPORTED); false unpins.
   */
  pinned?: boolean;
  /** End of validity (ISO 8601 date-time). REST callers may send null to clear it. */
  validUntil?: Date | null;
};

const brainEntriesRequestUpdateBrainEntryProperties: s.Shape<BrainEntriesRequestUpdateBrainEntry> = {
  type: s.optional(s.lazy(() => typeSchema)),
  title: s.optional(s.string()),
  content: s.optional(s.string()),
  tags: s.optional(s.array(s.string())),
  platforms: s.optional(s.array(s.string())),
  importance: s.optional(s.int()),
  pinned: s.optional(s.boolean()),
  validUntil: s.optionalNullable(s.dateTime()),
  _keysMap: {
    validUntil: "valid_until",
  },
};

export const brainEntriesRequestUpdateBrainEntryInternalSchema: Schema<BrainEntriesRequestUpdateBrainEntry> =
  s.object<BrainEntriesRequestUpdateBrainEntry>(brainEntriesRequestUpdateBrainEntryProperties);

export const brainEntriesRequestUpdateBrainEntrySchema: Schema<BrainEntriesRequestUpdateBrainEntry> =
  s.lazySchema(() =>
    s.object<BrainEntriesRequestUpdateBrainEntry>({
      ...brainEntriesRequestUpdateBrainEntryProperties,
      title: s.optional(s.string().check(s.minLength(1), s.maxLength(200))),
      content: s.optional(s.string().check(s.minLength(1), s.maxLength(5000))),
      tags: s.optional(s.array(s.string().check(s.maxLength(40))).check(s.maxLength(20))),
      platforms: s.optional(s.array(s.string().check(s.maxLength(40))).check(s.maxLength(20))),
      importance: s.optional(s.int().check(s.gte(1), s.lte(10))),
    }),
  );
