import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { boardSchema, type Board } from "./board.js";

export type DataAccountsPinterestBoardsResponse = {
  boards?: Board[];
  bookmark?: string | null;
  connectionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAccountsPinterestBoardsResponseSchema: Schema<DataAccountsPinterestBoardsResponse> =
  s.object<DataAccountsPinterestBoardsResponse>(
    {
      boards: s.optional(s.array(s.lazy(() => boardSchema))),
      bookmark: s.optionalNullable(s.string()),
      connectionId: s.optional(s.string()),
      _keysMap: {
        connectionId: "connection_id",
      },
    },
    { additionalProperties: s.json() },
  );
