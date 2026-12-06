import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DraftKind = {
  Post: "post",
  Thread: "thread",
} as const;
export type DraftKind = (typeof DraftKind)[keyof typeof DraftKind] | (string & {});

export const draftKindSchema: EnumSchema<DraftKind> = s.enumOf<DraftKind>(DraftKind);
