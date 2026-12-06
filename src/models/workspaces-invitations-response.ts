import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workspaceInvitationResponseInternalSchema,
  workspaceInvitationResponseSchema,
  type WorkspaceInvitationResponse,
} from "./workspace-invitation-response.js";

export type WorkspacesInvitationsResponse = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: WorkspaceInvitationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspacesInvitationsResponseProperties: s.Shape<WorkspacesInvitationsResponse> = {
  success: s.defaulted(s.literal(true), true),
  requestId: s.string(),
  data: s.optional(s.lazy(() => workspaceInvitationResponseInternalSchema)),
  _keysMap: {
    requestId: "request_id",
  },
};

export const workspacesInvitationsResponseInternalSchema: Schema<WorkspacesInvitationsResponse> =
  s.object<WorkspacesInvitationsResponse>(workspacesInvitationsResponseProperties, {
    additionalProperties: s.json(),
  });

export const workspacesInvitationsResponseSchema: Schema<WorkspacesInvitationsResponse> = s.lazySchema(() =>
  s.object<WorkspacesInvitationsResponse>(
    {
      ...workspacesInvitationsResponseProperties,
      data: s.optional(s.lazy(() => workspaceInvitationResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
