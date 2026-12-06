import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  draftKindAidellyPublicPostsApiSchema,
  type DraftKindAidellyPublicPostsApi,
} from "./draft-kind-aidelly-public-posts-api.js";
import {
  facebookDestinationContentSchema,
  type FacebookDestinationContent,
} from "./facebook-destination-content.js";
import { firstCommentInternalSchema, firstCommentSchema, type FirstComment } from "./first-comment.js";
import {
  instagramDestinationContentSchema,
  type InstagramDestinationContent,
} from "./instagram-destination-content.js";
import { platformSpecificSchema, type PlatformSpecific } from "./platform-specific.js";
import { threadInternalSchema, threadSchema, type Thread } from "./thread.js";
import {
  mediumContentAnyOfInternalSchema,
  mediumContentAnyOfSchema,
  type MediumContentAnyOf,
} from "./unions/medium-content-any-of.js";

export type Content = {
  text: string;
  /**
   * Media attachments. Supplying multiple items automatically creates a carousel/slideshow on
   * platforms that support it (Instagram, Facebook, TikTok). Use `read_url` returned by `POST
   * /media/upload-url` for each `media[].url`. Truncated or corrupt images are rejected at upload
   * and publish preflight with a clear validation error. When `type` is omitted it is resolved from
   * the media-library row (`application/pdf` → `document`), so an uploaded PDF is no longer stored
   * as an image.
   * - **Instagram**: 2–10 images → carousel; 1 video → reel (or `platform_specific.contentType:
   *   "reel"`)
   * - **TikTok**: all images → photo carousel; 1 video → video post or draft
   * - **Facebook**: 2+ images → carousel; 1 video → video post
   * - **LinkedIn**: one `type: "document"` PDF (≤100 MB, ≤300 pages) → swipeable document post.
   *   Documents are LinkedIn-only and cannot be mixed with images or videos; other platforms return
   *   `422 PUBLIC_API_DOCUMENT_UNSUPPORTED_PLATFORM`. The size and format checks run at create
   *   time; the page-count check runs at publish.
   */
  media?: MediumContentAnyOf[];
  /** Agent-friendly alias for image URLs. Prefer `content.media[].url` for new calls. */
  mediaUrls?: string[];
  /** Single image URL alias. Prefer `content.media[].url` for new calls. */
  imageUrl?: string;
  link?: string;
  title?: string;
  hashtags?: string[];
  mentions?: string[];
  /**
   * Instagram destination for posts. Use "stories" for Story-only or "post_stories" for feed +
   * Story.
   */
  instagramDestination?: InstagramDestinationContent;
  /**
   * Facebook destination for posts. Use "stories" for a Page Story only or "post_stories" for feed
   * + Story. Behind the FACEBOOK_STORIES_ENABLED feature flag.
   */
  facebookDestination?: FacebookDestinationContent;
  /**
   * Platform-specific options. Supported fields per platform:
   *
   * **Instagram**
   * - `contentType` (`string`): `"post"` | `"reel"` | `"story"`. Defaults to `"reel"` for a single
   *   video, `"carousel"` for multiple images, `"post"` otherwise.
   * - `instagramDestination` / `instagram_destination` (`string`): `"post"` | `"stories"` |
   *   `"post_stories"`. Use `stories` for Story-only or `post_stories` for feed + Story.
   * - `reelOptions.shareToFeed` (`boolean`): Share reel to feed. Default `true`.
   * - `reelOptions.trialReel.enabled` (`boolean`): Publish as a trial reel to non-followers first.
   *   When enabled, `shareToFeed` is forced to `false`.
   * - `reelOptions.trialReel.graduationStrategy` (`string`): Required for trial reels. `"MANUAL"`
   *   graduates in Instagram; `"SS_PERFORMANCE"` graduates automatically based on performance.
   *
   * **TikTok**
   * - `postMode` (`string`): `"direct"` (publish immediately) | `"draft"` (save to inbox for
   *   review). Default `"direct"`.
   * - `postAsDraft` (`boolean`): Shorthand for `postMode: "draft"`.
   * - `title` (`string`): Optional title shown in the TikTok inbox when posting as draft.
   * - Aliases accepted for agents and normalized to camelCase: `post_mode`, `post_as_draft`,
   *   `publish_immediately`.
   * - `photos` (`array`): For photo carousels — array of `{ url, order, caption? }` objects (max
   *   35). When all media items are images, TikTok automatically creates a photo carousel.
   * - `allowComments` (`boolean`), `allowDuet` (`boolean`), `allowStitch` (`boolean`): Interaction
   *   controls.
   *
   * **Facebook**
   * - `fbPostType` (`string`): `"photo"` | `"carousel"`. Post type. `"carousel"` enables multi-card
   *   experience with child attachments. Defaults to `"photo"`.
   * - `fbCarouselLink` (`string`): Destination link for all cards in a carousel. Required when
   *   `fbPostType="carousel"`.
   * - `fbCarouselCards` (`array`): Optional per-card copy for carousel posts. Array of objects with
   *   `name` and `description` strings (max 5 items), index-aligned with media attachments.
   *   Example: `[{ name: "Card 1", description: "First card" }, { name: "Card 2", description:
   *   "Second card" }]`.
   * - `enableFirstComment` (`boolean`): Post an auto-comment after publishing.
   * - `firstCommentText` (`string`): Text for the auto-comment.
   * - `facebookDestination` / `facebook_destination` (`string`): `"post"` | `"stories"` |
   *   `"post_stories"`. Publishes a Page Story via `/photo_stories` or `/video_stories`. Story
   *   media must be 9:16; videos 3-60s (MP4/MOV); photos JPEG/PNG/BMP/GIF/TIFF under 10MB. Behind
   *   the `FACEBOOK_STORIES_ENABLED` feature flag.
   *
   * **Facebook Carousel Behavior (backward compatible)** Set `fbPostType="carousel"` to opt in to
   * carousel format. When `fbPostType` is absent or set to `"photo"`, the default behavior is used
   * (single photo or video post). Absent or `"photo"` = backward compatible behavior.
   *
   * **Pinterest**
   * - `board_id` / `boardId` (`string`): Board id returned by `GET /accounts/pinterest/boards`.
   *   When omitted, Aidelly resolves a board in this order: (1) value in the request payload, (2)
   *   board saved on the connected Pinterest account (`platform_specific`), (3) workspace posting
   *   default, (4) user-level posting default. Publishing fails preflight if no board can be
   *   resolved.
   *
   * **LinkedIn**
   * - `contentType` (`string`): `"post"` | `"image"` | `"video"` — auto-detected from media if not
   *   specified.
   *
   * **Threads**
   * - `replyControl` (`string`): `"everyone"` | `"accounts_you_follow"` | `"mentioned_only"`. Maps
   *   to the Threads API `reply_control` field. Defaults to the connection's saved Threads posting
   *   default, then `"everyone"`.
   * - `topicTag` (`string`): A single topic tag (Threads accepts at most one per post). Maps to
   *   `topic_tag`.
   * - `allowlistedCountryCodes` (`string[]`): ISO-3166 alpha-2 country codes that are allowed to
   *   see the post. Maps to `allowlisted_country_codes`. Empty array publishes globally.
   * - `linkAttachmentUrl` (`string`): URL to attach as the canonical link preview. Maps to
   *   `link_attachment`.
   *
   * **Google Business** (`google_business`)
   * - `locationName` (`string`, required): Full GBP location resource name, e.g.
   *   `accounts/{accountId}/locations/{locationId}`. Use the `id` from `/accounts` for a
   *   `google_business` row. Falls back to the connection's saved default location when omitted.
   * - `topicType` (`string`): `"STANDARD"` | `"EVENT"` | `"OFFER"` | `"ALERT"`. Defaults to
   *   `"STANDARD"`.
   * - `languageCode` (`string`): BCP-47 language tag (e.g. `"en-US"`). Defaults to `"en-US"`.
   * - `callToActionType` (`string`): `"BOOK"` | `"ORDER"` | `"SHOP"` | `"LEARN_MORE"` | `"SIGN_UP"`
   *   | `"CALL"`. Adds a CTA button to STANDARD posts only.
   * - `callToActionUrl` (`string`): Required for every CTA except `CALL`, which uses the phone
   *   number on the Business Profile.
   * - `event` (`object`, required when `topicType` is `"EVENT"`): `{ title, schedule }` where
   *   `schedule` accepts ISO `start`/`end` strings or Google date/time objects (`startDate`,
   *   `startTime`, `endDate`, `endTime`).
   * - `offer` (`object`, required when `topicType` is `"OFFER"`): `{ schedule, couponCode?,
   *   redeemOnlineUrl?, termsConditions? }`.
   * - `alertType` (`string`, required when `topicType` is `"ALERT"`): Currently `"COVID_19"`.
   */
  platformSpecific?: PlatformSpecific;
  /** Alias for `platform_specific` (agent compatibility). */
  platformSpecific2?: Record<string, unknown>;
  /**
   * Auto-posts a comment on the published post. Honored on platforms whose
   * `capabilities.firstComment` is true (Facebook, Instagram, LinkedIn, YouTube, X, Bluesky,
   * Threads).
   */
  firstComment?: FirstComment;
  /**
   * Native thread composition. Honored on platforms whose `capabilities.thread` is true (X,
   * Bluesky, Threads). Each part publishes as a reply chained off the previous one. `parts[0]` is
   * the root post and shares text with `content.text`.
   */
  thread?: Thread;
  /**
   * Indicates whether the composer authored a single post or a thread. Optional — when omitted,
   * threads are inferred from `thread.parts.length > 1`.
   */
  draftKind?: DraftKindAidellyPublicPostsApi;
};

