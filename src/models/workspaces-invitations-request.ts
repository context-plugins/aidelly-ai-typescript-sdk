import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  RoleWorkspacesInvitationsRequest,
  roleWorkspacesInvitationsRequestSchema,
} from "./role-workspaces-invitations-request.js";

export type WorkspacesInvitationsRequest = {
  email: string;
  /** @default RoleWorkspacesInvitationsRequest.Member */
  role?: RoleWorkspacesInvitationsRequest;
  /** @default true */
  sendEmail?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspacesInvitationsRequestProperties: s.Shape<WorkspacesInvitationsRequest> = {
  email: s.string(),
  role: s.defaulted(roleWorkspacesInvitationsRequestSchema, RoleWorkspacesInvitationsRequest.Member),
  sendEmail: s.defaulted(s.boolean(), true),
  _keysMap: {
    sendEmail: "send_email",
  },
};

export const workspacesInvitationsRequestInternalSchema: Schema<WorkspacesInvitationsRequest> =
  s.object<WorkspacesInvitationsRequest>(workspacesInvitationsRequestProperties, {
    additionalProperties: s.json(),
  });

export const workspacesInvitationsRequestSchema: Schema<WorkspacesInvitationsRequest> = s.lazySchema(() =>
  s.object<WorkspacesInvitationsRequest>(
    {
      ...workspacesInvitationsRequestProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
