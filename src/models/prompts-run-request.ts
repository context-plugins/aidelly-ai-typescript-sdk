import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputValuesSchema, type InputValues } from "./unions/input-values.js";

export type PromptsRunRequest = {
  /** Key-value pairs for prompt template variables */
  inputValues: Record<string, InputValues>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptsRunRequestSchema: Schema<PromptsRunRequest> = s.object<PromptsRunRequest>(
  {
    inputValues: s.record(
      s.string(),
      s.lazy(() => inputValuesSchema),
    ),
    _keysMap: {
      inputValues: "input_values",
    },
  },
  { additionalProperties: s.json() },
);
