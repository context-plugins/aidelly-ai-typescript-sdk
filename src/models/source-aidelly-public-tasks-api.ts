import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SourceAidellyPublicTasksApi = {
  Manual: "manual",
  Suggestion: "suggestion",
  Recurring: "recurring",
} as const;
export type SourceAidellyPublicTasksApi =
  | (typeof SourceAidellyPublicTasksApi)[keyof typeof SourceAidellyPublicTasksApi]
  | (string & {});

export const sourceAidellyPublicTasksApiSchema: EnumSchema<SourceAidellyPublicTasksApi> =
  s.enumOf<SourceAidellyPublicTasksApi>(SourceAidellyPublicTasksApi);
