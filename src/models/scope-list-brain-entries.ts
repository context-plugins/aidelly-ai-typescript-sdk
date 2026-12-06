import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ScopeListBrainEntries = {
  Workspace: "workspace",
  Agency: "agency",
} as const;
export type ScopeListBrainEntries =
  | (typeof ScopeListBrainEntries)[keyof typeof ScopeListBrainEntries]
  | (string & {});

export const scopeListBrainEntriesSchema: EnumSchema<ScopeListBrainEntries> =
  s.enumOf<ScopeListBrainEntries>(ScopeListBrainEntries);
