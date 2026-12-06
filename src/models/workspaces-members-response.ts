import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipsListResponseInternalSchema,
  membershipsListResponseSchema,
  type MembershipsListResponse,
} from "./memberships-list-response.js";

export type WorkspacesMembersResponse = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: MembershipsListResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspacesMembersResponseProperties: s.Shape<WorkspacesMembersResponse> = {
  success: s.defaulted(s.literal(true), true),
  requestId: s.string(),
  data: s.optional(s.lazy(() => membershipsListResponseInternalSchema)),
  _keysMap: {
    requestId: "request_id",
  },
};

export const workspacesMembersResponseInternalSchema: Schema<WorkspacesMembersResponse> =
  s.object<WorkspacesMembersResponse>(workspacesMembersResponseProperties, {
    additionalProperties: s.json(),
  });

export const workspacesMembersResponseSchema: Schema<WorkspacesMembersResponse> = s.lazySchema(() =>
  s.object<WorkspacesMembersResponse>(
    {
      ...workspacesMembersResponseProperties,
      data: s.optional(s.lazy(() => membershipsListResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
