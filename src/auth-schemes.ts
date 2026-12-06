import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { oauth2RefreshableScheme } from "./core/auth/oauth2-schemes.js";
import { oauth2AuthorizationCodeStrategy } from "./core/auth/oauth2-strategies.js";
import { bearerAuth } from "./core/auth/schemes.js";
import type { RawClient } from "./core/raw-client.js";
import { environmentVariable } from "./core/runtime-environment.js";
import type { Servers } from "./servers.js";

export type AuthSchemes = {
  readonly bearerAuth: AuthScheme;
  readonly oauth2: AuthScheme;
};

export function buildAuthSchemes(
  options: ClientOptions,
  servers: Servers,
  rawClient: RawClient,
): AuthSchemes {
  return {
    bearerAuth: bearerAuth("bearerAuth", options.bearerAuth ?? environmentVariable("AIDELLY_AI_BEARER_AUTH")),
    oauth2: oauth2RefreshableScheme(
      "oauth2",
      options.oauth2,
      options.oauth2Strategy ??
        oauth2AuthorizationCodeStrategy({
          authorizationUrl: servers.authServer("/authorize"),
          tokenUrl: servers.authServer("/token"),
          rawClient,
          placement: "header",
        }),
      "posts:write posts:read photos:write media:write connections:read webhooks:manage approvals:read approvals:write inbox:read inbox:write automations:read automations:write queues:read queues:write destination-presets:read destination-presets:write calendar:read calendar:write analytics:read analytics:write brand:read brand:write workspaces:read workspaces:write team:read team:write repurpose:read repurpose:write ideas:read ideas:write links:read links:write connect_links:read connect_links:write bio:read bio:write image_editor:read image_editor:write viral_trends:read creators:read creators:write competitors:read competitors:write reports:read reports:write tasks:read tasks:write white-label:read white-label:write drafts:read drafts:write activity:read credits:read comments:read comments:write prompts:read prompts:write",
    ),
  };
}
