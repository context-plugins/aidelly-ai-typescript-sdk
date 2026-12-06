import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAidellyPublicCalendarApi = {
  deleted?: boolean;
  shareLinkId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicCalendarApiSchema: Schema<DataAidellyPublicCalendarApi> =
  s.object<DataAidellyPublicCalendarApi>(
    {
      deleted: s.optional(s.boolean()),
      shareLinkId: s.optional(s.string()),
      _keysMap: {
        shareLinkId: "share_link_id",
      },
    },
    { additionalProperties: s.json() },
  );
