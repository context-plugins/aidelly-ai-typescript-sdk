import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Text extraction status. */
export const StatusListBrainDocuments = {
  Pending: "pending",
  Processing: "processing",
  Completed: "completed",
  Failed: "failed",
} as const;
export type StatusListBrainDocuments =
  | (typeof StatusListBrainDocuments)[keyof typeof StatusListBrainDocuments]
  | (string & {});

export const statusListBrainDocumentsSchema: EnumSchema<StatusListBrainDocuments> =
  s.enumOf<StatusListBrainDocuments>(StatusListBrainDocuments);
