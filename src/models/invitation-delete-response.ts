import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvitationDeleteResponse = {
  invitationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invitationDeleteResponseSchema: Schema<InvitationDeleteResponse> =
  s.object<InvitationDeleteResponse>(
    {
      invitationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
      _keysMap: {
        invitationId: "invitation_id",
        workspaceId: "workspace_id",
      },
    },
    { additionalProperties: s.json() },
  );
