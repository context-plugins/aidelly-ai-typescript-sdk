import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAidellyPublicPostsApi = {
  Created: "created",
  Failed: "failed",
} as const;
export type StatusAidellyPublicPostsApi =
  | (typeof StatusAidellyPublicPostsApi)[keyof typeof StatusAidellyPublicPostsApi]
  | (string & {});

export const statusAidellyPublicPostsApiSchema: EnumSchema<StatusAidellyPublicPostsApi> =
  s.enumOf<StatusAidellyPublicPostsApi>(StatusAidellyPublicPostsApi);
