import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ActionAidellyPublicPostApprovalsApi = {
  Approve: "approve",
  Reject: "reject",
  ReturnToDraft: "return_to_draft",
  Comment: "comment",
} as const;
export type ActionAidellyPublicPostApprovalsApi =
  | (typeof ActionAidellyPublicPostApprovalsApi)[keyof typeof ActionAidellyPublicPostApprovalsApi]
  | (string & {});

export const actionAidellyPublicPostApprovalsApiSchema: EnumSchema<ActionAidellyPublicPostApprovalsApi> =
  s.enumOf<ActionAidellyPublicPostApprovalsApi>(ActionAidellyPublicPostApprovalsApi);
