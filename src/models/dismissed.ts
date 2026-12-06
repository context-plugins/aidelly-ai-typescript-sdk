import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Dismissed = {
  True: "true",
  False: "false",
} as const;
export type Dismissed = (typeof Dismissed)[keyof typeof Dismissed] | (string & {});

export const dismissedSchema: EnumSchema<Dismissed> = s.enumOf<Dismissed>(Dismissed);
