import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Accounts } from "./resources/accounts.js";
import { Activity } from "./resources/activity.js";
import { Analytics } from "./resources/analytics.js";
import { ApprovalSettings } from "./resources/approval-settings.js";
import { Approvals } from "./resources/approvals.js";
import { Automations } from "./resources/automations.js";
import { Bio } from "./resources/bio.js";
import { BrandInterview } from "./resources/brand-interview.js";
import { Brand } from "./resources/brand.js";
import { Calendar } from "./resources/calendar.js";
import { Campaigns } from "./resources/campaigns.js";
import { ClientReviewLinks } from "./resources/client-review-links.js";
import { Competitors } from "./resources/competitors.js";
import { ConnectLinks } from "./resources/connect-links.js";
import { Connections } from "./resources/connections.js";
import { Creators } from "./resources/creators.js";
import { DestinationPresets } from "./resources/destination-presets.js";
import { Drafts } from "./resources/drafts.js";
import { Ecommerce } from "./resources/ecommerce.js";
import { Ideas } from "./resources/ideas.js";
import { ImageEditor } from "./resources/image-editor.js";
import { Inbox } from "./resources/inbox.js";
import { Links } from "./resources/links.js";
import { Media } from "./resources/media.js";
import { Photos } from "./resources/photos.js";
import { PostApprovals } from "./resources/post-approvals.js";
import { Posts } from "./resources/posts.js";
import { Prompts } from "./resources/prompts.js";
import { Queues } from "./resources/queues.js";
import { ReportLinks } from "./resources/report-links.js";
import { Reports } from "./resources/reports.js";
import { Repurpose } from "./resources/repurpose.js";
import { ScheduledPosts } from "./resources/scheduled-posts.js";
import { Tasks } from "./resources/tasks.js";
import { Usage } from "./resources/usage.js";
import { ViralTrends } from "./resources/viral-trends.js";
import { Webhooks } from "./resources/webhooks.js";
import { WhiteLabel } from "./resources/white-label.js";
import { Workspaces } from "./resources/workspaces.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Customer-facing API for publishing and scheduling social posts through Aidelly. All responses use
 * `{ success, data | error, request_id }`.
 *
 * This API is optimized for single-user project integrations and AI agents:
 * - deterministic error codes
 * - required idempotency on writes
 * - plan-aware rate-limit headers on authenticated responses
 */
