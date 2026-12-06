import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindAidellyPublicWorkspacesApi = {
  Own: "own",
  Client: "client",
} as const;
export type KindAidellyPublicWorkspacesApi =
  | (typeof KindAidellyPublicWorkspacesApi)[keyof typeof KindAidellyPublicWorkspacesApi]
  | (string & {});

export const kindAidellyPublicWorkspacesApiSchema: EnumSchema<KindAidellyPublicWorkspacesApi> =
  s.enumOf<KindAidellyPublicWorkspacesApi>(KindAidellyPublicWorkspacesApi);
