// smithy-typescript generated code
import type { IdentityProvider, PrincipalType, TelemetryType, ViewType } from "./enums";
import type {
  AccessProfile,
  AutoInvestigationEntry,
  Domain,
  EncryptionConfiguration,
  IdentityProviderConfiguration,
  Integration,
  IntegrationCredential,
  IntegrationIdentifier,
  IntelligenceNotificationTargetEntry,
  NotificationRule,
  OmniDashboard,
  OrganizationDomain,
  Rule,
  Sli,
  SloObjective,
  SloServiceAttributes,
  Space,
  SpaceIdentityCenterConfiguration,
} from "./models_0";

/**
 * @public
 */
export interface ListTelemetryFieldsRequest {
  /**
   * The name of the dataset to list fields for.
   * @public
   */
  dataSetName: string | undefined;

  /**
   * The type of telemetry to filter fields by.
   * @public
   */
  telemetryType?: TelemetryType | undefined;

  /**
   * Inclusive start of the lookback window. When omitted, the service
   * defaults to the configured lookback before endTime.
   * @public
   */
  startTime?: Date | undefined;

  /**
   * Inclusive end of the lookback window. When omitted, the service
   * defaults to the current time.
   * @public
   */
  endTime?: Date | undefined;

  /**
   * A token to retrieve the next page of results. Reserved for future
   * pagination; the service does not paginate at this time and returns null.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTelemetryQuerySessionsRequest {
  /**
   * A token to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of sessions to return per page.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary information about a query session, including its identifier, name,
 * and activity timestamps.
 * @public
 */
export interface SessionSummary {
  /**
   * The unique ID of the session.
   * @public
   */
  sessionId: string | undefined;

  /**
   * The timestamp when the session was created.
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The timestamp of the most recent activity in the session.
   * @public
   */
  lastActivityAt?: Date | undefined;

