import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";

export type CreatePhotoRequest = {
  /** Workspace ID for this operation. */
  workspaceId?: string;
  /** Currently only google_business is supported. @default "google_business" */
  platform?: "google_business";
  /**
   * For `google_business`, the location resource name to upload to — either fully-qualified
   * `accounts/{accountId}/locations/{locationId}` or the relative `locations/{locationId}` form. If
   * omitted, the workspace's default location is used.
   */
  accountId?: string;
  /**
   * Public URL of the image to upload. Must be reachable by Google's servers. Use a `read_url`
   * returned by `POST /media/upload-url` for files stored in Aidelly.
   */
  sourceUrl: string;
  /**
   * Where the photo lands on the location's listing. `PROFILE`, `LOGO`, and `COVER` replace the
   * existing identity photos; the rest append to the gallery.
   */
  category: Category;
  /** Optional caption associated with the photo on Google's side. */
  description?: string;
  metadata?: Record<string, unknown>;
};

const createPhotoRequestProperties: s.Shape<CreatePhotoRequest> = {
  workspaceId: s.optional(s.string()),
  platform: s.defaulted(s.literal("google_business"), "google_business"),
  accountId: s.optional(s.string()),
  sourceUrl: s.string(),
  category: categorySchema,
  description: s.optional(s.string()),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  _keysMap: {
    workspaceId: "workspace_id",
    accountId: "account_id",
    sourceUrl: "source_url",
  },
};

export const createPhotoRequestInternalSchema: Schema<CreatePhotoRequest> = s.object<CreatePhotoRequest>(
  createPhotoRequestProperties,
);

export const createPhotoRequestSchema: Schema<CreatePhotoRequest> = s.lazySchema(() =>
  s.object<CreatePhotoRequest>({
    ...createPhotoRequestProperties,
    sourceUrl: s.string().check(s.url()),
    description: s.optional(s.string().check(s.maxLength(500))),
  }),
);
