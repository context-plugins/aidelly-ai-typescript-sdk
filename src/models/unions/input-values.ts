import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type InputValues = string | boolean | string[];

export const inputValuesSchema: Schema<InputValues> = s.of<InputValues>(
  s.union([s.string(), s.boolean(), s.array(s.string())]),
);
