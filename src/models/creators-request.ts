import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  platformAidellyPublicCreatorsApiSchema,
  type PlatformAidellyPublicCreatorsApi,
} from "./platform-aidelly-public-creators-api.js";

export type CreatorsRequest = {
  handle: string;
  platform: PlatformAidellyPublicCreatorsApi;
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const creatorsRequestProperties: s.Shape<CreatorsRequest> = {
  handle: s.string(),
  platform: platformAidellyPublicCreatorsApiSchema,
  displayName: s.optional(s.string()),
  _keysMap: {
    displayName: "display_name",
  },
};

export const creatorsRequestInternalSchema: Schema<CreatorsRequest> = s.object<CreatorsRequest>(
  creatorsRequestProperties,
  { additionalProperties: s.json() },
);

export const creatorsRequestSchema: Schema<CreatorsRequest> = s.lazySchema(() =>
  s.object<CreatorsRequest>(
    {
      ...creatorsRequestProperties,
      handle: s.string().check(s.minLength(1), s.maxLength(80)),
      displayName: s.optional(s.string().check(s.maxLength(120))),
    },
    { additionalProperties: s.json() },
  ),
);
