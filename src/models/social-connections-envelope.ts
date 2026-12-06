import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicConnectionsApiSchema,
  type DataAidellyPublicConnectionsApi,
} from "./data-aidelly-public-connections-api.js";

export type SocialConnectionsEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataAidellyPublicConnectionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const socialConnectionsEnvelopeSchema: Schema<SocialConnectionsEnvelope> =
  s.object<SocialConnectionsEnvelope>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => dataAidellyPublicConnectionsApiSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