  /**
   * The human-readable name of the session. Names under `/aws/` are reserved
   * for service integrations.
   * @public
   */
  sessionName?: string | undefined;
}

/**
 * @public
 */
export interface ListTelemetryQuerySessionsResponse {
  /**
   * The list of session summaries.
   * @public
   */
  sessions: SessionSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListViewsRequest {
  /**
   * Return only views of this ownership category.
   * @public
   */
  type?: ViewType | undefined;

  /**
   * The maximum number of views to return per page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A token to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary information about a view. Does not include the view definition.
 * @public
 */
export interface ViewSummary {
  /**
   * The name of the view.
   * @public
   */
  name: string | undefined;

  /**
   * The ownership category of the view.
   * @public
   */
  type: ViewType | undefined;

  /**
   * The description of the view.
   * @public
   */
  description?: string | undefined;

  /**
   * The timestamp when the view was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the view was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListViewsResponse {
  /**
   * The list of view summaries.
   * @public
   */
  items: ViewSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The request for updating the intelligence configuration of the calling account.
 * @public
 */
export interface PutIntelligenceConfigurationInput {
  /**
   * Whether to enable Observations, which detects anomalies and correlates them into
   * observations, for the calling account. Set it to true to enable and to false to disable.
   *
   * Observations is in preview release and is subject to change.
   * @public
   */
  intelligenceEnabled?: boolean | undefined;

  /**
   * Optional KMS key ARN to configure customer-managed encryption for anomaly data. The key
   * must be in the calling account and in the current Region. A key in another account or
   * another Region fails with ValidationException and nothing is saved.
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * Set to true to disassociate the configured KMS key. Mutually exclusive with
   * kmsKeyArn; the service returns ValidationException if both are provided.
   * @public
   */
  removeKmsKey?: boolean | undefined;

  /**
   * A token that identifies the request: 1 to 64 printable ASCII characters, with no spaces.
   * For this operation, the token does not make a retry safe: the service checks only its
   * format, and does not store the token or compare it with earlier requests, so a request
   * sent again with the same token is processed again as a new request, not answered with
   * the first result.
   * Sending the same settings again saves them again, and a notification target sent
   * without a targetId is added again with a new targetId. A retry fails with
   * ConflictException only if another update of the configuration is saved while the
   * retry is being processed. To find out whether an earlier attempt was saved, call
   * GetIntelligenceConfiguration.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The destinations Intelligence notifications are sent to. Omit it to leave the
   * stored targets unchanged, send an empty list to remove all targets, and send any
   * other list to replace the stored list in full.
   *
   * Send a new entry without a targetId; the service assigns one. For an existing
   * entry, echo its targetId and its target, including metadata, unchanged; its filter
   * may change. Every write that changes the list re-validates all of its targets,
   * and if any target fails, the request fails with ValidationException and nothing
   * is stored.
   *
   * A save that adds a target, or changes the filter of a stored target, needs
   * Intelligence already enabled on the account and not turned off by the same request,
   * permission to view observations (cloudwatch:ListObservations), and kms:Decrypt on
   * the configuration's customer managed key when one is set. A save that adds a slack
   * or pagerduty target, or changes its filter, also needs cloudwatch:InvokeIntegration
   * on its integration. A save that adds an sns target also needs sns:GetTopicAttributes
   * on its topic. Removing targets and sending an empty list need none of these.
   *
   * The list replaces the targets stored when the service reads the configuration for
   * this request, so of two requests that change the targets one after the other, the
   * later one replaces the list the earlier one saved. If the stored targets change
   * while the request is being saved, the request fails with ConflictException and
   * nothing is stored, so the caller reads the configuration again and retries. There is
   * no version member to send for the targets: the service compares against the targets
   * it read for this request.
   *
   * Observations is in preview release and is subject to change.
   * @public
   */
  notificationTargets?: IntelligenceNotificationTargetEntry[] | undefined;

  /**
   * The automatic-investigation entries for the account in this Region. Omit it to
   * leave the stored entries unchanged, send an empty list to turn automatic
   * investigations off, and send any other list to replace the stored entries in full.
   * An entry for the stored integration sent without minimumSeverity keeps the stored
   * minimumSeverity.
   *
   * Each entry names the ARN of an active AWS DevOps Agent integration in the
   * account and Region. For each entry that the request adds, or whose integration or
   * effective minimumSeverity it changes, the caller needs permission to view and to
   * invoke that integration. At most one entry is accepted, and it covers the entire
   * account. If any check fails, the request fails and nothing is stored. If the stored
   * entries change while the request is being saved, the request fails with
   * ConflictException and nothing is stored, so the caller reads the configuration
   * again and retries. There is no version member to send for these entries: the
   * service compares against the entries it read for this request.
   *
   * Observations is in preview release and is subject to change.
   * @public
   */
  autoInvestigations?: AutoInvestigationEntry[] | undefined;
}

/**
 * The intelligence configuration for the calling account after the update.
 * @public
 */
export interface PutIntelligenceConfigurationOutput {
  /**
   * The AWS account ID this configuration applies to.
   * @public
   */
  accountId: string | undefined;

  /**
   * Whether Observations, which detects anomalies and correlates them into observations,
   * is enabled for the account. It is false when the account has not enabled it.
   *
   * Observations is in preview release and is subject to change.
   * @public
   */
  intelligenceEnabled?: boolean | undefined;

  /**
   * The currently active KMS key ARN for customer-managed encryption, if configured.
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * ISO-8601 timestamp of the last update.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * ISO-8601 timestamp of initial creation.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The destinations Intelligence notifications are sent to. Every entry carries
   * its service-assigned targetId.
   *
   * Observations is in preview release and is subject to change.
   * @public
   */
  notificationTargets?: IntelligenceNotificationTargetEntry[] | undefined;

  /**
   * The automatic-investigation entries for the account in this Region. Absent or
   * empty means automatic investigations are off.
   *
   * Observations is in preview release and is subject to change.
   * @public
   */
  autoInvestigations?: AutoInvestigationEntry[] | undefined;
}

/**
 * @public
 */
export interface SearchPrincipalsInput {
  /**
   * The ID of the domain to search within.
   * @public
   */
  domainId: string | undefined;

  /**
   * A search term to match against user names, display names, and IDs. Pass * to list
   * all principals. Maximum 128 characters.
   * @public
   */
  searchQuery: string | undefined;

  /**
   * The maximum number of results to return. Defaults to 100.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A token to retrieve the next page of results. Supply the same searchQuery used
   * on the request that returned it. Tokens expire after 24 hours.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A user or group matched by SearchPrincipals.
 * @public
 */
export interface PrincipalSearchResult {
  /**
   * The unique ID of the principal.
   * @public
   */
  principalId: string | undefined;

  /**
   * Whether the principal is a user or a group.
   * @public
   */
  principalType: PrincipalType | undefined;

  /**
   * The display name of the principal.
   * @public
   */
  displayName: string | undefined;

  /**
   * The user name of the principal. Present for users only.
   * @public
   */
  userName?: string | undefined;

  /**
   * An optional description of the principal.
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface SearchPrincipalsOutput {
  /**
   * The list of matching principals.
   * @public
   */
  results: PrincipalSearchResult[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface StartTelemetryQueryRequest {
  /**
   * The query string to execute.
   * @public
   */
  queryString: string | undefined;

  /**
   * The unique ID of the session.
   * @public
   */
  sessionId: string | undefined;
}

/**
 * @public
 */
export interface StartTelemetryQueryResponse {
  /**
   * The unique ID of the query.
   * @public
   */
  queryId: string | undefined;

  /**
   * The unique ID of the session.
   * @public
   */
  sessionId: string | undefined;
}

/**
 * @public
 */
export interface StartTelemetryQuerySessionRequest {
  /**
   * A human-readable name for the session. Names under `/aws/` are reserved
   * for service integrations.
   * @public
   */
  sessionName?: string | undefined;
}

/**
 * @public
 */
export interface StartTelemetryQuerySessionResponse {
  /**
   * The unique ID of the session.
   * @public
   */
  sessionId: string | undefined;
}

/**
 * @public
 */
export interface StopTelemetryQueryRequest {
  /**
   * The unique ID of the query.
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface StopTelemetryQueryResponse {}

/**
 * @public
 */
export interface StopTelemetryQuerySessionRequest {
  /**
   * The unique ID of the session.
   * @public
   */
  sessionId: string | undefined;
}

/**
 * @public
 */
export interface StopTelemetryQuerySessionResponse {}

/**
 * @public
 */
export interface SubmitFeedbackInput {
  /**
   * The feedback to record, as free text — what was helpful, wrong, or missing. A request
   * that omits it, or whose value is only whitespace, returns a ValidationException.
   * @public
   */
  text: string | undefined;
}

/**
 * SubmitFeedback returns no body: feedback is opaque to the caller once sent
 * (there is no retrieval path), so the server-minted id is not surfaced.
 * @public
 */
export interface SubmitFeedbackOutput {}

/**
 * @public
 */
export interface UpdateAccessProfileInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The unique ID of the access profile to update.
   * @public
   */
  profileId: string | undefined;

  /**
   * A new name for the access profile. Omit to leave unchanged.
   * @public
   */
  name?: string | undefined;

  /**
   * A new description of the access profile. Omit to leave unchanged.
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAccessProfileOutput {
  /**
   * The access profile.
   * @public
   */
  accessProfile: AccessProfile | undefined;
}

/**
 * @public
 */
export interface UpdateAlertInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The alert to update.
   * @public
   */
  alertId: string | undefined;

  /**
   * The ID of the access profile associated with the alert.
   * @public
   */
  profileId?: string | undefined;

  /**
   * A new display name for the alert. Omit to leave the name unchanged
   * (apply-if-present / PATCH). Same constraints as CreateAlert.name; the
   * name is not the alert's identity, so a rename never changes the alertId.
   * @public
   */
  name?: string | undefined;

  /**
   * A new description of the alert. Omit to leave unchanged.
   * @public
   */
  description?: string | undefined;

  /**
   * The rule that defines how the alert is evaluated. Omit to leave unchanged.
   * For a telemetryRule, each of \{@code query\}, \{@code condition\}, \{@code evaluation\}
   * and \{@code noData\} is replaced whole when present. For an sloRule, each of
   * \{@code sloId\}, \{@code condition\}, \{@code evaluation\} and \{@code noData\} is applied
   * only when supplied; omitted members keep their stored value, and a supplied block
   * is replaced whole. Within any supplied block, an omitted optional member is cleared
   * to unset (null/absent), not preserved from the stored alert or defaulted. The rule
   * kind cannot change: supplying a sloRule for a telemetry alert, or a telemetryRule
   * for an SLO alert, is a validation error.
   * @public
   */
  rule?: Rule | undefined;

  /**
   * Whether actions (notifications) are enabled for this alert.
   * Omitted = leave existing value unchanged.
   * @public
   */
  notificationsEnabled?: boolean | undefined;

  /**
   * Replaces the entire notification rule list when present; full-replace,
   * not merge. Omitted = leave existing rules unchanged. An empty list
   * clears all rules (the alert keeps evaluating; only notifications stop).
   * @public
   */
  notificationRules?: NotificationRule[] | undefined;
}

/**
 * @public
 */
export interface UpdateAlertOutput {}

/**
 * @public
 */
export interface UpdateDomainInput {
  /**
   * The unique ID of the domain to update.
   * @public
   */
  domainId: string | undefined;

  /**
   * A new name for the domain. Omit to leave unchanged. Must be 3-63 characters:
   * lowercase letters, numbers, and hyphens. It must begin and end with a letter or
   * number and cannot contain consecutive hyphens.
   * @public
   */
  name?: string | undefined;

  /**
   * The identity providers to configure for the domain.
   * @public
   */
  identityProviders?: IdentityProvider[] | undefined;

  /**
   * Identity provider configuration for the domain.
   * @public
   */
  identityProviderConfiguration?: IdentityProviderConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateDomainOutput {
  /**
   * The details of the updated domain.
   * @public
   */
  domain: Domain | undefined;
}

/**
 * @public
 */
export interface UpdateDomainForOrganizationInput {
  /**
   * The ID of the organization domain to update.
   * @public
   */
  domainId: string | undefined;

  /**
   * A new name for the organization domain. Omit to leave unchanged. Must be 3-63
   * characters: lowercase letters, numbers, and hyphens. It must begin and end with a
   * letter or number and cannot contain consecutive hyphens.
   * @public
   */
  name?: string | undefined;

  /**
   * The identity providers to configure for the domain. Omit to leave unchanged.
   * @public
   */
  identityProviders?: IdentityProvider[] | undefined;

  /**
   * Identity provider configuration for the domain. Omit to leave unchanged.
   * @public
   */
  identityProviderConfiguration?: IdentityProviderConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateDomainForOrganizationOutput {
  /**
   * The details of the updated organization domain.
   * @public
   */
  organizationDomain: OrganizationDomain | undefined;
}

/**
 * The request for updating an existing integration.
 * @public
 */
export interface UpdateIntegrationInput {
  /**
   * Identifies the integration to update — exactly one of integrationId,
   * integrationArn, or integrationName.
   * @public
   */
  identifier: IntegrationIdentifier | undefined;

  /**
   * The replacement credential used to authenticate with the provider.
   * @public
   */
  credential?: IntegrationCredential | undefined;

  /**
   * The provider-specific attributes to associate with the integration.
   * @public
   */
  integrationAttributes?: Record<string, string> | undefined;

  /**
   * The Amazon Resource Name of the IAM role assumed to access the integration.
   * @public
   */
  roleArn?: string | undefined;
}

/**
 * The response from updating an integration.
 * @public
 */
export interface UpdateIntegrationOutput {
  /**
   * The details of the updated integration. This is the same object returned by
   * GetIntegration and CreateIntegration. Populated on a successful update; absent
   * only if the post-update read-back of the resource did not complete.
   * @public
   */
  integration?: Integration | undefined;
}

/**
 * @public
 */
export interface UpdateLookupRequest {
  /**
   * The id of the lookup table to update.
   * @public
   */
  identifier: string | undefined;

  /**
   * The new description of the lookup table. Omit to leave the description
   * unchanged, or supply an empty string to remove it, leaving the table
   * with no description.
   * @public
   */
  description?: string | undefined;

  /**
   * The replacement CSV content of the lookup table. Omit to leave the
   * content unchanged. At most one of body and queryId may be specified.
   * @public
   */
  body?: string | undefined;

  /**
   * The identifier of a query whose results become the lookup table's
   * content.
   * @public
   */
  queryId?: string | undefined;

  /**
   * The ARN of a customer managed KMS key used to encrypt the lookup
   * table's content.
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateLookupResponse {
  /**
   * The ARN of the lookup table.
   * @public
   */
  arn: string | undefined;

  /**
   * The timestamp when the lookup table's content was last written.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface UpdateOmniDashboardInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The unique ID of the dashboard.
   * @public
   */
  dashboardId: string | undefined;

  /**
   * The new dashboard definition, as a JSON document. Maximum 1 MiB. Omit to
   * leave unchanged.
   * @public
   */
  body?: string | undefined;

  /**
   * A new name for the dashboard. Omit to leave unchanged.
   * @public
   */
  name?: string | undefined;

  /**
   * A new description of the dashboard. Omit to leave unchanged.
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateOmniDashboardOutput {
  /**
   * The dashboard.
   * @public
   */
  omniDashboard: OmniDashboard | undefined;
}

/**
 * @public
 */
export interface UpdateOmniSloInput {
  /**
   * The unique ID of the space that owns the SLO.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The SLO to update.
   * @public
   */
  sloId: string | undefined;

  /**
   * A new display name. Renaming never changes the sloId or the ARN.
   * @public
   */
  name?: string | undefined;

  /**
   * A new description.
   * @public
   */
  description?: string | undefined;

  /**
   * Replaces the whole service attributes block, so resend every member to
   * keep. Omit it to leave the stored attributes unchanged.
   * @public
   */
  serviceAttributes?: SloServiceAttributes | undefined;

  /**
   * Replaces the whole SLI. Starts a new revision.
   * @public
   */
  sli?: Sli | undefined;

  /**
   * Replaces the whole objective, including the time window, so resend every
   * member to keep. The error budget is recomputed from the stored window
   * totals; no new revision starts.
   * @public
   */
  objective?: SloObjective | undefined;
}

/**
 * @public
 */
export interface UpdateOmniSloOutput {}

/**
 * @public
 */
export interface UpdateSpaceInput {
  /**
   * The unique ID of the space to update.
   * @public
   */
  spaceId: string | undefined;

  /**
   * Identity Center settings for this space. Omit to leave the configuration unchanged.
   * @public
   */
  identityCenterConfiguration?: SpaceIdentityCenterConfiguration | undefined;

  /**
   * A new name for the space. Omit to leave unchanged. Must be 3-64 characters:
   * lowercase letters, numbers, and hyphens. It must begin and end with a letter or
   * number and cannot contain consecutive hyphens.
   * @public
   */
  name?: string | undefined;

  /**
   * The ARN of the IAM role used by AgentCore online evaluation. Must be in the
   * caller's account. Omit if the space does not use AgentCore online evaluation.
   * @public
   */
  agentCoreEvaluationRoleArn?: string | undefined;

  /**
   * How to encrypt the space's data at rest. Omit to leave encryption unchanged.
   * Pass `encryptionStrategy` AWS_OWNED to stop using a customer managed key and
   * revert to service owned encryption.
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateSpaceOutput {
  /**
   * The updated details of the space.
   * @public
   */
  space: Space | undefined;
}

/**
 * @public
 */
export interface UpdateViewRequest {
  /**
   * The name of the view to update.
   * @public
   */
  name: string | undefined;

  /**
   * The new SQL query that defines the view. Omit to leave unchanged.
   * @public
   */
  definition?: string | undefined;

  /**
   * The new description of the view. Omit to leave unchanged.
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateViewResponse {
  /**
   * The name of the view.
   * @public
   */
  name: string | undefined;

  /**
   * The ownership category of the view.
   * @public
   */
  type: ViewType | undefined;

  /**
   * The description of the view.
   * @public
   */
  description?: string | undefined;

  /**
   * The SQL query that defines the view.
   * @public
   */
  definition: string | undefined;

  /**
   * The timestamp when the view was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the view was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The ARN of the view.
   * @public
   */
  arn: string | undefined;
}

/**
 * A telemetry field available for use in query expressions.
 * @public
 */
export interface Field {
  /**
   * The name of the field. Field names are case-sensitive and must be used
   * exactly as returned when referencing them in query expressions.
   * @public
   */
  name: string | undefined;

  /**
   * Child fields nested under this field.
   * @public
   */
  children?: Field[] | undefined;
}

/**
 * @public
 */
export interface ListTelemetryFieldsResponse {
  /**
   * The list of fields available for queries.
   * @public
   */
  fields: Field[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}
