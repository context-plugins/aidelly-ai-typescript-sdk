import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outcomeSchema, type Outcome } from "./outcome.js";

export type Attempt = {
  id?: string;
  workspaceId?: string | null;
  platform?: string;
  initiatedByUserId?: string | null;
  outcome?: Outcome;
  errorCode?: string | null;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attemptSchema: Schema<Attempt> = s.object<Attempt>(
  {
    id: s.optional(s.string()),
    workspaceId: s.optionalNullable(s.string()),
    platform: s.optional(s.string()),
    initiatedByUserId: s.optionalNullable(s.string()),
    outcome: s.optional(s.lazy(() => outcomeSchema)),
    errorCode: s.optionalNullable(s.string()),
    createdAt: s.optional(s.dateTime()),
    _keysMap: {
      workspaceId: "workspace_id",
      initiatedByUserId: "initiated_by_user_id",
      errorCode: "error_code",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
