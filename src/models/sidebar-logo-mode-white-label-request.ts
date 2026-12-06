import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sidebar rendering mode — square mark+text or full logo image. */
export const SidebarLogoModeWhiteLabelRequest = {
  MarkText: "mark_text",
  FullLogo: "full_logo",
} as const;
export type SidebarLogoModeWhiteLabelRequest =
  | (typeof SidebarLogoModeWhiteLabelRequest)[keyof typeof SidebarLogoModeWhiteLabelRequest]
  | (string & {});

export const sidebarLogoModeWhiteLabelRequestSchema: EnumSchema<SidebarLogoModeWhiteLabelRequest> =
  s.enumOf<SidebarLogoModeWhiteLabelRequest>(SidebarLogoModeWhiteLabelRequest);
