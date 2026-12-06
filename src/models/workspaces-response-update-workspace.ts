import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataWithWorkspaceSchema, type DataWithWorkspace } from "./data-with-workspace.js";

export type WorkspacesResponseUpdateWorkspace = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataWithWorkspace;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesResponseUpdateWorkspaceSchema: Schema<WorkspacesResponseUpdateWorkspace> =
  s.object<WorkspacesResponseUpdateWorkspace>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => dataWithWorkspaceSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
