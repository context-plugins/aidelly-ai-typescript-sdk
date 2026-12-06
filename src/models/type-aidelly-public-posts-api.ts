import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Attachment kind. Optional — resolved from the media-library row when omitted. `document` is
 * LinkedIn-only.
 */
export const TypeAidellyPublicPostsApi = {
  Image: "image",
  Video: "video",
  Gif: "gif",
  Document: "document",
} as const;
export type TypeAidellyPublicPostsApi =
  | (typeof TypeAidellyPublicPostsApi)[keyof typeof TypeAidellyPublicPostsApi]
  | (string & {});

export const typeAidellyPublicPostsApiSchema: EnumSchema<TypeAidellyPublicPostsApi> =
  s.enumOf<TypeAidellyPublicPostsApi>(TypeAidellyPublicPostsApi);
