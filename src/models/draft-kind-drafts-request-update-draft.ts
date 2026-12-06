import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Draft composition type. */
export const DraftKindDraftsRequestUpdateDraft = {
  Post: "post",
  Thread: "thread",
} as const;
export type DraftKindDraftsRequestUpdateDraft =
  | (typeof DraftKindDraftsRequestUpdateDraft)[keyof typeof DraftKindDraftsRequestUpdateDraft]
  | (string & {});

export const draftKindDraftsRequestUpdateDraftSchema: EnumSchema<DraftKindDraftsRequestUpdateDraft> =
  s.enumOf<DraftKindDraftsRequestUpdateDraft>(DraftKindDraftsRequestUpdateDraft);
