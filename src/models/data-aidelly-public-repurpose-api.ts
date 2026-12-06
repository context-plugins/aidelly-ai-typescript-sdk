import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repurposeJobSchema, type RepurposeJob } from "./repurpose-job.js";

export type DataAidellyPublicRepurposeApi = {
  jobs: RepurposeJob[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicRepurposeApiSchema: Schema<DataAidellyPublicRepurposeApi> =
  s.object<DataAidellyPublicRepurposeApi>(
    {
      jobs: s.array(s.lazy(() => repurposeJobSchema)),
    },
    { additionalProperties: s.json() },
  );
