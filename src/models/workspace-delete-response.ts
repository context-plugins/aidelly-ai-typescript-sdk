import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspaceDeleteResponse = {
  workspaceId?: string;
  deleted?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceDeleteResponseSchema: Schema<WorkspaceDeleteResponse> =
  s.object<WorkspaceDeleteResponse>(
    {
      workspaceId: s.optional(s.string()),
      deleted: s.optional(s.boolean()),
      _keysMap: {
        workspaceId: "workspace_id",
      },
    },
    { additionalProperties: s.json() },
  );
