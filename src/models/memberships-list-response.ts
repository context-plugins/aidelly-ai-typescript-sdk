import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workspaceInvitationInternalSchema,
  workspaceInvitationSchema,
  type WorkspaceInvitation,
} from "./workspace-invitation.js";
import {
  workspaceMembershipInternalSchema,
  workspaceMembershipSchema,
  type WorkspaceMembership,
} from "./workspace-membership.js";

export type MembershipsListResponse = {
  memberships?: WorkspaceMembership[];
  invitations?: WorkspaceInvitation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const membershipsListResponseProperties: s.Shape<MembershipsListResponse> = {
  memberships: s.optional(s.array(s.lazy(() => workspaceMembershipInternalSchema))),
  invitations: s.optional(s.array(s.lazy(() => workspaceInvitationInternalSchema))),
};

export const membershipsListResponseInternalSchema: Schema<MembershipsListResponse> =
  s.object<MembershipsListResponse>(membershipsListResponseProperties, { additionalProperties: s.json() });

export const membershipsListResponseSchema: Schema<MembershipsListResponse> = s.lazySchema(() =>
  s.object<MembershipsListResponse>(
    {
      ...membershipsListResponseProperties,
      memberships: s.optional(s.array(s.lazy(() => workspaceMembershipSchema))),
      invitations: s.optional(s.array(s.lazy(() => workspaceInvitationSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
