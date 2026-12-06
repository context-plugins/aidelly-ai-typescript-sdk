import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RepurposeJobStatus = {
  Pending: "pending",
  Processing: "processing",
  Ready: "ready",
  Failed: "failed",
} as const;
export type RepurposeJobStatus = (typeof RepurposeJobStatus)[keyof typeof RepurposeJobStatus] | (string & {});

export const repurposeJobStatusSchema: EnumSchema<RepurposeJobStatus> =
  s.enumOf<RepurposeJobStatus>(RepurposeJobStatus);
