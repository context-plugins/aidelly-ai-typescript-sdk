import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Photo = {
  /** Platform-assigned media resource name (e.g. `accounts/X/locations/Y/media/Z`). */
  name?: string | null;
  /** CDN URL Google serves the photo from. */
  googleUrl?: string | null;
  /** The original public URL the photo was uploaded from. */
  sourceUrl?: string | null;
  platform?: string;
  /** Resolved location resource name the photo was attached to. */
  locationName?: string;
  category?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const photoSchema: Schema<Photo> = s.object<Photo>(
  {
    name: s.optionalNullable(s.string()),
    googleUrl: s.optionalNullable(s.string()),
    sourceUrl: s.optionalNullable(s.string()),
    platform: s.optional(s.string()),
    locationName: s.optional(s.string()),
    category: s.optional(s.string()),
    _keysMap: {
      googleUrl: "google_url",
      sourceUrl: "source_url",
      locationName: "location_name",
    },
  },
  { additionalProperties: s.json() },
);
