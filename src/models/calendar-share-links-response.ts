import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicCalendarApiSchema,
  type DataAidellyPublicCalendarApi,
} from "./data-aidelly-public-calendar-api.js";

export type CalendarShareLinksResponse = {
  success?: boolean;
  data?: DataAidellyPublicCalendarApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarShareLinksResponseSchema: Schema<CalendarShareLinksResponse> =
  s.object<CalendarShareLinksResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataAidellyPublicCalendarApiSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
