import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";

export type MemberRoleUpdateResponse = {
  userId?: string;
  role?: Role;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberRoleUpdateResponseSchema: Schema<MemberRoleUpdateResponse> =
  s.object<MemberRoleUpdateResponse>(
    {
      userId: s.optional(s.string()),
      role: s.optional(s.lazy(() => roleSchema)),
      _keysMap: {
        userId: "user_id",
      },
    },
    { additionalProperties: s.json() },
  );
