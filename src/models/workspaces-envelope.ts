import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicWorkspacesApiSchema,
  type DataAidellyPublicWorkspacesApi,
} from "./data-aidelly-public-workspaces-api.js";

export type WorkspacesEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataAidellyPublicWorkspacesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesEnvelopeSchema: Schema<WorkspacesEnvelope> = s.object<WorkspacesEnvelope>(
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: s.optional(s.lazy(() => dataAidellyPublicWorkspacesApiSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);
