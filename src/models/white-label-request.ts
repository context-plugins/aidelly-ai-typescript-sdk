import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buttonTextColorWhiteLabelRequestSchema,
  type ButtonTextColorWhiteLabelRequest,
} from "./button-text-color-white-label-request.js";
import {
  logoTextFontFormatWhiteLabelRequestSchema,
  type LogoTextFontFormatWhiteLabelRequest,
} from "./logo-text-font-format-white-label-request.js";
import {
  sidebarLogoModeWhiteLabelRequestSchema,
  type SidebarLogoModeWhiteLabelRequest,
} from "./sidebar-logo-mode-white-label-request.js";

export type WhiteLabelRequest = {
  /** Agency brand name shown to white-label clients. */
  brandName?: string;
  /** Hex color for primary brand color (e.g., */
  primaryColor?: string;
  /** Text/icon color on brand-colored buttons. 'auto' derives from luminance. */
  buttonTextColor?: ButtonTextColorWhiteLabelRequest;
  /** Light-mode square logo URL. */
  logoUrl?: string | null;
  /** Dark-mode square logo URL. Falls back to logo_url if not set. */
  darkLogoUrl?: string | null;
  /** Sidebar rendering mode — square mark+text or full logo image. */
  sidebarLogoMode?: SidebarLogoModeWhiteLabelRequest;
  /** Light-mode full sidebar logo URL (both mark and text). */
  sidebarFullLogoUrl?: string | null;
  /** Dark-mode full sidebar logo URL. Falls back to sidebar_full_logo_url if not set. */
  sidebarDarkFullLogoUrl?: string | null;
  /** Custom font URL for logo text in mark_text mode (must use https). */
  logoTextFontUrl?: string | null;
  /** Font family name for logo text rendering. */
  logoTextFontFamily?: string | null;
  /** Font file format (woff2, woff, ttf, or otf). */
  logoTextFontFormat?: LogoTextFontFormatWhiteLabelRequest | null;
  /** Internal storage path for the uploaded font file. */
  logoTextFontStoragePath?: string | null;
  /** ISO timestamp when font license was attested. */
  logoTextFontLicenseAttestedAt?: string | null;
  /** Favicon URL for branded pages. */
  faviconUrl?: string | null;
  /** Open Graph image for social shares. */
  ogImageUrl?: string | null;
  /** URL to agency support/help page. */
  supportUrl?: string | null;
  /** URL for in-app help menu links. */
  helpMenuUrl?: string | null;
  /** Privacy policy URL for branded emails and legal links. */
  privacyPolicyUrl?: string | null;
  /** Terms of service URL for branded emails and legal links. */
  termsOfServiceUrl?: string | null;
  /** Agency inbox email for white-label support submissions. */
  supportEmail?: string | null;
  /** From name for branded emails. */
  emailFromName?: string | null;
  /** From email address for branded emails (must use a verified sending domain). */
  emailFromAddress?: string | null;
  /** Whether agency staff access Aidelly at a custom domain. */
  agencyStaffUsesCustomDomain?: boolean;
  /** Whether to show OAuth interstitial before social platform redirects. */
  showOauthInterstitial?: boolean;
  /** Hide earnings/monetization surfaces from white-label clients. */
  hideEarn?: boolean;
  /** Hide rewards and gamification surfaces. */
  hideRewards?: boolean;
  /** Hide feature request UI. */
  hideFeatureRequests?: boolean;
  /** Hide tier/plan badges. */
  hideTierBadge?: boolean;
  /**
   * Tri-state override for member welcome emails. null = use plan default, true/false = explicit
   * override.
   */
  suppressMemberWelcomeEmail?: boolean | null;
  /** Watermark image URL for reports. */
  watermarkUrl?: string | null;
  /** Watermark configuration object (null resets to defaults). */
  watermarkSettings?: Record<string, unknown> | null;
  /** Whether to include watermark on newly generated reports. */
  watermarkEnabledByDefault?: boolean;
  /**
   * Optional saved branding preset snapshot. Set to null to clear the preset; omit to leave alone.
   */
  savedBrandPreset?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whiteLabelRequestProperties: s.Shape<WhiteLabelRequest> = {
  brandName: s.optional(s.string()),
  primaryColor: s.optional(s.string()),
  buttonTextColor: s.optional(s.lazy(() => buttonTextColorWhiteLabelRequestSchema)),
  logoUrl: s.optionalNullable(s.string()),
  darkLogoUrl: s.optionalNullable(s.string()),
  sidebarLogoMode: s.optional(s.lazy(() => sidebarLogoModeWhiteLabelRequestSchema)),
  sidebarFullLogoUrl: s.optionalNullable(s.string()),
  sidebarDarkFullLogoUrl: s.optionalNullable(s.string()),
  logoTextFontUrl: s.optionalNullable(s.string()),
  logoTextFontFamily: s.optionalNullable(s.string()),
  logoTextFontFormat: s.optionalNullable(s.lazy(() => logoTextFontFormatWhiteLabelRequestSchema)),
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
  agencyStaffUsesCustomDomain: s.optional(s.boolean()),
  showOauthInterstitial: s.optional(s.boolean()),
  hideEarn: s.optional(s.boolean()),
  hideRewards: s.optional(s.boolean()),
  hideFeatureRequests: s.optional(s.boolean()),
  hideTierBadge: s.optional(s.boolean()),
  suppressMemberWelcomeEmail: s.optionalNullable(s.boolean()),
  watermarkUrl: s.optionalNullable(s.string()),
  watermarkSettings: s.optionalNullable(s.record(s.string(), s.unknown())),
  watermarkEnabledByDefault: s.optional(s.boolean()),
  savedBrandPreset: s.optionalNullable(s.record(s.string(), s.unknown())),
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
    suppressMemberWelcomeEmail: "suppress_member_welcome_email",
    watermarkUrl: "watermark_url",
    watermarkSettings: "watermark_settings",
    watermarkEnabledByDefault: "watermark_enabled_by_default",
    savedBrandPreset: "saved_brand_preset",
  },
};

