import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { photoSchema, type Photo } from "./photo.js";

export type DataAidellyPublicPhotosApi = {
  photo?: Photo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicPhotosApiSchema: Schema<DataAidellyPublicPhotosApi> =
  s.object<DataAidellyPublicPhotosApi>(
    {
      photo: s.optional(s.lazy(() => photoSchema)),
    },
    { additionalProperties: s.json() },
  );
