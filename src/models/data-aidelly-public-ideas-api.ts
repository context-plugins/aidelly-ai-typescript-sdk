import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ideaInternalSchema, ideaSchema, type Idea } from "./idea.js";

export type DataAidellyPublicIdeasApi = {
  idea: Idea;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataAidellyPublicIdeasApiProperties: s.Shape<DataAidellyPublicIdeasApi> = {
  idea: ideaInternalSchema,
};

export const dataAidellyPublicIdeasApiInternalSchema: Schema<DataAidellyPublicIdeasApi> =
  s.object<DataAidellyPublicIdeasApi>(dataAidellyPublicIdeasApiProperties, {
    additionalProperties: s.json(),
  });

export const dataAidellyPublicIdeasApiSchema: Schema<DataAidellyPublicIdeasApi> = s.lazySchema(() =>
  s.object<DataAidellyPublicIdeasApi>(
    {
      ...dataAidellyPublicIdeasApiProperties,
      idea: ideaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
