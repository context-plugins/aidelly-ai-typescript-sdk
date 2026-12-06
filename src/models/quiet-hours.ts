import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QuietHours = {
  start: string;
  end: string;
  timezone: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const quietHoursProperties: s.Shape<QuietHours> = {
  start: s.string(),
  end: s.string(),
  timezone: s.string(),
};

export const quietHoursInternalSchema: Schema<QuietHours> = s.object<QuietHours>(quietHoursProperties, {
  additionalProperties: s.json(),
});

export const quietHoursSchema: Schema<QuietHours> = s.lazySchema(() =>
  s.object<QuietHours>(
    {
      ...quietHoursProperties,
      start: s.string().check(s.pattern("^\\d{2}:\\d{2}$")),
      end: s.string().check(s.pattern("^\\d{2}:\\d{2}$")),
      timezone: s.string().check(s.minLength(1), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
