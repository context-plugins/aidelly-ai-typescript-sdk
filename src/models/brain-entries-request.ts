import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { ScopeBrainEntriesRequest, scopeBrainEntriesRequestSchema } from "./scope-brain-entries-request.js";
import { typeSchema, type Type } from "./type.js";

export type BrainEntriesRequest = {
  type: Type;
  title: string;
  content: string;
  tags?: string[];
  platforms?: string[];
  importance?: number;
  /**
   * Pin the entry. Not supported for scope=agency (400 BRAIN_AGENCY_PIN_UNSUPPORTED); pin agency
   * entries in the Brain page.
   */
  pinned?: boolean;
  validUntil?: Date;
  /**
   * Target Brain. workspace (default) saves memory-backed knowledge to the selected workspace.
   * agency saves to the agency Brain shared with the agency's client workspaces; it needs the
   * agency owner, or Agency Team staff with manage_agency_brain, on the Agency plan. Agency entries
   * have no memory_id; use entry.id.
   *
   * @default ScopeBrainEntriesRequest.Workspace
   */
  scope?: ScopeBrainEntriesRequest;
};

const brainEntriesRequestProperties: s.Shape<BrainEntriesRequest> = {
  type: typeSchema,
  title: s.string(),
  content: s.string(),
  tags: s.optional(s.array(s.string())),
  platforms: s.optional(s.array(s.string())),
  importance: s.optional(s.int()),
  pinned: s.optional(s.boolean()),
  validUntil: s.optional(s.dateTime()),
  scope: s.defaulted(scopeBrainEntriesRequestSchema, ScopeBrainEntriesRequest.Workspace),
  _keysMap: {
    validUntil: "valid_until",
  },
};

export const brainEntriesRequestInternalSchema: Schema<BrainEntriesRequest> = s.object<BrainEntriesRequest>(
  brainEntriesRequestProperties,
);

export const brainEntriesRequestSchema: Schema<BrainEntriesRequest> = s.lazySchema(() =>
  s.object<BrainEntriesRequest>({
    ...brainEntriesRequestProperties,
    title: s.string().check(s.minLength(1), s.maxLength(200)),
    content: s.string().check(s.minLength(1), s.maxLength(5000)),
    tags: s.optional(s.array(s.string().check(s.maxLength(40))).check(s.maxLength(20))),
    platforms: s.optional(s.array(s.string().check(s.maxLength(40))).check(s.maxLength(20))),
    importance: s.optional(s.int().check(s.gte(1), s.lte(10))),
  }),
);
