import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sidebar rendering mode for logo. */
export const SidebarLogoMode = {
  MarkText: "mark_text",
  FullLogo: "full_logo",
} as const;
export type SidebarLogoMode = (typeof SidebarLogoMode)[keyof typeof SidebarLogoMode] | (string & {});

export const sidebarLogoModeSchema: EnumSchema<SidebarLogoMode> = s.enumOf<SidebarLogoMode>(SidebarLogoMode);
