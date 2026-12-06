import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  approvalSettingsResponseSchema,
  type ApprovalSettingsResponse,
} from "./approval-settings-response.js";

export type WorkspacesApprovalSettingsResponseUpdateApprovalSettings = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: ApprovalSettingsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesApprovalSettingsResponseUpdateApprovalSettingsSchema: Schema<WorkspacesApprovalSettingsResponseUpdateApprovalSettings> =
  s.object<WorkspacesApprovalSettingsResponseUpdateApprovalSettings>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => approvalSettingsResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
