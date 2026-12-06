import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAgencyOverviewResponseSchema,
  type DataAgencyOverviewResponse,
} from "./data-agency-overview-response.js";

export type AgencyOverviewResponse = {
  success?: boolean;
  data?: DataAgencyOverviewResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agencyOverviewResponseSchema: Schema<AgencyOverviewResponse> = s.object<AgencyOverviewResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataAgencyOverviewResponseSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);
