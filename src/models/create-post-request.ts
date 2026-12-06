import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { contentInternalSchema, contentSchema, type Content } from "./content.js";
import { facebookDestinationSchema, type FacebookDestination } from "./facebook-destination.js";
import { instagramDestinationSchema, type InstagramDestination } from "./instagram-destination.js";
import { platformSchema, type Platform } from "./platform.js";

export type CreatePostRequest = {
  /**
   * Instagram-only destination. Use post for feed only, stories for Stories only, or post_stories
   * for both feed and Stories.
   */
  instagramDestination?: InstagramDestination;
  /**
   * Facebook-only destination. Use post for feed only, stories for a Page Story only, or
   * post_stories for both. Behind the FACEBOOK_STORIES_ENABLED feature flag - requests that set it
   * while the flag is off are rejected with a validation error.
   */
  facebookDestination?: FacebookDestination;
  /**
   * Supported platform identifier. `twitter` and `x` map to the same surface; responses always
   * normalize to `twitter`. `google_business` posts target a single Google Business Profile
   * location identified by `platform_specific.locationName`. `mastodon` accounts are per-instance —
   * the connected account carries its own `instance_url`.
   */
  platform: Platform;
  /**
   * The account / sub-account this post should target. Format depends on platform:
   *   - **facebook** — Page ID (numeric string from `/accounts`).
   *   - **instagram** — Instagram Business Account ID.
   *   - **linkedin** — connection ID for personal posts; LinkedIn organization URN for company
   *     posts.
   *   - **google_business** — GBP location resource name. Either fully-qualified
   *     `accounts/{accountId}/locations/{locationId}` or the relative `locations/{locationId}`
   *     form. Fetch with `GET /accounts` (rows where `account_type: location`).
   *   - **twitter / bluesky / threads / tiktok / youtube / pinterest / mastodon** — single-account
   *     platforms; `account_id` is optional and ignored.
   *
   * When omitted, posts use the workspace-level default for that platform.
   */
  accountId?: string;
  scheduledAt?: Date;
  timezone?: string;
  metadata?: Record<string, unknown>;
  content: Content;
};

const createPostRequestProperties: s.Shape<CreatePostRequest> = {
  instagramDestination: s.optional(s.lazy(() => instagramDestinationSchema)),
  facebookDestination: s.optional(s.lazy(() => facebookDestinationSchema)),
  platform: platformSchema,
  accountId: s.optional(s.string()),
  scheduledAt: s.optional(s.dateTime()),
  timezone: s.optional(s.string()),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  content: contentInternalSchema,
  _keysMap: {
    instagramDestination: "instagram_destination",
    facebookDestination: "facebook_destination",
    accountId: "account_id",
    scheduledAt: "scheduled_at",
  },
};

export const createPostRequestInternalSchema: Schema<CreatePostRequest> =
  s.object<CreatePostRequest>(createPostRequestProperties);

export const createPostRequestSchema: Schema<CreatePostRequest> = s.lazySchema(() =>
  s.object<CreatePostRequest>({
    ...createPostRequestProperties,
    content: contentSchema,
  }),
);
