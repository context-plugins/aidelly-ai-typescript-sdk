import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataEcommerceStoresSyncResponse = {
  syncJobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataEcommerceStoresSyncResponseSchema: Schema<DataEcommerceStoresSyncResponse> =
  s.object<DataEcommerceStoresSyncResponse>(
    {
      syncJobId: s.optional(s.string()),
      _keysMap: {
        syncJobId: "sync_job_id",
      },
    },
    { additionalProperties: s.json() },
  );