export class AidellyAiClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accounts?: Accounts;
  #activity?: Activity;
  #analytics?: Analytics;
  #approvals?: Approvals;
  #approvalSettings?: ApprovalSettings;
  #automations?: Automations;
  #bio?: Bio;
  #brand?: Brand;
  #brandInterview?: BrandInterview;
  #calendar?: Calendar;
  #campaigns?: Campaigns;
  #clientReviewLinks?: ClientReviewLinks;
  #competitors?: Competitors;
  #connections?: Connections;
  #connectLinks?: ConnectLinks;
  #creators?: Creators;
  #destinationPresets?: DestinationPresets;
  #drafts?: Drafts;
  #ecommerce?: Ecommerce;
  #ideas?: Ideas;
  #imageEditor?: ImageEditor;
  #inbox?: Inbox;
  #links?: Links;
  #media?: Media;
  #photos?: Photos;
  #postApprovals?: PostApprovals;
  #posts?: Posts;
  #prompts?: Prompts;
  #queues?: Queues;
  #reportLinks?: ReportLinks;
  #reports?: Reports;
  #repurpose?: Repurpose;
  #scheduledPosts?: ScheduledPosts;
  #tasks?: Tasks;
  #usage?: Usage;
  #viralTrends?: ViralTrends;
  #webhooks?: Webhooks;
  #whiteLabel?: WhiteLabel;
  #workspaces?: Workspaces;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AIDELLY_AI_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AidellyAiClient/1.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options, this.#servers, this.#rawClient);
  }

  get accounts(): Accounts {
    return (this.#accounts ??= new Accounts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Workspace activity audit trail (#2005). Read-only access to historical events. Requires
   * `activity:read` scope.
   */
  get activity(): Activity {
    return (this.#activity ??= new Activity(this.#rawClient, this.#servers, this.#auth));
  }

  get analytics(): Analytics {
    return (this.#analytics ??= new Analytics(this.#rawClient, this.#servers, this.#auth));
  }

  get approvals(): Approvals {
    return (this.#approvals ??= new Approvals(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Workspace approval gate settings — the "require member approval" toggle that drives the Team
   * Approvals queue. Public API preview.
   */
  get approvalSettings(): ApprovalSettings {
    return (this.#approvalSettings ??= new ApprovalSettings(this.#rawClient, this.#servers, this.#auth));
  }

  get automations(): Automations {
    return (this.#automations ??= new Automations(this.#rawClient, this.#servers, this.#auth));
  }

  get bio(): Bio {
    return (this.#bio ??= new Bio(this.#rawClient, this.#servers, this.#auth));
  }

  get brand(): Brand {
    return (this.#brand ??= new Brand(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Brand Interview question track generator (#812). Public API preview.
   */
  get brandInterview(): BrandInterview {
    return (this.#brandInterview ??= new BrandInterview(this.#rawClient, this.#servers, this.#auth));
  }

  get calendar(): Calendar {
    return (this.#calendar ??= new Calendar(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Content campaigns (#1351) — the grouping/reporting dimension posts are tagged with. Deleting a
   * campaign that publish history references soft-deletes it so the history keeps its grouping
   * (#2590).
   */
  get campaigns(): Campaigns {
    return (this.#campaigns ??= new Campaigns(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Client review portal links (#1347). Allow clients to review and provide feedback on posts
   * before publication, without requiring an Aidelly account.
   */
  get clientReviewLinks(): ClientReviewLinks {
    return (this.#clientReviewLinks ??= new ClientReviewLinks(this.#rawClient, this.#servers, this.#auth));
  }

  get competitors(): Competitors {
    return (this.#competitors ??= new Competitors(this.#rawClient, this.#servers, this.#auth));
  }

  get connections(): Connections {
    return (this.#connections ??= new Connections(this.#rawClient, this.#servers, this.#auth));
  }

  get connectLinks(): ConnectLinks {
    return (this.#connectLinks ??= new ConnectLinks(this.#rawClient, this.#servers, this.#auth));
  }

  get creators(): Creators {
    return (this.#creators ??= new Creators(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Multi-channel posting presets (#1351). Fan one post out to multiple accounts/platforms with
   * per-channel customization.
   */
  get destinationPresets(): DestinationPresets {
    return (this.#destinationPresets ??= new DestinationPresets(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Post drafts — work-in-progress content saved for later composition. Drafts are never published;
   * they exist solely for planning and editing. Use the `draft_planned_for` field to position
   * drafts on the content calendar. Requires `drafts:read` or `drafts:write` scopes.
   */
  get drafts(): Drafts {
    return (this.#drafts ??= new Drafts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * E-commerce store connections (Shopify, WooCommerce, Etsy, Wix) and product browsing. Public API
   * preview — route handlers ship in a follow-up release; in-app behavior already lives at
   * /api/ecommerce/*.
   */
  get ecommerce(): Ecommerce {
    return (this.#ecommerce ??= new Ecommerce(this.#rawClient, this.#servers, this.#auth));
  }

  get ideas(): Ideas {
    return (this.#ideas ??= new Ideas(this.#rawClient, this.#servers, this.#auth));
  }

  get imageEditor(): ImageEditor {
    return (this.#imageEditor ??= new ImageEditor(this.#rawClient, this.#servers, this.#auth));
  }

  get inbox(): Inbox {
    return (this.#inbox ??= new Inbox(this.#rawClient, this.#servers, this.#auth));
  }

  get links(): Links {
    return (this.#links ??= new Links(this.#rawClient, this.#servers, this.#auth));
  }

  get media(): Media {
    return (this.#media ??= new Media(this.#rawClient, this.#servers, this.#auth));
  }

  get photos(): Photos {
    return (this.#photos ??= new Photos(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Team Approvals queue and audit events (#788). List pending posts, approve or reject them, and
   * read the audit trail. Requires `approvals:read` / `approvals:write`.
   */
  get postApprovals(): PostApprovals {
    return (this.#postApprovals ??= new PostApprovals(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Post creation, scheduling, and management. Includes comments (discussions) for threaded
   * collaboration on post drafts. Requires `posts:read` or `posts:write`; comments additionally
   * require `comments:read` or `comments:write` scopes.
   */
  get posts(): Posts {
    return (this.#posts ??= new Posts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Prompt library execution for AI-generated content (#2005). Run prompts with custom inputs and
   * receive generated output. Listing requires `prompts:read`; running requires `prompts:write`.
   */
  get prompts(): Prompts {
    return (this.#prompts ??= new Prompts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Recurring content scheduling queues (#1351). Define weekly time slots where posts are
   * automatically published.
   */
  get queues(): Queues {
    return (this.#queues ??= new Queues(this.#rawClient, this.#servers, this.#auth));
  }

  get reportLinks(): ReportLinks {
    return (this.#reportLinks ??= new ReportLinks(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Analytics report share links and distribution (#1354).
   */
  get reports(): Reports {
    return (this.#reports ??= new Reports(this.#rawClient, this.#servers, this.#auth));
  }

  get repurpose(): Repurpose {
    return (this.#repurpose ??= new Repurpose(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Scheduled posts API, including compose-time auto-recycle (#847) and the self-healing publish
   * audit trail (#852). Public API preview.
   */
  get scheduledPosts(): ScheduledPosts {
    return (this.#scheduledPosts ??= new ScheduledPosts(this.#rawClient, this.#servers, this.#auth));
  }

  get tasks(): Tasks {
    return (this.#tasks ??= new Tasks(this.#rawClient, this.#servers, this.#auth));
  }

  get usage(): Usage {
    return (this.#usage ??= new Usage(this.#rawClient, this.#servers, this.#auth));
  }

  get viralTrends(): ViralTrends {
    return (this.#viralTrends ??= new ViralTrends(this.#rawClient, this.#servers, this.#auth));
  }

  get webhooks(): Webhooks {
    return (this.#webhooks ??= new Webhooks(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Agency white-label branding configuration (#1644). Manage logos, colors, emails, and visibility
   * toggles for white-label agency tenants.
   */
  get whiteLabel(): WhiteLabel {
    return (this.#whiteLabel ??= new WhiteLabel(this.#rawClient, this.#servers, this.#auth));
  }

  get workspaces(): Workspaces {
    return (this.#workspaces ??= new Workspaces(this.#rawClient, this.#servers, this.#auth));
  }
}
