import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  mediumContentWithOptionalReadUrlInternalSchema,
  mediumContentWithOptionalReadUrlSchema,
  type MediumContentWithOptionalReadUrl,
} from "../medium-content-with-optional-read-url.js";
import { mediumContentInternalSchema, mediumContentSchema, type MediumContent } from "../medium-content.js";
import { mediumInternalSchema, mediumSchema, type Medium } from "../medium.js";

export type MediumContentAnyOf = Medium | MediumContent | MediumContentWithOptionalReadUrl;

export const mediumContentAnyOfInternalSchema: Schema<MediumContentAnyOf> = s.of<MediumContentAnyOf>(
  s.union([
    s.lazy(() => mediumInternalSchema),
    s.lazy(() => mediumContentInternalSchema),
    s.lazy(() => mediumContentWithOptionalReadUrlInternalSchema),
  ]),
);

export const mediumContentAnyOfSchema: Schema<MediumContentAnyOf> = s.lazySchema(() =>
  s.of<MediumContentAnyOf>(
    s.union([
      s.lazy(() => mediumSchema),
      s.lazy(() => mediumContentSchema),
      s.lazy(() => mediumContentWithOptionalReadUrlSchema),
    ]),
  ),
);