const contentProperties: s.Shape<Content> = {
  text: s.string(),
  media: s.optional(s.array(s.lazy(() => mediumContentAnyOfInternalSchema))),
  mediaUrls: s.optional(s.array(s.string())),
  imageUrl: s.optional(s.string()),
  link: s.optional(s.string()),
  title: s.optional(s.string()),
  hashtags: s.optional(s.array(s.string())),
  mentions: s.optional(s.array(s.string())),
  instagramDestination: s.optional(s.lazy(() => instagramDestinationContentSchema)),
  facebookDestination: s.optional(s.lazy(() => facebookDestinationContentSchema)),
  platformSpecific: s.optional(s.lazy(() => platformSpecificSchema)),
  platformSpecific2: s.optional(s.record(s.string(), s.unknown())),
  firstComment: s.optional(s.lazy(() => firstCommentInternalSchema)),
  thread: s.optional(s.lazy(() => threadInternalSchema)),
  draftKind: s.optional(s.lazy(() => draftKindAidellyPublicPostsApiSchema)),
  _keysMap: {
    mediaUrls: "media_urls",
    imageUrl: "image_url",
    instagramDestination: "instagram_destination",
    facebookDestination: "facebook_destination",
    platformSpecific: "platform_specific",
    platformSpecific2: "platformSpecific",
    firstComment: "first_comment",
    draftKind: "draft_kind",
  },
};

export const contentInternalSchema: Schema<Content> = s.object<Content>(contentProperties);

export const contentSchema: Schema<Content> = s.lazySchema(() =>
  s.object<Content>({
    ...contentProperties,
    text: s.string().check(s.minLength(1)),
    media: s.optional(s.array(s.lazy(() => mediumContentAnyOfSchema)).check(s.maxLength(10))),
    mediaUrls: s.optional(s.array(s.string().check(s.url())).check(s.maxLength(10))),
    imageUrl: s.optional(s.string().check(s.url())),
    link: s.optional(s.string().check(s.url())),
    hashtags: s.optional(s.array(s.string()).check(s.maxLength(30))),
    mentions: s.optional(s.array(s.string()).check(s.maxLength(30))),
    firstComment: s.optional(s.lazy(() => firstCommentSchema)),
    thread: s.optional(s.lazy(() => threadSchema)),
  }),
);
