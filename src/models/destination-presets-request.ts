import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelDestinationPresetsRequestSchema,
  type ChannelDestinationPresetsRequest,
} from "./channel-destination-presets-request.js";
import {
  defaultsDestinationPresetsRequestSchema,
  type DefaultsDestinationPresetsRequest,
} from "./defaults-destination-presets-request.js";

export type DestinationPresetsRequest = {
  /** Preset name */
  name: string;
  /** Per-channel transformations */
  channels: ChannelDestinationPresetsRequest[];
  /** Default transformations for all channels */
  defaults?: DefaultsDestinationPresetsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const destinationPresetsRequestProperties: s.Shape<DestinationPresetsRequest> = {
  name: s.string(),
  channels: s.array(s.lazy(() => channelDestinationPresetsRequestSchema)),
  defaults: s.optional(s.lazy(() => defaultsDestinationPresetsRequestSchema)),
};

export const destinationPresetsRequestInternalSchema: Schema<DestinationPresetsRequest> =
  s.object<DestinationPresetsRequest>(destinationPresetsRequestProperties, {
    additionalProperties: s.json(),
  });

export const destinationPresetsRequestSchema: Schema<DestinationPresetsRequest> = s.lazySchema(() =>
  s.object<DestinationPresetsRequest>(
    {
      ...destinationPresetsRequestProperties,
      name: s.string().check(s.minLength(1), s.maxLength(255)),
      channels: s
        .array(s.lazy(() => channelDestinationPresetsRequestSchema))
        .check(s.minLength(1), s.maxLength(12)),
    },
    { additionalProperties: s.json() },
  ),
);
