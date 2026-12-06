import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAidellyPublicPostsApiSchema,
  type TypeAidellyPublicPostsApi,
} from "./type-aidelly-public-posts-api.js";

export type MediumContentWithOptionalReadUrl = {
  /** Publishable media URL. Use `read_url` returned by `POST /media/upload-url`. */
  url?: string;
  /** MCP-friendly alias for `url`. */
  readUrl?: string;
  /**
   * Media id returned by `POST /media/upload-url`. Accepted when `url`/`read_url` is not available.
   */
  mediaId: string;
  /**
   * Attachment kind. Optional — resolved from the media-library row when omitted. `document` is
   * LinkedIn-only.
   */
  type?: TypeAidellyPublicPostsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mediumContentWithOptionalReadUrlProperties: s.Shape<MediumContentWithOptionalReadUrl> = {
  url: s.optional(s.string()),
  readUrl: s.optional(s.string()),
  mediaId: s.string(),
  type: s.optional(s.lazy(() => typeAidellyPublicPostsApiSchema)),
  _keysMap: {
    readUrl: "read_url",
    mediaId: "media_id",
  },
};

export const mediumContentWithOptionalReadUrlInternalSchema: Schema<MediumContentWithOptionalReadUrl> =
  s.object<MediumContentWithOptionalReadUrl>(mediumContentWithOptionalReadUrlProperties, {
    additionalProperties: s.json(),
  });

export const mediumContentWithOptionalReadUrlSchema: Schema<MediumContentWithOptionalReadUrl> = s.lazySchema(
  () =>
    s.object<MediumContentWithOptionalReadUrl>(
      {
        ...mediumContentWithOptionalReadUrlProperties,
        url: s.optional(s.string().check(s.url())),
        readUrl: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
);
