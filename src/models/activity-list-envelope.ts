import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicActivityApiSchema,
  type DataAidellyPublicActivityApi,
} from "./data-aidelly-public-activity-api.js";

export type ActivityListEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataAidellyPublicActivityApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activityListEnvelopeSchema: Schema<ActivityListEnvelope> = s.object<ActivityListEnvelope>(
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: s.optional(s.lazy(() => dataAidellyPublicActivityApiSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);
