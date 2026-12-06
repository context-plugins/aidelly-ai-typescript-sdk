import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ContentType = {
  ApplicationPdf: "application/pdf",
  ApplicationVndOpenxmlformatsOfficedocumentWordprocessingmlDocument:
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  TextPlain: "text/plain",
  TextMarkdown: "text/markdown",
} as const;
export type ContentType = (typeof ContentType)[keyof typeof ContentType] | (string & {});

export const contentTypeSchema: EnumSchema<ContentType> = s.enumOf<ContentType>(ContentType);
