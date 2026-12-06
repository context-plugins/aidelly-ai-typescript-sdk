import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { activityListEnvelopeSchema, type ActivityListEnvelope } from "../models/activity-list-envelope.js";
import {
  actorTypeListActivitySchema,
  type ActorTypeListActivity,
} from "../models/actor-type-list-activity.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import type { Servers } from "../servers.js";

/**
 * Workspace activity audit trail (#2005). Read-only access to historical events. Requires
 * `activity:read` scope.
 */
export class Activity {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List workspace activity audit trail
   *
   * @remarks
   * Returns workspace activity events with optional filtering. Uses cursor-based pagination;
   * `limit` is 1–100 (default 50).
   *
   * Filters:
   * - `action`: Exact match on activity action (e.g., "post_created", "member_added").
   * - `actor_type`: Filter by actor type (user, system, api, automation).
   * - `since`: ISO 8601 timestamp; returns events at or after this time.
   * - `until`: ISO 8601 timestamp; returns events at or before this time.
   * - `cursor`: Opaque pagination cursor (omit on first request).
   * - `limit`: Page size (1–100, default 50).
   *
   * Note: Response excludes `before_state` and `after_state` fields (PII/security risk). The audit
   * trail is metadata-only; detailed state changes require a separate design.
   *
   * @returns Activity event list with cursor pagination
   *
   * @throws {@link Activity.ListActivityError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listActivity(
    request: Activity.ListActivityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ActivityListEnvelope, Activity.ListActivityError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/activity"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "action", value: request.action, schema: s.optional(s.string()) },
          {
            name: "actor_type",
            value: request.actorType,
            schema: s.optional(s.lazy(() => actorTypeListActivitySchema)),
          },
          { name: "since", value: request.since, schema: s.optional(s.dateTime()) },
          { name: "until", value: request.until, schema: s.optional(s.dateTime()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [
          {
            name: "x-aidelly-workspace-id",
            value: request.xAidellyWorkspaceId,
            schema: s.optional(s.string()),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: activityListEnvelopeSchema },
        errorFactory: Activity.ListActivityError,
      },
      options,
    );
  }
}

export namespace Activity {
  export type ListActivityRequest = {
    /** Exact match on activity action (e.g., "post_created"). */
    action?: string;
    /** Filter by actor type. */
    actorType?: ActorTypeListActivity;
    /** ISO 8601 timestamp; returns events at or after this time. */
    since?: Date;
    /** ISO 8601 timestamp; returns events at or before this time. */
    until?: Date;
    /** Page size (1–100, default 50). @default 50 */
    limit?: number;
    /** Opaque cursor for next page (omit on first request). */
    cursor?: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export const listActivityRequestSchema: Schema<ListActivityRequest> = s.lazySchema(() =>
    s.object<ListActivityRequest>({
      action: s.optional(s.string()),
      actorType: s.optional(s.lazy(() => actorTypeListActivitySchema)),
      since: s.optional(s.dateTime()),
      until: s.optional(s.dateTime()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
      cursor: s.optional(s.string()),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class ListActivityError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListActivityError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}
