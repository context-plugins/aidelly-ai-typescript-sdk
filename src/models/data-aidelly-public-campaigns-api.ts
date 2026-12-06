import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAidellyPublicCampaignsApi = {
  deleted?: boolean;
  campaignId?: string;
  /** True when publish history forced a soft delete. */
  softDeleted?: boolean;
  /** Scheduled/published posts that referenced the campaign. */
  referencingScheduledPosts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicCampaignsApiSchema: Schema<DataAidellyPublicCampaignsApi> =
  s.object<DataAidellyPublicCampaignsApi>(
    {
      deleted: s.optional(s.boolean()),
      campaignId: s.optional(s.string()),
      softDeleted: s.optional(s.boolean()),
      referencingScheduledPosts: s.optional(s.int()),
      _keysMap: {
        campaignId: "campaign_id",
        softDeleted: "soft_deleted",
        referencingScheduledPosts: "referencing_scheduled_posts",
      },
    },
    { additionalProperties: s.json() },
  );
