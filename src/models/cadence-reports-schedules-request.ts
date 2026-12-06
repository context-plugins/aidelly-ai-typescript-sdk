import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CadenceReportsSchedulesRequest = {
  Daily: "daily",
  Weekly: "weekly",
  Biweekly: "biweekly",
  Monthly: "monthly",
} as const;
export type CadenceReportsSchedulesRequest =
  | (typeof CadenceReportsSchedulesRequest)[keyof typeof CadenceReportsSchedulesRequest]
  | (string & {});

export const cadenceReportsSchedulesRequestSchema: EnumSchema<CadenceReportsSchedulesRequest> =
  s.enumOf<CadenceReportsSchedulesRequest>(CadenceReportsSchedulesRequest);
