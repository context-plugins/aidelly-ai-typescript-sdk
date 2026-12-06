import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceDeleteResponseSchema, type WorkspaceDeleteResponse } from "./workspace-delete-response.js";

export type WorkspacesResponseDeleteWorkspace = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: WorkspaceDeleteResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesResponseDeleteWorkspaceSchema: Schema<WorkspacesResponseDeleteWorkspace> =
  s.object<WorkspacesResponseDeleteWorkspace>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => workspaceDeleteResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
