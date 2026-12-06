import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesInvitationsRequestRevokeWorkspaceInvitation = {
  invitationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesInvitationsRequestRevokeWorkspaceInvitationSchema: Schema<WorkspacesInvitationsRequestRevokeWorkspaceInvitation> =
  s.object<WorkspacesInvitationsRequestRevokeWorkspaceInvitation>(
    {
      invitationId: s.string(),
      _keysMap: {
        invitationId: "invitation_id",
      },
    },
    { additionalProperties: s.json() },
  );
