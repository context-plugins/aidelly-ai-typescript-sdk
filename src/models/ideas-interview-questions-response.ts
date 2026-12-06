import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicBrandInterviewApiSchema,
  type DataAidellyPublicBrandInterviewApi,
} from "./data-aidelly-public-brand-interview-api.js";

export type IdeasInterviewQuestionsResponse = {
  success?: boolean;
  data?: DataAidellyPublicBrandInterviewApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ideasInterviewQuestionsResponseSchema: Schema<IdeasInterviewQuestionsResponse> =
  s.object<IdeasInterviewQuestionsResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataAidellyPublicBrandInterviewApiSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
