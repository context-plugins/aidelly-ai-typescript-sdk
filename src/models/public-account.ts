import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountTypeSchema, type AccountType } from "./account-type.js";
import { platformSchema, type Platform } from "./platform.js";

export type PublicAccount = {
  /**
   * The account ID to pass as `account_id` when creating a post. For Facebook Pages and Instagram
   * business accounts this is the platform's page/account ID. For LinkedIn companies this is the
   * organization ID. For other platforms (TikTok, Twitter, YouTube) this is the connection UUID.
   */
  id?: string;
  /** UUID of the parent social connection this account belongs to. */
  connectionId?: string;
  /**
   * Supported platform identifier. `twitter` and `x` map to the same surface; responses always
   * normalize to `twitter`. `google_business` posts target a single Google Business Profile
   * location identified by `platform_specific.locationName`. `mastodon` accounts are per-instance —
   * the connected account carries its own `instance_url`.
   */
  platform?: Platform;
  /**
   * - `personal` — personal user account (LinkedIn personal, TikTok, Twitter, YouTube, Bluesky,
   *   Threads, Pinterest)
   * - `page` — Facebook Page
   * - `business` — Instagram Business account
   * - `company` — LinkedIn Company page
   * - `organization` — Reserved for legacy LinkedIn organizations
   * - `location` — Google Business Profile location
   */
  accountType?: AccountType;
  /** Display name of the account or page. */
  name?: string;
  /** Platform username or handle, if available. */
  username?: string | null;
  /** Profile picture URL, if available. */
  profilePictureUrl?: string | null;
  /** Whether this is the default account for its platform. */
  isDefault?: boolean;
  /** Whether the connection has publish permissions. */
  canPublish?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicAccountSchema: Schema<PublicAccount> = s.object<PublicAccount>(
  {
    id: s.optional(s.string()),
    connectionId: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformSchema)),
    accountType: s.optional(s.lazy(() => accountTypeSchema)),
    name: s.optional(s.string()),
    username: s.optionalNullable(s.string()),
    profilePictureUrl: s.optionalNullable(s.string()),
    isDefault: s.optional(s.boolean()),
    canPublish: s.optional(s.boolean()),
    _keysMap: {
      connectionId: "connection_id",
      accountType: "account_type",
      profilePictureUrl: "profile_picture_url",
      isDefault: "is_default",
      canPublish: "can_publish",
    },
  },
  { additionalProperties: s.json() },
);
