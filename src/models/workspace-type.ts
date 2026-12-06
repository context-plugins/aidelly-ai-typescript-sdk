import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const WorkspaceType = {
  Traditional: "traditional",
  Agentic: "agentic",
} as const;
export type WorkspaceType = (typeof WorkspaceType)[keyof typeof WorkspaceType] | (string & {});

export const workspaceTypeSchema: EnumSchema<WorkspaceType> = s.enumOf<WorkspaceType>(WorkspaceType);
