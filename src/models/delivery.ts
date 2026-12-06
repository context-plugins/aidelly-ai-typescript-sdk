import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type Delivery = {
  state?: State;
  /** Always false on create; confirm via GET /posts/{id}. */
  confirmed?: boolean;
  pollAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const deliveryProperties: s.Shape<Delivery> = {
  state: s.optional(s.lazy(() => stateSchema)),
  confirmed: s.optional(s.boolean()),
  pollAfterSeconds: s.optional(s.int()),
  _keysMap: {
    pollAfterSeconds: "poll_after_seconds",
  },
};

export const deliveryInternalSchema: Schema<Delivery> = s.object<Delivery>(deliveryProperties, {
  additionalProperties: s.json(),
});

export const deliverySchema: Schema<Delivery> = s.lazySchema(() =>
  s.object<Delivery>(
    {
      ...deliveryProperties,
      pollAfterSeconds: s.optional(s.int().check(s.gte(1))),
    },
    { additionalProperties: s.json() },
  ),
);
