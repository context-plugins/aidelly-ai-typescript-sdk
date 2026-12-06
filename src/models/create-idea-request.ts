import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ideaOriginSchema, type IdeaOrigin } from "./idea-origin.js";

export type CreateIdeaRequest = {
  /** Optional human title for the idea card. */
  title?: string;
  /** How the idea was started. */
  origin?: IdeaOrigin;
  /**
   * Originating prompt or trending-topic seed text. When supplied without an `initial_body`, this
   * text seeds the idea's first entry.
   */
  seedTopic?: string;
  /**
   * Optional starter text. Stored as the idea's first timeline entry so the editor opens with
   * something to build on.
   */
  initialBody?: string;
  tags?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createIdeaRequestProperties: s.Shape<CreateIdeaRequest> = {
  title: s.optional(s.string()),
  origin: s.optional(s.lazy(() => ideaOriginSchema)),
  seedTopic: s.optional(s.string()),
  initialBody: s.optional(s.string()),
  tags: s.optional(s.array(s.string())),
  _keysMap: {
    seedTopic: "seed_topic",
    initialBody: "initial_body",
  },
};

export const createIdeaRequestInternalSchema: Schema<CreateIdeaRequest> = s.object<CreateIdeaRequest>(
  createIdeaRequestProperties,
  { additionalProperties: s.json() },
);

export const createIdeaRequestSchema: Schema<CreateIdeaRequest> = s.lazySchema(() =>
  s.object<CreateIdeaRequest>(
    {
      ...createIdeaRequestProperties,
      title: s.optional(s.string().check(s.maxLength(200))),
      seedTopic: s.optional(s.string().check(s.maxLength(500))),
      initialBody: s.optional(s.string().check(s.maxLength(20000))),
      tags: s.optional(s.array(s.string().check(s.minLength(1), s.maxLength(40))).check(s.maxLength(12))),
    },
    { additionalProperties: s.json() },
  ),
);
