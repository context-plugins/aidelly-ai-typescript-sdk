import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Draft composition type (default "post"). */
export const DraftKindDraftsRequest = {
  Post: "post",
  Thread: "thread",
} as const;
export type DraftKindDraftsRequest =
  | (typeof DraftKindDraftsRequest)[keyof typeof DraftKindDraftsRequest]
  | (string & {});

export const draftKindDraftsRequestSchema: EnumSchema<DraftKindDraftsRequest> =
  s.enumOf<DraftKindDraftsRequest>(DraftKindDraftsRequest);
