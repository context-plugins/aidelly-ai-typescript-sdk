import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Upload = {
  /** One-time write URL for uploading bytes only. Do not use for post publishing. */
  signedUrl?: string | null;
  token?: string | null;
  path?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uploadSchema: Schema<Upload> = s.object<Upload>(
  {
    signedUrl: s.optionalNullable(s.string()),
    token: s.optionalNullable(s.string()),
    path: s.optional(s.string()),
    _keysMap: {
      signedUrl: "signed_url",
    },
  },
  { additionalProperties: s.json() },
);
