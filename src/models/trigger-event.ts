import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TriggerEvent = {
  Comment: "comment",
  Dm: "dm",
} as const;
export type TriggerEvent = (typeof TriggerEvent)[keyof typeof TriggerEvent] | (string & {});

export const triggerEventSchema: EnumSchema<TriggerEvent> = s.enumOf<TriggerEvent>(TriggerEvent);
