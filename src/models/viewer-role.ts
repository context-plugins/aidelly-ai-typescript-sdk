import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ViewerRole = {
  Owner: "owner",
  Admin: "admin",
  Member: "member",
} as const;
export type ViewerRole = (typeof ViewerRole)[keyof typeof ViewerRole] | (string & {});

export const viewerRoleSchema: EnumSchema<ViewerRole> = s.enumOf<ViewerRole>(ViewerRole);
