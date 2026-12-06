import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Stage = {
  New: "new",
  Engaged: "engaged",
  Qualifying: "qualifying",
  Qualified: "qualified",
  Disqualified: "disqualified",
} as const;
export type Stage = (typeof Stage)[keyof typeof Stage] | (string & {});

export const stageSchema: EnumSchema<Stage> = s.enumOf<Stage>(Stage);
