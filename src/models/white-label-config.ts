import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buttonTextColorSchema, type ButtonTextColor } from "./button-text-color.js";
import { logoTextFontFormatSchema, type LogoTextFontFormat } from "./logo-text-font-format.js";
import { sidebarLogoModeSchema, type SidebarLogoMode } from "./sidebar-logo-mode.js";
import {
  whiteLabelDomainWhiteLabelConfigSchema,
  type WhiteLabelDomainWhiteLabelConfig,
} from "./white-label-domain-white-label-config.js";

export type WhiteLabelConfig = {
  /** Agency brand name displayed to white-label clients. */
  brandName: string;
  /** Hex color for primary brand elements. */
  primaryColor: string;
  /** Text/icon color override for brand-colored buttons. */
  buttonTextColor: ButtonTextColor;
  /** Light-mode square logo URL. */
  logoUrl?: string | null;
  /** Dark-mode square logo URL. */
  darkLogoUrl?: string | null;
  /** Sidebar rendering mode for logo. */
  sidebarLogoMode: SidebarLogoMode;
  /** Light-mode full sidebar logo URL. */
  sidebarFullLogoUrl?: string | null;
  /** Dark-mode full sidebar logo URL. */
  sidebarDarkFullLogoUrl?: string | null;
  /** Custom font URL for logo text (mark_text mode). */
  logoTextFontUrl?: string | null;
  /** Font family name for logo text. */
  logoTextFontFamily?: string | null;
  /** Font file format. */
  logoTextFontFormat?: LogoTextFontFormat | null;
  /** Internal storage path for uploaded font. */
  logoTextFontStoragePath?: string | null;
  /** ISO timestamp when font license was attested. */
  logoTextFontLicenseAttestedAt?: string | null;
  /** Favicon URL for branded pages. */
  faviconUrl?: string | null;
  /** Open Graph image for social shares. */
  ogImageUrl?: string | null;
  /** Agency support/help page URL. */
  supportUrl?: string | null;
  /** In-app help menu link URL. */
  helpMenuUrl?: string | null;
  /** Privacy policy URL. */
  privacyPolicyUrl?: string | null;
  /** Terms of service URL. */
  termsOfServiceUrl?: string | null;
  /** Agency inbox email for support submissions. */
  supportEmail?: string | null;
  /** From name for branded emails. */
  emailFromName?: string | null;
  /** From email address for branded emails. */
  emailFromAddress?: string | null;
  /** Whether agency staff access Aidelly at a custom domain. */
  agencyStaffUsesCustomDomain: boolean;
  /** Whether to show OAuth interstitial before redirects. */
  showOauthInterstitial: boolean;
  /** Hide earnings/monetization from white-label clients. */
  hideEarn: boolean;
  /** Hide rewards and gamification surfaces. */
  hideRewards: boolean;
  /** Hide feature request UI. */
  hideFeatureRequests: boolean;
  /** Hide tier/plan badges. */
  hideTierBadge: boolean;
  /** Hide leaderboard surfaces. */
  hideLeaderboards: boolean;
  /** Tri-state override for member welcome emails. */
  suppressMemberWelcomeEmail?: boolean | null;
  /** Watermark image URL for reports. */
  watermarkUrl?: string | null;
  /** Watermark configuration object. */
  watermarkSettings?: Record<string, unknown> | null;
  /** Whether watermark appears on newly generated reports. */
  watermarkEnabledByDefault: boolean;
  /** Current custom domain status and DNS instructions (read-only). */
  domain?: WhiteLabelDomainWhiteLabelConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whiteLabelConfigProperties: s.Shape<WhiteLabelConfig> = {
  brandName: s.string(),
  primaryColor: s.string(),
  buttonTextColor: buttonTextColorSchema,
  logoUrl: s.optionalNullable(s.string()),
  darkLogoUrl: s.optionalNullable(s.string()),
  sidebarLogoMode: sidebarLogoModeSchema,
  sidebarFullLogoUrl: s.optionalNullable(s.string()),
  sidebarDarkFullLogoUrl: s.optionalNullable(s.string()),
  logoTextFontUrl: s.optionalNullable(s.string()),
  logoTextFontFamily: s.optionalNullable(s.string()),
  logoTextFontFormat: s.optionalNullable(s.lazy(() => logoTextFontFormatSchema)),
  logoTextFontStoragePath: s.optionalNullable(s.string()),
  logoTextFontLicenseAttestedAt: s.optionalNullable(s.string()),
  faviconUrl: s.optionalNullable(s.string()),
  ogImageUrl: s.optionalNullable(s.string()),
  supportUrl: s.optionalNullable(s.string()),
  helpMenuUrl: s.optionalNullable(s.string()),
  privacyPolicyUrl: s.optionalNullable(s.string()),
  termsOfServiceUrl: s.optionalNullable(s.string()),
  supportEmail: s.optionalNullable(s.string()),
  emailFromName: s.optionalNullable(s.string()),
  emailFromAddress: s.optionalNullable(s.string()),
  agencyStaffUsesCustomDomain: s.boolean(),
  showOauthInterstitial: s.boolean(),
  hideEarn: s.boolean(),
  hideRewards: s.boolean(),
  hideFeatureRequests: s.boolean(),
  hideTierBadge: s.boolean(),
  hideLeaderboards: s.boolean(),
  suppressMemberWelcomeEmail: s.optionalNullable(s.boolean()),
  watermarkUrl: s.optionalNullable(s.string()),
  watermarkSettings: s.optionalNullable(s.record(s.string(), s.unknown())),
  watermarkEnabledByDefault: s.boolean(),
  domain: s.optional(s.lazy(() => whiteLabelDomainWhiteLabelConfigSchema)),
  _keysMap: {
    brandName: "brand_name",
    primaryColor: "primary_color",
    buttonTextColor: "button_text_color",
    logoUrl: "logo_url",
    darkLogoUrl: "dark_logo_url",
    sidebarLogoMode: "sidebar_logo_mode",
    sidebarFullLogoUrl: "sidebar_full_logo_url",
    sidebarDarkFullLogoUrl: "sidebar_dark_full_logo_url",
    logoTextFontUrl: "logo_text_font_url",
    logoTextFontFamily: "logo_text_font_family",
    logoTextFontFormat: "logo_text_font_format",
    logoTextFontStoragePath: "logo_text_font_storage_path",
    logoTextFontLicenseAttestedAt: "logo_text_font_license_attested_at",
    faviconUrl: "favicon_url",
    ogImageUrl: "og_image_url",
    supportUrl: "support_url",
    helpMenuUrl: "help_menu_url",
    privacyPolicyUrl: "privacy_policy_url",
    termsOfServiceUrl: "terms_of_service_url",
    supportEmail: "support_email",
    emailFromName: "email_from_name",
    emailFromAddress: "email_from_address",
    agencyStaffUsesCustomDomain: "agency_staff_uses_custom_domain",
    showOauthInterstitial: "show_oauth_interstitial",
    hideEarn: "hide_earn",
    hideRewards: "hide_rewards",
    hideFeatureRequests: "hide_feature_requests",
    hideTierBadge: "hide_tier_badge",
    hideLeaderboards: "hide_leaderboards",
    suppressMemberWelcomeEmail: "suppress_member_welcome_email",
    watermarkUrl: "watermark_url",
    watermarkSettings: "watermark_settings",
    watermarkEnabledByDefault: "watermark_enabled_by_default",
  },
};

export const whiteLabelConfigInternalSchema: Schema<WhiteLabelConfig> = s.object<WhiteLabelConfig>(
  whiteLabelConfigProperties,
  { additionalProperties: s.json() },
);

export const whiteLabelConfigSchema: Schema<WhiteLabelConfig> = s.lazySchema(() =>
  s.object<WhiteLabelConfig>(
    {
      ...whiteLabelConfigProperties,
      primaryColor: s.string().check(s.pattern("^#[0-9A-Fa-f]{6}$")),
      logoUrl: s.optionalNullable(s.string().check(s.url())),
      darkLogoUrl: s.optionalNullable(s.string().check(s.url())),
      sidebarFullLogoUrl: s.optionalNullable(s.string().check(s.url())),
      sidebarDarkFullLogoUrl: s.optionalNullable(s.string().check(s.url())),
      logoTextFontUrl: s.optionalNullable(s.string().check(s.url())),
      faviconUrl: s.optionalNullable(s.string().check(s.url())),
      ogImageUrl: s.optionalNullable(s.string().check(s.url())),
      supportUrl: s.optionalNullable(s.string().check(s.url())),
      helpMenuUrl: s.optionalNullable(s.string().check(s.url())),
      privacyPolicyUrl: s.optionalNullable(s.string().check(s.url())),
      termsOfServiceUrl: s.optionalNullable(s.string().check(s.url())),
      supportEmail: s.optionalNullable(s.string().check(s.email())),
      watermarkUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
