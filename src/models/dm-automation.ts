import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DmAutomation = {
  keyword?: string;
  message?: string;
  link?: string;
  commentReply?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dmAutomationSchema: Schema<DmAutomation> = s.object<DmAutomation>(
  {
    keyword: s.optional(s.string()),
    message: s.optional(s.string()),
    link: s.optional(s.string()),
    commentReply: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
