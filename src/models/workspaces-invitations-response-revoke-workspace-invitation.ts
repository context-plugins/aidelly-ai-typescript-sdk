import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invitationDeleteResponseSchema,
  type InvitationDeleteResponse,
} from "./invitation-delete-response.js";

export type WorkspacesInvitationsResponseRevokeWorkspaceInvitation = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: InvitationDeleteResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesInvitationsResponseRevokeWorkspaceInvitationSchema: Schema<WorkspacesInvitationsResponseRevokeWorkspaceInvitation> =
  s.object<WorkspacesInvitationsResponseRevokeWorkspaceInvitation>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => invitationDeleteResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
