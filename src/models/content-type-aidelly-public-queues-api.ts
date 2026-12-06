import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of content being queued */
export const ContentTypeAidellyPublicQueuesApi = {
  GeneratedContent: "generated_content",
  MediaItem: "media_item",
  Draft: "draft",
} as const;
export type ContentTypeAidellyPublicQueuesApi =
  | (typeof ContentTypeAidellyPublicQueuesApi)[keyof typeof ContentTypeAidellyPublicQueuesApi]
  | (string & {});

export const contentTypeAidellyPublicQueuesApiSchema: EnumSchema<ContentTypeAidellyPublicQueuesApi> =
  s.enumOf<ContentTypeAidellyPublicQueuesApi>(ContentTypeAidellyPublicQueuesApi);
