import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAidellyPublicPostsApiSchema,
  type TypeAidellyPublicPostsApi,
} from "./type-aidelly-public-posts-api.js";

export type MediumContent = {
  /** Publishable media URL. Use `read_url` returned by `POST /media/upload-url`. */
  url?: string;
  /** MCP-friendly alias for `url`. */
  readUrl: string;
  /**
   * Media id returned by `POST /media/upload-url`. Accepted when `url`/`read_url` is not available.
   */
  mediaId?: string;
  /**
   * Attachment kind. Optional — resolved from the media-library row when omitted. `document` is
   * LinkedIn-only.
   */
  type?: TypeAidellyPublicPostsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mediumContentProperties: s.Shape<MediumContent> = {
  url: s.optional(s.string()),
  readUrl: s.string(),
  mediaId: s.optional(s.string()),
  type: s.optional(s.lazy(() => typeAidellyPublicPostsApiSchema)),
  _keysMap: {
    readUrl: "read_url",
    mediaId: "media_id",
  },
};

export const mediumContentInternalSchema: Schema<MediumContent> = s.object<MediumContent>(
  mediumContentProperties,
  { additionalProperties: s.json() },
);

export const mediumContentSchema: Schema<MediumContent> = s.lazySchema(() =>
  s.object<MediumContent>(
    {
      ...mediumContentProperties,
      url: s.optional(s.string().check(s.url())),
      readUrl: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
