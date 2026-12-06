import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Where the photo lands on the location's listing. `PROFILE`, `LOGO`, and `COVER` replace the
 * existing identity photos; the rest append to the gallery.
 */
export const Category = {
  Profile: "PROFILE",
  Logo: "LOGO",
  Cover: "COVER",
  Exterior: "EXTERIOR",
  Interior: "INTERIOR",
  Product: "PRODUCT",
  AtWork: "AT_WORK",
  FoodAndDrink: "FOOD_AND_DRINK",
  Menu: "MENU",
  CommonArea: "COMMON_AREA",
  Rooms: "ROOMS",
  Teams: "TEAMS",
  Additional: "ADDITIONAL",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
