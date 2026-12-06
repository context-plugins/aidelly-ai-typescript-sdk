import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  whiteLabelConfigInternalSchema,
  whiteLabelConfigSchema,
  type WhiteLabelConfig,
} from "./white-label-config.js";

export type WhiteLabelConfigEnvelope = {
  /** @default true */
  success?: true;
  data: WhiteLabelConfig;
  requestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whiteLabelConfigEnvelopeProperties: s.Shape<WhiteLabelConfigEnvelope> = {
  success: s.defaulted(s.literal(true), true),
  data: whiteLabelConfigInternalSchema,
  requestId: s.string(),
  _keysMap: {
    requestId: "request_id",
  },
};

export const whiteLabelConfigEnvelopeInternalSchema: Schema<WhiteLabelConfigEnvelope> =
  s.object<WhiteLabelConfigEnvelope>(whiteLabelConfigEnvelopeProperties, { additionalProperties: s.json() });

export const whiteLabelConfigEnvelopeSchema: Schema<WhiteLabelConfigEnvelope> = s.lazySchema(() =>
  s.object<WhiteLabelConfigEnvelope>(
    {
      ...whiteLabelConfigEnvelopeProperties,
      data: whiteLabelConfigSchema,
    },
    { additionalProperties: s.json() },
  ),
);
