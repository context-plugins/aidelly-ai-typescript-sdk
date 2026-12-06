import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicCampaignsApiSchema,
  type DataAidellyPublicCampaignsApi,
} from "./data-aidelly-public-campaigns-api.js";

export type CampaignsResponse = {
  success?: boolean;
  data?: DataAidellyPublicCampaignsApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignsResponseSchema: Schema<CampaignsResponse> = s.object<CampaignsResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataAidellyPublicCampaignsApiSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);
