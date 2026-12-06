import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Target Brain. workspace (default) saves memory-backed knowledge to the selected workspace. agency
 * saves to the agency Brain shared with the agency's client workspaces; it needs the agency owner,
 * or Agency Team staff with manage_agency_brain, on the Agency plan. Agency entries have no
 * memory_id; use entry.id.
 */
export const ScopeBrainEntriesRequest = {
  Workspace: "workspace",
  Agency: "agency",
} as const;
export type ScopeBrainEntriesRequest =
  | (typeof ScopeBrainEntriesRequest)[keyof typeof ScopeBrainEntriesRequest]
  | (string & {});

export const scopeBrainEntriesRequestSchema: EnumSchema<ScopeBrainEntriesRequest> =
  s.enumOf<ScopeBrainEntriesRequest>(ScopeBrainEntriesRequest);
