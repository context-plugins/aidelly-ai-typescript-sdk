import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicApprovalSettingsApiSchema,
  type DataAidellyPublicApprovalSettingsApi,
} from "./data-aidelly-public-approval-settings-api.js";

export type WorkspacesApprovalSettingsResponse = {
  success?: boolean;
  data?: DataAidellyPublicApprovalSettingsApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesApprovalSettingsResponseSchema: Schema<WorkspacesApprovalSettingsResponse> =
  s.object<WorkspacesApprovalSettingsResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataAidellyPublicApprovalSettingsApiSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
