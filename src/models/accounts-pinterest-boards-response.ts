import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAccountsPinterestBoardsResponseSchema,
  type DataAccountsPinterestBoardsResponse,
} from "./data-accounts-pinterest-boards-response.js";

export type AccountsPinterestBoardsResponse = {
  success: boolean;
  requestId: string;
  data?: DataAccountsPinterestBoardsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountsPinterestBoardsResponseSchema: Schema<AccountsPinterestBoardsResponse> =
  s.object<AccountsPinterestBoardsResponse>(
    {
      success: s.boolean(),
      requestId: s.string(),
      data: s.optional(s.lazy(() => dataAccountsPinterestBoardsResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
