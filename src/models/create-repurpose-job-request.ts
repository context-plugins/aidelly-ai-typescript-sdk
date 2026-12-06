import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { repurposeMediumSchema, type RepurposeMedium } from "./repurpose-medium.js";
import { repurposeSourceTypeSchema, type RepurposeSourceType } from "./repurpose-source-type.js";

export type CreateRepurposeJobRequest = {
  sourceType: RepurposeSourceType;
  /**
   * URL for `url`/`youtube`, storage ref for `pdf`, or row id for `aidelly_draft` /
   * `aidelly_scheduled`. Required unless `sourceType` is `raw_text`.
   */
  sourceRef?: string;
  /** Required when `sourceType` is `raw_text`. */
  sourceText?: string;
  sourceTitle?: string;
  medium: RepurposeMedium;
  /**
   * Output shape ID — must be one of the valid shapes for the chosen `medium` (an invalid pair
   * returns 400 listing the valid shapes): twitter: single_tweet | thread_3 | thread_5 | thread_10
   * | thread_script | long_form_article instagram: single_post | carousel_7 | reel_script linkedin:
   * short_post | long_form_1500w | article | carousel_7 tiktok: caption | video_script |
   * shorts_script youtube: description | video_script | shorts_script pinterest: pin_description
   * threads: single_post | thread_5 facebook: short_post substack_newsletter: essay_800w |
   * essay_2000w substack_note: note reddit_thread: post_title_and_body newsletter: issue_600w
   * email: subject_and_body podcast: episode_outline | show_notes lead_resource:
   * lead_magnet_outline | one_pager case_study: case_study_writeup bluesky: single_post | thread_3
   * mastodon: single_post google_business: update_post
   */
  shape: string;
};

const createRepurposeJobRequestProperties: s.Shape<CreateRepurposeJobRequest> = {
  sourceType: repurposeSourceTypeSchema,
  sourceRef: s.optional(s.string()),
  sourceText: s.optional(s.string()),
  sourceTitle: s.optional(s.string()),
  medium: repurposeMediumSchema,
  shape: s.string(),
};

export const createRepurposeJobRequestInternalSchema: Schema<CreateRepurposeJobRequest> =
  s.object<CreateRepurposeJobRequest>(createRepurposeJobRequestProperties);

export const createRepurposeJobRequestSchema: Schema<CreateRepurposeJobRequest> = s.lazySchema(() =>
  s.object<CreateRepurposeJobRequest>({
    ...createRepurposeJobRequestProperties,
    shape: s.string().check(s.minLength(1)),
  }),
);
