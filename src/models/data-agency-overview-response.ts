import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { totalsSchema, type Totals } from "./totals.js";
import { workspaceDataSchema, type WorkspaceData } from "./workspace-data.js";

export type DataAgencyOverviewResponse = {
  /** IANA timezone the day window was computed in. */
  timezone?: string;
  dayStart?: Date;
  dayEnd?: Date;
  /** Sums across all returned workspaces. */
  totals?: Totals;
  workspaces?: WorkspaceData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAgencyOverviewResponseSchema: Schema<DataAgencyOverviewResponse> =
  s.object<DataAgencyOverviewResponse>(
    {
      timezone: s.optional(s.string()),
      dayStart: s.optional(s.dateTime()),
      dayEnd: s.optional(s.dateTime()),
      totals: s.optional(s.lazy(() => totalsSchema)),
      workspaces: s.optional(s.array(s.lazy(() => workspaceDataSchema))),
      _keysMap: {
        dayStart: "day_start",
        dayEnd: "day_end",
      },
    },
    { additionalProperties: s.json() },
  );