export const whiteLabelRequestInternalSchema: Schema<WhiteLabelRequest> = s.object<WhiteLabelRequest>(
  whiteLabelRequestProperties,
  { additionalProperties: s.json() },
);

export const whiteLabelRequestSchema: Schema<WhiteLabelRequest> = s.lazySchema(() =>
  s.object<WhiteLabelRequest>(
    {
      ...whiteLabelRequestProperties,
      brandName: s.optional(s.string().check(s.minLength(1), s.maxLength(80))),
      primaryColor: s.optional(s.string().check(s.pattern("^#[0-9A-Fa-f]{6}$"))),
      logoUrl: s.optionalNullable(s.string().check(s.url())),
      darkLogoUrl: s.optionalNullable(s.string().check(s.url())),
      sidebarFullLogoUrl: s.optionalNullable(s.string().check(s.url())),
      sidebarDarkFullLogoUrl: s.optionalNullable(s.string().check(s.url())),
      logoTextFontUrl: s.optionalNullable(s.string().check(s.url())),
      logoTextFontFamily: s.optionalNullable(s.string().check(s.maxLength(64))),
      logoTextFontStoragePath: s.optionalNullable(s.string().check(s.maxLength(512))),
      faviconUrl: s.optionalNullable(s.string().check(s.url())),
      ogImageUrl: s.optionalNullable(s.string().check(s.url())),
      supportUrl: s.optionalNullable(s.string().check(s.url())),
      helpMenuUrl: s.optionalNullable(s.string().check(s.url())),
      privacyPolicyUrl: s.optionalNullable(s.string().check(s.url())),
      termsOfServiceUrl: s.optionalNullable(s.string().check(s.url())),
      supportEmail: s.optionalNullable(s.string().check(s.email())),
      emailFromName: s.optionalNullable(s.string().check(s.maxLength(80))),
      emailFromAddress: s.optionalNullable(s.string().check(s.maxLength(254))),
      watermarkUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
