import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ActorTypeListActivity = {
  User: "user",
  System: "system",
  Api: "api",
  Automation: "automation",
} as const;
export type ActorTypeListActivity =
  | (typeof ActorTypeListActivity)[keyof typeof ActorTypeListActivity]
  | (string & {});

export const actorTypeListActivitySchema: EnumSchema<ActorTypeListActivity> =
  s.enumOf<ActorTypeListActivity>(ActorTypeListActivity);
