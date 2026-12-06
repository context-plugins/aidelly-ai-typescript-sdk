import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BrainEntriesArchiveRequest = {
  /** true archives the entry; false restores it. */
  archived: boolean;
};

export const brainEntriesArchiveRequestSchema: Schema<BrainEntriesArchiveRequest> =
  s.object<BrainEntriesArchiveRequest>({
    archived: s.boolean(),
  });
