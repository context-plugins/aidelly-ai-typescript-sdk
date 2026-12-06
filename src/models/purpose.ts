import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Purpose = {
  Caption: "caption",
  Rewrite: "rewrite",
  Adapt: "adapt",
  Repurpose: "repurpose",
  Thread: "thread",
  Comment: "comment",
  Hashtags: "hashtags",
  Chat: "chat",
  DmReply: "dm_reply",
  Idea: "idea",
  BulkFill: "bulk_fill",
  Qc: "qc",
  Mcp: "mcp",
  Generic: "generic",
} as const;
export type Purpose = (typeof Purpose)[keyof typeof Purpose] | (string & {});

export const purposeSchema: EnumSchema<Purpose> = s.enumOf<Purpose>(Purpose);
