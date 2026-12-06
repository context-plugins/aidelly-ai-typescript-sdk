import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAidellyPublicLinksApi = {
  deleted?: boolean;
  linkId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicLinksApiSchema: Schema<DataAidellyPublicLinksApi> =
  s.object<DataAidellyPublicLinksApi>(
    {
      deleted: s.optional(s.boolean()),
      linkId: s.optional(s.string()),
      _keysMap: {
        linkId: "link_id",
      },
    },
    { additionalProperties: s.json() },
  );
