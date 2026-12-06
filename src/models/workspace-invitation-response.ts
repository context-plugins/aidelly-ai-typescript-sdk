import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailDeliverySchema, type EmailDelivery } from "./email-delivery.js";

export type WorkspaceInvitationResponse = {
  invitationId?: string;
  expiresAt?: Date;
  invitationUrl?: string;
  emailDelivery?: EmailDelivery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspaceInvitationResponseProperties: s.Shape<WorkspaceInvitationResponse> = {
  invitationId: s.optional(s.string()),
  expiresAt: s.optional(s.dateTime()),
  invitationUrl: s.optional(s.string()),
  emailDelivery: s.optional(s.lazy(() => emailDeliverySchema)),
  _keysMap: {
    invitationId: "invitation_id",
    expiresAt: "expires_at",
    invitationUrl: "invitation_url",
    emailDelivery: "email_delivery",
  },
};

export const workspaceInvitationResponseInternalSchema: Schema<WorkspaceInvitationResponse> =
  s.object<WorkspaceInvitationResponse>(workspaceInvitationResponseProperties, {
    additionalProperties: s.json(),
  });

export const workspaceInvitationResponseSchema: Schema<WorkspaceInvitationResponse> = s.lazySchema(() =>
  s.object<WorkspaceInvitationResponse>(
    {
      ...workspaceInvitationResponseProperties,
      invitationUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
