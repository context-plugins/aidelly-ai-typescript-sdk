import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicPhotosApiSchema,
  type DataAidellyPublicPhotosApi,
} from "./data-aidelly-public-photos-api.js";

export type CreatePhotoResponse = {
  success: boolean;
  requestId: string;
  data?: DataAidellyPublicPhotosApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPhotoResponseSchema: Schema<CreatePhotoResponse> = s.object<CreatePhotoResponse>(
  {
    success: s.boolean(),
    requestId: s.string(),
    data: s.optional(s.lazy(() => dataAidellyPublicPhotosApiSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);
