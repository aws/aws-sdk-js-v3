// smithy-typescript generated code
import type {
  Action,
  AzureEventHubTier,
  AzureTelemetryType,
  CentralizationFailureReason,
  CentralizeWithDataProtection,
  ConnectorProvider,
  ContextGraphStatus,
  DeletionProtection,
  DestinationType,
  EncryptedLogGroupStrategy,
  EncryptionConflictResolutionStrategy,
  EncryptionScope,
  EncryptionStrategy,
  FilterBehavior,
  FilterRequirement,
  IntegrationStatus,
  LogType,
  MskEnhancedMonitoringLevel,
  OutputFormat,
  RecordFormat,
  ResourceType,
  RuleHealth,
  SetupFormat,
  SignalType,
  SSEAlgorithm,
  Status,
  TagConflictResolutionStrategy,
  TagPropagationFailureReason,
  TagPropagationStatus,
  TelemetryEnrichmentStatus,
  TelemetryPipelineStatus,
  TelemetrySourceType,
  TelemetryState,
  TelemetryType,
  ThirdPartyTelemetryEnrichmentStatus,
  ThirdPartyTelemetrySource,
  VPCFlowLogTagFieldResourceType,
  WAFLogType,
} from "./enums";

/**
 * Condition that matches based on the specific WAF action taken on the request.
 *
 * @public
 */
export interface ActionCondition {
  /**
   * The WAF action to match against (ALLOW, BLOCK, COUNT, CAPTCHA, CHALLENGE, EXCLUDED_AS_COUNT).
   *
   * @public
   */
  Action?: Action | undefined;
}

/**
 * Defines criteria for selecting resources based on field values.
 *
 * @public
 */
export interface AdvancedFieldSelector {
  /**
   * The name of the field to use for selection.
   *
   * @public
   */
  Field: string | undefined;

  /**
   * Matches if the field value equals the specified value.
   *
   * @public
   */
  Equals?: string[] | undefined;

  /**
   * Matches if the field value starts with the specified value.
   *
   * @public
   */
  StartsWith?: string[] | undefined;

  /**
   * Matches if the field value ends with the specified value.
   *
   * @public
   */
  EndsWith?: string[] | undefined;

  /**
   * Matches if the field value does not equal the specified value.
   *
   * @public
   */
  NotEquals?: string[] | undefined;

  /**
   * Matches if the field value does not start with the specified value.
   *
   * @public
   */
  NotStartsWith?: string[] | undefined;

  /**
   * Matches if the field value does not end with the specified value.
   *
   * @public
   */
  NotEndsWith?: string[] | undefined;
}

/**
 * Advanced event selectors let you create fine-grained selectors for management, data, and network activity events.
 *
 * @public
 */
export interface AdvancedEventSelector {
  /**
   * An optional, descriptive name for an advanced event selector, such as "Log data events for only two S3 buckets".
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Contains all selector statements in an advanced event selector.
   *
   * @public
   */
  FieldSelectors: AdvancedFieldSelector[] | undefined;
}

/**
 * Selects every Azure subscription that Azure role-based access control (Azure RBAC) allows the connector to read. Subscriptions that the
 * connector can read later are included automatically.
 *
 * @public
 */
export interface AllSubscriptions {}

/**
 * Configuration for Flow Log Storage Accounts that the setup creates, one in each Region that ingests Flow Logs.
 *
 * @public
 */
export interface AzureAwsManagedFlowLogs {
  /**
   * The number of days that the created Storage Accounts keep Flow Logs.
   *
   * @public
   */
  RetentionDays: number | undefined;
}

/**
 * The configuration of a connector to Microsoft Azure.
 *
 * @public
 */
export interface AzureConnectorConfiguration {
  /**
   * The ID of the Microsoft Entra ID tenant.
   *
   * @public
   */
  TenantIdentifier: string | undefined;

  /**
   * The application (client) ID of the Azure app registration. The app registration must have a federated identity credential that trusts
   * the Amazon Web Services OpenID Connect (OIDC) issuer for your account.
   *
   * @public
   */
  ClientIdentifier: string | undefined;
}

/**
 * Limits a query to a management group or to specific subscriptions.
 *
 * @public
 */
export interface AzureQueryScope {
  /**
   * Limits the query to resources under this management group.
   *
   * @public
   */
  ManagementGroupId?: string | undefined;

  /**
   * Limits the query to these subscriptions. You can specify 1–1000 subscriptions.
   *
   * @public
   */
  SubscriptionIds?: string[] | undefined;
}

/**
 * A query that lists Azure Event Hubs.
 *
 * @public
 */
export interface AzureEventHubsQuery {
  /**
   * Limits the query to a management group or to specific subscriptions.
   *
   * @public
   */
  Scope?: AzureQueryScope | undefined;

  /**
   * Limits the results to Event Hubs in this namespace.
   *
   * @public
   */
  NamespaceName?: string | undefined;

  /**
   * Limits the results to one Azure Region, for example `eastus`.
   *
   * @public
   */
  Region?: string | undefined;
}

/**
 * A query that lists Azure management groups.
 *
 * @public
 */
export interface AzureManagementGroupsQuery {
  /**
   * Lists the management groups under this management group. If you omit this value, the query starts at the tenant root group.
   *
   * @public
   */
  ParentManagementGroupId?: string | undefined;
}

/**
 * A query that lists the Azure Regions that have resources in scope.
 *
 * @public
 */
export interface AzureRegionsQuery {
  /**
   * Limits the query to a management group or to specific subscriptions.
   *
   * @public
   */
  Scope?: AzureQueryScope | undefined;
}

/**
 * A tag filter. A resource matches only if it has the tag. Filters for different tag keys must all match; for one tag key, any of the
 * values can match.
 *
 * @public
 */
export interface TagFilter {
  /**
   * The tag key. Up to 512 characters. The characters &lt; &gt; % &amp; \ ? / $ \{ \} ' " ` and control characters aren't allowed.
   *
   * @public
   */
  Key: string | undefined;

  /**
   * The tag values to match. A resource matches if it has any of these values for the tag key.
   *
   * @public
   */
  Values: string[] | undefined;
}

/**
 * A query that lists Azure resources.
 *
 * @public
 */
export interface AzureResourceIdsQuery {
  /**
   * Limits the query to a management group or to specific subscriptions.
   *
   * @public
   */
  Scope?: AzureQueryScope | undefined;

  /**
   * Limits the results to one Azure resource type, for example `Microsoft.Compute/virtualMachines`.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * Limits the results to one Azure Region, for example `eastus`.
   *
   * @public
   */
  Region?: string | undefined;

  /**
   * Limits the results to resources that have these tags. A resource must match the filters for all tag keys, and any of the values for
   * each key. The service matches tag keys and values case-insensitively, as Azure does.
   *
   * @public
   */
  TagFilters?: TagFilter[] | undefined;
}

/**
 * A query that lists the Azure resource types that have resources in scope.
 *
 * @public
 */
export interface AzureResourceTypesQuery {
  /**
   * Limits the query to a management group or to specific subscriptions.
   *
   * @public
   */
  Scope?: AzureQueryScope | undefined;
}

/**
 * A query that lists Azure subscriptions.
 *
 * @public
 */
export interface AzureSubscriptionsQuery {
  /**
   * Limits the results to subscriptions under this management group.
   *
   * @public
   */
  ManagementGroupId?: string | undefined;
}

/**
 * The type of Azure resource to list. Specify one type.
 *
 * @public
 */
export type AzureConnectorQuery =
  | AzureConnectorQuery.EventHubsMember
  | AzureConnectorQuery.ManagementGroupsMember
  | AzureConnectorQuery.RegionsMember
  | AzureConnectorQuery.ResourceIdsMember
  | AzureConnectorQuery.ResourceTypesMember
  | AzureConnectorQuery.SubscriptionsMember
  | AzureConnectorQuery.$UnknownMember;

/**
 * @public
 */
export namespace AzureConnectorQuery {
  /**
   * Lists Azure management groups.
   *
   * @public
   */
  export interface ManagementGroupsMember {
    ManagementGroups: AzureManagementGroupsQuery;
    Subscriptions?: never;
    ResourceTypes?: never;
    Regions?: never;
    ResourceIds?: never;
    EventHubs?: never;
    $unknown?: never;
  }

  /**
   * Lists Azure subscriptions.
   *
   * @public
   */
  export interface SubscriptionsMember {
    ManagementGroups?: never;
    Subscriptions: AzureSubscriptionsQuery;
    ResourceTypes?: never;
    Regions?: never;
    ResourceIds?: never;
    EventHubs?: never;
    $unknown?: never;
  }

  /**
   * Lists the Azure resource types that have resources in scope.
   *
   * @public
   */
  export interface ResourceTypesMember {
    ManagementGroups?: never;
    Subscriptions?: never;
    ResourceTypes: AzureResourceTypesQuery;
    Regions?: never;
    ResourceIds?: never;
    EventHubs?: never;
    $unknown?: never;
  }

  /**
   * Lists the Azure Regions that have resources in scope.
   *
   * @public
   */
  export interface RegionsMember {
    ManagementGroups?: never;
    Subscriptions?: never;
    ResourceTypes?: never;
    Regions: AzureRegionsQuery;
    ResourceIds?: never;
    EventHubs?: never;
    $unknown?: never;
  }

  /**
   * Lists Azure resources.
   *
   * @public
   */
  export interface ResourceIdsMember {
    ManagementGroups?: never;
    Subscriptions?: never;
    ResourceTypes?: never;
    Regions?: never;
    ResourceIds: AzureResourceIdsQuery;
    EventHubs?: never;
    $unknown?: never;
  }

  /**
   * Lists Azure Event Hubs.
   *
   * @public
   */
  export interface EventHubsMember {
    ManagementGroups?: never;
    Subscriptions?: never;
    ResourceTypes?: never;
    Regions?: never;
    ResourceIds?: never;
    EventHubs: AzureEventHubsQuery;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    ManagementGroups?: never;
    Subscriptions?: never;
    ResourceTypes?: never;
    Regions?: never;
    ResourceIds?: never;
    EventHubs?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    ManagementGroups: (value: AzureManagementGroupsQuery) => T;
    Subscriptions: (value: AzureSubscriptionsQuery) => T;
    ResourceTypes: (value: AzureResourceTypesQuery) => T;
    Regions: (value: AzureRegionsQuery) => T;
    ResourceIds: (value: AzureResourceIdsQuery) => T;
    EventHubs: (value: AzureEventHubsQuery) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Information about an Azure Event Hub.
 *
 * @public
 */
export interface AzureEventHubSummary {
  /**
   * The Azure Resource Manager ID of the Event Hub.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * The name of the Event Hub.
   *
   * @public
   */
  EventHubName: string | undefined;

  /**
   * The name of the Event Hubs namespace that contains the Event Hub.
   *
   * @public
   */
  NamespaceName: string | undefined;

  /**
   * The fully qualified host name of the Event Hubs namespace, for example `<namespace>.servicebus.windows.net`. The suffix differs in
   * sovereign clouds.
   *
   * @public
   */
  FullyQualifiedNamespace: string | undefined;

  /**
   * The Azure Region of the Event Hub, for example `eastus`.
   *
   * @public
   */
  Region?: string | undefined;

  /**
   * The Azure subscription that contains the Event Hub.
   *
   * @public
   */
  SubscriptionId?: string | undefined;
}

/**
 * Information about an Azure management group.
 *
 * @public
 */
export interface AzureManagementGroupSummary {
  /**
   * The ID of the management group.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The name of the management group.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The display name of the management group.
   *
   * @public
   */
  DisplayName?: string | undefined;
}

/**
 * Information about an Azure resource.
 *
 * @public
 */
export interface AzureResourceIdentifierSummary {
  /**
   * The Azure Resource Manager ID of the resource.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * The Azure resource type, for example `Microsoft.Compute/virtualMachines`.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The Azure Region of the resource, for example `eastus`.
   *
   * @public
   */
  Region?: string | undefined;

  /**
   * The Azure subscription that contains the resource.
   *
   * @public
   */
  SubscriptionId?: string | undefined;

  /**
   * The tags on the resource. Absent if the resource has no tags.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Information about an Azure subscription.
 *
 * @public
 */
export interface AzureSubscriptionSummary {
  /**
   * The ID of the subscription.
   *
   * @public
   */
  SubscriptionId: string | undefined;

  /**
   * The display name of the subscription.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The state of the subscription in Azure, for example `Enabled`.
   *
   * @public
   */
  State?: string | undefined;

  /**
   * The ID of the management group that contains the subscription.
   *
   * @public
   */
  ManagementGroupId?: string | undefined;
}

/**
 * The results of an Azure discovery query. The populated member matches the member of the query.
 *
 * @public
 */
export type AzureConnectorQueryResults =
  | AzureConnectorQueryResults.EventHubsMember
  | AzureConnectorQueryResults.ManagementGroupsMember
  | AzureConnectorQueryResults.RegionsMember
  | AzureConnectorQueryResults.ResourceIdsMember
  | AzureConnectorQueryResults.ResourceTypesMember
  | AzureConnectorQueryResults.SubscriptionsMember
  | AzureConnectorQueryResults.$UnknownMember;

/**
 * @public
 */
export namespace AzureConnectorQueryResults {
  /**
   * The Azure management groups.
   *
   * @public
   */
  export interface ManagementGroupsMember {
    ManagementGroups: AzureManagementGroupSummary[];
    Subscriptions?: never;
    ResourceTypes?: never;
    Regions?: never;
    ResourceIds?: never;
    EventHubs?: never;
    $unknown?: never;
  }

  /**
   * The Azure subscriptions.
   *
   * @public
   */
  export interface SubscriptionsMember {
    ManagementGroups?: never;
    Subscriptions: AzureSubscriptionSummary[];
    ResourceTypes?: never;
    Regions?: never;
    ResourceIds?: never;
    EventHubs?: never;
    $unknown?: never;
  }

  /**
   * The Azure resource types.
   *
   * @public
   */
  export interface ResourceTypesMember {
    ManagementGroups?: never;
    Subscriptions?: never;
    ResourceTypes: string[];
    Regions?: never;
    ResourceIds?: never;
    EventHubs?: never;
    $unknown?: never;
  }

  /**
   * The Azure Regions.
   *
   * @public
   */
  export interface RegionsMember {
    ManagementGroups?: never;
    Subscriptions?: never;
    ResourceTypes?: never;
    Regions: string[];
    ResourceIds?: never;
    EventHubs?: never;
    $unknown?: never;
  }

  /**
   * The Azure resources.
   *
   * @public
   */
  export interface ResourceIdsMember {
    ManagementGroups?: never;
    Subscriptions?: never;
    ResourceTypes?: never;
    Regions?: never;
    ResourceIds: AzureResourceIdentifierSummary[];
    EventHubs?: never;
    $unknown?: never;
  }

  /**
   * The Azure Event Hubs.
   *
   * @public
   */
  export interface EventHubsMember {
    ManagementGroups?: never;
    Subscriptions?: never;
    ResourceTypes?: never;
    Regions?: never;
    ResourceIds?: never;
    EventHubs: AzureEventHubSummary[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    ManagementGroups?: never;
    Subscriptions?: never;
    ResourceTypes?: never;
    Regions?: never;
    ResourceIds?: never;
    EventHubs?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    ManagementGroups: (value: AzureManagementGroupSummary[]) => T;
    Subscriptions: (value: AzureSubscriptionSummary[]) => T;
    ResourceTypes: (value: string[]) => T;
    Regions: (value: string[]) => T;
    ResourceIds: (value: AzureResourceIdentifierSummary[]) => T;
    EventHubs: (value: AzureEventHubSummary[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The Azure Storage Accounts in one Azure Region that store Flow Logs.
 *
 * @public
 */
export interface AzureFlowLogStorageAccountScope {
  /**
   * The Azure Region of the Storage Accounts, for example `eastus`.
   *
   * @public
   */
  Region: string | undefined;

  /**
   * The Azure Resource Manager IDs of the Storage Accounts.
   *
   * @public
   */
  StorageAccountIds: string[] | undefined;
}

/**
 * Configuration for existing Azure Storage Accounts that already receive your Flow Logs.
 *
 * @public
 */
export interface AzureCustomerManagedFlowLogs {
  /**
   * The Storage Accounts that store your Flow Logs, listed by Azure Region. Each Region can appear only once, and each Storage Account can
   * appear only once across all Regions.
   *
   * @public
   */
  StorageAccounts: AzureFlowLogStorageAccountScope[] | undefined;
}

/**
 * Configuration of the Azure Event Hubs that the setup creates to deliver resource logs.
 *
 * @public
 */
export interface AzureEventHubConfiguration {
  /**
   * The Event Hubs namespace tier.
   *
   * @public
   */
  Tier: AzureEventHubTier | undefined;

  /**
   * The number of partitions in each Event Hub. The Standard tier allows 1–32 partitions and the Premium tier allows 1–100. On the Standard
   * tier, you can't change this value after the setup creates the Event Hub.
   *
   * @public
   */
  PartitionCount: number | undefined;
}

/**
 * The location of your Flow Logs: your existing Storage Accounts, or Storage Accounts that the setup creates. Specify one.
 *
 * @public
 */
export type AzureFlowLogsInfrastructure =
  | AzureFlowLogsInfrastructure.AwsManagedMember
  | AzureFlowLogsInfrastructure.CustomerManagedMember
  | AzureFlowLogsInfrastructure.$UnknownMember;

/**
 * @public
 */
export namespace AzureFlowLogsInfrastructure {
  /**
   * Use your existing Storage Accounts that already store Flow Logs.
   *
   * @public
   */
  export interface CustomerManagedMember {
    CustomerManaged: AzureCustomerManagedFlowLogs;
    AwsManaged?: never;
    $unknown?: never;
  }

  /**
   * Create one Storage Account in each Azure Region that ingests Flow Logs, in the subscription specified by `SubscriptionId`.
   *
   * @public
   */
  export interface AwsManagedMember {
    CustomerManaged?: never;
    AwsManaged: AzureAwsManagedFlowLogs;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    CustomerManaged?: never;
    AwsManaged?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    CustomerManaged: (value: AzureCustomerManagedFlowLogs) => T;
    AwsManaged: (value: AzureAwsManagedFlowLogs) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The choices for the Azure infrastructure that the setup creates.
 *
 * @public
 */
export interface AzureInfrastructure {
  /**
   * The Azure subscription in which the setup creates the Event Hubs namespaces and, for `AwsManaged` Flow Logs, the Storage Accounts. You
   * must specify this value if an `AzureScopeItem` collects `ResourceLogs`, or if you specify `EventHubs` or `AwsManaged` Flow Logs.
   *
   * @public
   */
  SubscriptionId?: string | undefined;

  /**
   * The Event Hubs configuration. Specify exactly one entry, which applies to the Event Hubs in every Azure Region. This value applies only
   * if an `AzureScopeItem` collects `ResourceLogs`. If you omit it, the setup uses default settings.
   *
   * @public
   */
  EventHubs?: AzureEventHubConfiguration[] | undefined;

  /**
   * The location of your Flow Logs. You must specify this value if an `AzureScopeItem` collects `FlowLogs`, and you can specify it only in
   * that case.
   *
   * @public
   */
  FlowLogs?: AzureFlowLogsInfrastructure | undefined;
}

/**
 * Azure resources in one Azure Region.
 *
 * @public
 */
export interface AzureResourceIdScope {
  /**
   * The Azure Region of the resources, for example `eastus`. Required because an Azure resource ID doesn't include the Region.
   *
   * @public
   */
  Region: string | undefined;

  /**
   * The Azure Resource Manager IDs of the resources.
   *
   * @public
   */
  ResourceIds: string[] | undefined;
}

/**
 * The subscriptions to find resources in: all subscriptions that the connector can read, or a list of subscriptions. Specify one.
 *
 * @public
 */
export type AzureSubscriptionScope =
  | AzureSubscriptionScope.AllMember
  | AzureSubscriptionScope.IdsMember
  | AzureSubscriptionScope.$UnknownMember;

/**
 * @public
 */
export namespace AzureSubscriptionScope {
  /**
   * All subscriptions that Azure role-based access control (Azure RBAC) allows the connector to read. Subscriptions that the connector can
   * read later are included automatically.
   *
   * @public
   */
  export interface AllMember {
    All: AllSubscriptions;
    Ids?: never;
    $unknown?: never;
  }

  /**
   * A list of 1–1000 subscription IDs.
   *
   * @public
   */
  export interface IdsMember {
    All?: never;
    Ids: string[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    All?: never;
    Ids?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    All: (value: AllSubscriptions) => T;
    Ids: (value: string[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The Azure resources to collect telemetry from. These are the resources found by `Subscriptions`, `Regions`, and `ResourceTypes`,
 * optionally narrowed by `TagFilters`, plus any resources listed in `Resources`. You can specify:
 *
 * - `Subscriptions`, `Regions`, and `ResourceTypes` together
 * - `Resources`
 * - Both
 *
 * @public
 */
export interface AzureScope {
  /**
   * The subscriptions to find resources in: all subscriptions that the connector can read, or a list of subscriptions. Required when you
   * use `Regions` and `ResourceTypes`.
   *
   * @public
   */
  Subscriptions?: AzureSubscriptionScope | undefined;

  /**
   * The Azure Regions to find resources in. Required when you use `Subscriptions` and `ResourceTypes`.
   *
   * @public
   */
  Regions?: string[] | undefined;

  /**
   * The Azure resource types to find. Required when you use `Subscriptions` and `Regions`.
   *
   * @public
   */
  ResourceTypes?: string[] | undefined;

  /**
   * Limits the resources found by `Subscriptions`, `Regions`, and `ResourceTypes` to those that have these tags. You can specify up to 50
   * filters.
   *
   * @public
   */
  TagFilters?: TagFilter[] | undefined;

  /**
   * Specific Azure resources, listed by Azure Region.
   *
   * @public
   */
  Resources?: AzureResourceIdScope[] | undefined;
}

/**
 * The telemetry types to collect from a set of Azure resources.
 *
 * @public
 */
export interface AzureScopeItem {
  /**
   * The telemetry types to collect.
   *
   * @public
   */
  TelemetryTypes: AzureTelemetryType[] | undefined;

  /**
   * The Azure resources to collect telemetry from.
   *
   * @public
   */
  Scope: AzureScope | undefined;
}

/**
 * The Microsoft Azure source configuration for a third-party telemetry enrichment.
 *
 * @public
 */
export interface AzureTelemetrySourceConfigurationInput {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Config connector for the Microsoft Azure tenant to collect resource metadata
   * from.
   *
   * @public
   */
  AwsConfigConnectorArn: string | undefined;
}

/**
 * The Microsoft Azure source configuration of a third-party telemetry enrichment.
 *
 * @public
 */
export interface AzureTelemetrySourceConfigurationOutput {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Config connector that the enrichment uses.
   *
   * @public
   */
  AwsConfigConnectorArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the service-linked configuration recorder that CloudWatch created in your account for the enrichment.
   *
   * @public
   */
  ServiceLinkedRecorderArn?: string | undefined;
}

/**
 * Configuration for backing up centralized log data to a secondary region.
 *
 * @public
 */
export interface LogsBackupConfiguration {
  /**
   * Logs specific backup destination region within the primary destination account to which log data should be centralized.
   *
   * @public
   */
  Region: string | undefined;

  /**
   * KMS Key ARN belonging to the primary destination account and backup region, to encrypt newly created central log groups in the backup
   * destination.
   *
   * @public
   */
  KmsKeyArn?: string | undefined;
}

/**
 * Configuration that specifies a naming pattern for destination log groups created during centralization. The pattern supports static
 * text and dynamic variables that are replaced with source attributes when log groups are created.
 *
 * @public
 */
export interface LogGroupNameConfiguration {
  /**
   * The pattern used to generate destination log group names during centralization. The pattern can contain static text and dynamic
   * variables that are replaced with source attributes. If a variable cannot be resolved, it inherits the value from its parent variable in
   * the hierarchy. The pattern must be between 1 and 512 characters.
   *
   * Supported variables:
   *
   * - **$\{source.logGroup\}** — The original log group name from the source account.
   * - **$\{source.accountId\}** — The Amazon Web Services account ID where the log originated.
   * - **$\{source.region\}** — The Amazon Web Services Region where the log originated.
   * - **$\{source.org.id\}** — The Amazon Web Services Organization ID of the source account.
   * - **$\{source.org.ouId\}** — The organizational unit ID of the source account.
   * - **$\{source.org.rootId\}** — The organization Root ID.
   * - **$\{source.org.path\}** — The organizational path from account to root.
   *
   * @public
   */
  LogGroupNamePattern: string | undefined;
}

/**
 * Configuration for encrypting centralized destination log groups. By default, this configuration applies only to destination log groups
 * whose corresponding source log groups are encrypted using customer managed KMS keys. To encrypt all destination log groups created by
 * the rule, set `EncryptionScope` to `NEW_DESTINATION_LOG_GROUPS`.
 *
 * @public
 */
export interface LogsEncryptionConfiguration {
  /**
   * Configuration that determines the encryption strategy of the destination log groups. CUSTOMER_MANAGED uses the configured KmsKeyArn to
   * encrypt newly created destination log groups.
   *
   * @public
   */
  EncryptionStrategy: EncryptionStrategy | undefined;

  /**
   * KMS Key ARN belonging to the primary destination account and region, to encrypt newly created central log groups in the primary
   * destination.
   *
   * @public
   */
  KmsKeyArn?: string | undefined;

  /**
   * Conflict resolution strategy for centralization if the encryption strategy is set to CUSTOMER_MANAGED and the destination log group is
   * encrypted with an AWS_OWNED KMS Key. ALLOW lets centralization go through while SKIP prevents centralization into the destination log
   * group.
   *
   * @public
   */
  EncryptionConflictResolutionStrategy?: EncryptionConflictResolutionStrategy | undefined;

  /**
   * Determines which newly created destination log groups are encrypted with the configured `KmsKeyArn` when `EncryptionStrategy` is
   * `CUSTOMER_MANAGED`.
   *
   * If you set this to `ENCRYPTED_SOURCE_ONLY` (the default), only destination log groups whose source log group is encrypted with a
   * customer managed KMS key use the configured `KmsKeyArn`. Destination log groups derived from Amazon Web Services owned encrypted source
   * log groups remain Amazon Web Services owned encrypted.
   *
   * If you set this to `NEW_DESTINATION_LOG_GROUPS`, every new destination log group created by this rule uses the configured `KmsKeyArn`,
   * regardless of the source log group's encryption posture.
   *
   * This field is not valid when `EncryptionStrategy` is `AWS_OWNED`.
   *
   * @public
   */
  EncryptionScope?: EncryptionScope | undefined;
}

/**
 * Specifies configuration for propagating resource tags from source log groups to centralized destination log groups. The service uses a
 * customer-managed IAM role in the destination account to add, update, and remove tags on destination log groups.
 *
 * @public
 */
export interface TagPropagationConfiguration {
  /**
   * The ARN of a customer-managed IAM role in the destination account. The service assumes this role to propagate tags to destination log
   * groups. You must have `iam:PassRole` permission on this role.
   *
   * @public
   */
  DestinationRoleArn: string | undefined;

  /**
   * The strategy for resolving conflicts when a tag key exists on both the source and destination log groups. If not specified, defaults to
   * `UPDATE_SYNC`.
   *
   * - `ADD_ONLY` – Only adds new tags from the source without modifying existing destination tags.
   * - `UPDATE_SYNC` – Adds new tags and updates existing tags from the source. Does not remove destination tags that are absent from the
   *   source.
   * - `IN_SYNC` – Keeps destination tags fully synchronized with source tags, including removing destination tags that do not exist on the
   *   source.
   *
   * @public
   */
  TagConflictResolutionStrategy?: TagConflictResolutionStrategy | undefined;
}

/**
 * Configuration for centralization destination log groups, including encryption and backup settings.
 *
 * @public
 */
export interface DestinationLogsConfiguration {
  /**
   * The encryption configuration for centralization destination log groups.
   *
   * @public
   */
  LogsEncryptionConfiguration?: LogsEncryptionConfiguration | undefined;

  /**
   * Configuration defining the backup region and an optional KMS key for the backup destination.
   *
   * @public
   */
  BackupConfiguration?: LogsBackupConfiguration | undefined;

  /**
   * Configuration that specifies a naming pattern for destination log groups created during centralization. The pattern supports static
   * text and dynamic variables that are replaced with source attributes when log groups are created.
   *
   * @public
   */
  LogGroupNameConfiguration?: LogGroupNameConfiguration | undefined;

  /**
   * Specifies the tag propagation configuration for this centralization rule. When present, `LogGroupNameConfiguration` must use a
   * `LogGroupNamePattern` that contains `$\{source.logGroup\}`, `$\{source.accountId\}`, and `$\{source.region\}`.
   *
   * @public
   */
  TagPropagationConfiguration?: TagPropagationConfiguration | undefined;

  /**
   * Specifies whether this centralization rule enables deletion protection on the destination log groups that it creates. If you don't
   * specify this setting, the rule doesn't enable deletion protection on the log groups that it creates. If you specify a backup Region in
   * `BackupConfiguration`, the setting also applies to the log groups that the rule creates in the backup Region.
   *
   * When you set this to `ENABLED`, the rule enables deletion protection only on log groups that it creates after you enable the setting.
   * It does not add deletion protection to log groups the rule created before you enabled the setting.
   *
   * If you remove this setting from the rule or delete the rule, deletion protection stays enabled on log groups that already have it. To
   * delete one of these log groups, first disable deletion protection on the log group in the destination account.
   *
   * @public
   */
  LogGroupDeletionProtection?: DeletionProtection | undefined;
}

/**
 * Configuration for backing up centralized metrics data to a secondary region.
 *
 * @public
 */
export interface MetricsBackupConfiguration {
  /**
   * Metrics specific backup destination region within the primary destination account to which metrics data should be centralized.
   *
   * @public
   */
  Region: string | undefined;
}

/**
 * Configuration for centralization destination metrics, including backup settings.
 *
 * @public
 */
export interface DestinationMetricsConfiguration {
  /**
   * Configuration defining the backup region for the metrics backup destination.
   *
   * @public
   */
  BackupConfiguration?: MetricsBackupConfiguration | undefined;
}

/**
 * Configuration for backing up centralized profiles data to a secondary Region.
 *
 * @public
 */
export interface ProfilesBackupConfiguration {
  /**
   * The backup Region for profiles, within the primary destination account, to which the service centralizes profiles data.
   *
   * @public
   */
  Region: string | undefined;
}

/**
 * Configuration for centralization destination profiles, including backup settings.
 *
 * @public
 */
export interface DestinationProfilesConfiguration {
  /**
   * Configuration that defines the backup Region for the profiles backup destination.
   *
   * @public
   */
  BackupConfiguration?: ProfilesBackupConfiguration | undefined;
}

/**
 * Configuration specifying the primary destination for centralized telemetry data.
 *
 * @public
 */
export interface CentralizationRuleDestination {
  /**
   * The primary destination region to which telemetry data should be centralized.
   *
   * @public
   */
  Region: string | undefined;

  /**
   * The destination account (within the organization) to which the telemetry data should be centralized.
   *
   * @public
   */
  Account?: string | undefined;

  /**
   * Log specific configuration for centralization destination log groups.
   *
   * @public
   */
  DestinationLogsConfiguration?: DestinationLogsConfiguration | undefined;

  /**
   * Metric specific configuration for centralization destination metrics.
   *
   * @public
   */
  DestinationMetricsConfiguration?: DestinationMetricsConfiguration | undefined;

  /**
   * Profile-specific configuration for centralization destination profiles.
   *
   * @public
   */
  DestinationProfilesConfiguration?: DestinationProfilesConfiguration | undefined;
}

/**
 * Configuration that enables centralization of the context graph for the selected sources. Including this configuration in a rule's
 * source opts the rule into centralizing the context graph for the selected sources.
 *
 * @public
 */
export interface SourceContextGraphConfiguration {}

/**
 * Configuration for selecting and handling source log groups for centralization.
 *
 * @public
 */
export interface SourceLogsConfiguration {
  /**
   * The selection criteria that specifies which source log groups to centralize. The selection criteria uses the same format as OAM link
   * filters.
   *
   * @public
   */
  LogGroupSelectionCriteria?: string | undefined;

  /**
   * The selection criteria that specifies which data sources to centralize. The selection criteria uses the same filter expression format
   * as `LogGroupSelectionCriteria`, but operates on `DataSourceName` and `DataSourceType` operands. When both `LogGroupSelectionCriteria`
   * and `DataSourceSelectionCriteria` are specified, a log event must match both criteria to be centralized.
   *
   * @public
   */
  DataSourceSelectionCriteria?: string | undefined;

  /**
   * A strategy determining whether to centralize source log groups that are encrypted with customer managed KMS keys (CMK). ALLOW will
   * consider CMK encrypted source log groups for centralization while SKIP will skip CMK encrypted source log groups from centralization.
   *
   * @public
   */
  EncryptedLogGroupStrategy: EncryptedLogGroupStrategy | undefined;

  /**
   * Specifies whether this centralization rule centralizes log events with data protection applied. If you don't specify this setting, or
   * you set it to `DISABLED`, the rule centralizes the original log events, including any sensitive data that a data protection policy on
   * the source log group masks.
   *
   * When you set this to `ENABLED`, the rule centralizes the same masked data that anyone in the source account without the `logs:Unmask`
   * permission sees. The rule doesn't copy the original values to the destination, so you can't unmask them in the destination account. The
   * rule centralizes log events from source log groups that don't have a data protection policy without changes.
   *
   * The setting applies only to log events that the rule centralizes after you enable it. It doesn't change log events that the rule
   * already centralized.
   *
   * @public
   */
  CentralizeWithDataProtection?: CentralizeWithDataProtection | undefined;
}

/**
 * Configuration for selecting source metrics for centralization.
 *
 * @public
 */
export interface SourceMetricsConfiguration {
  /**
   * The filter expression that selects which source metrics to centralize. Currently, only `*` (all metrics) is supported. Other values
   * return a validation error.
   *
   * @public
   */
  MetricsSelectionCriteria?: string | undefined;
}

/**
 * Configuration for selecting source profiles for centralization.
 *
 * @public
 */
export interface SourceProfilesConfiguration {
  /**
   * The filter expression that selects which source profiles to centralize.
   *
   * @public
   */
  ProfilesSelectionCriteria?: string | undefined;
}

/**
 * Configuration specifying the source of telemetry data to be centralized.
 *
 * @public
 */
export interface CentralizationRuleSource {
  /**
   * The list of source regions from which telemetry data should be centralized.
   *
   * @public
   */
  Regions: string[] | undefined;

  /**
   * The organizational scope from which telemetry data should be centralized, specified using organization id, accounts or organizational
   * unit ids.
   *
   * @public
   */
  Scope?: string | undefined;

  /**
   * Log specific configuration for centralization source log groups.
   *
   * @public
   */
  SourceLogsConfiguration?: SourceLogsConfiguration | undefined;

  /**
   * Metric specific configuration for centralization source metrics.
   *
   * @public
   */
  SourceMetricsConfiguration?: SourceMetricsConfiguration | undefined;

  /**
   * Profile-specific configuration for centralization source profiles.
   *
   * @public
   */
  SourceProfilesConfiguration?: SourceProfilesConfiguration | undefined;

  /**
   * Configuration that enables centralization of the context graph for the selected sources. Including this configuration in a rule's
   * source opts the rule into centralizing the context graph for the selected sources.
   *
   * @public
   */
  SourceContextGraphConfiguration?: SourceContextGraphConfiguration | undefined;
}

/**
 * Defines how telemetry data should be centralized across an Amazon Web Services Organization, including source and destination
 * configurations.
 *
 * @public
 */
export interface CentralizationRule {
  /**
   * Configuration determining the source of the telemetry data to be centralized.
   *
   * @public
   */
  Source: CentralizationRuleSource | undefined;

  /**
   * Configuration determining where the telemetry data should be centralized, backed up, as well as encryption configuration for the
   * primary and backup destinations.
   *
   * @public
   */
  Destination: CentralizationRuleDestination | undefined;
}

/**
 * A summary of a centralization rule's key properties and status.
 *
 * @public
 */
export interface CentralizationRuleSummary {
  /**
   * The name of the organization centralization rule.
   *
   * @public
   */
  RuleName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the organization centralization rule.
   *
   * @public
   */
  RuleArn?: string | undefined;

  /**
   * The Amazon Web Services Account that created the organization centralization rule.
   *
   * @public
   */
  CreatorAccountId?: string | undefined;

  /**
   * The timestamp when the organization centralization rule was created.
   *
   * @public
   */
  CreatedTimeStamp?: number | undefined;

  /**
   * The Amazon Web Services region where the organization centralization rule was created.
   *
   * @public
   */
  CreatedRegion?: string | undefined;

  /**
   * The timestamp when the organization centralization rule was last updated.
   *
   * @public
   */
  LastUpdateTimeStamp?: number | undefined;

  /**
   * The health status of the organization centralization rule.
   *
   * @public
   */
  RuleHealth?: RuleHealth | undefined;

  /**
   * The reason why an organization centralization rule is marked UNHEALTHY.
   *
   * @public
   */
  FailureReason?: CentralizationFailureReason | undefined;

  /**
   * The health status of tag propagation for this rule. This status is independent of the overall `RuleHealth` for log delivery. Returns
   * `Healthy` when the most recent tag-propagation attempt succeeded, or `Unhealthy` when the most recent attempt failed.
   *
   * @public
   */
  TagPropagationStatus?: TagPropagationStatus | undefined;

  /**
   * The reason tag propagation is unhealthy for this rule. Only present when `TagPropagationStatus` is `Unhealthy`.
   *
   * @public
   */
  TagPropagationFailureReason?: TagPropagationFailureReason | undefined;

  /**
   * The status of context graph centralization for this rule. Returns `Provisioning` while the context graph is being set up, `Healthy`
   * once it is active, or `Unhealthy` if provisioning failed. This status is independent of the overall `RuleHealth` for log delivery.
   *
   * @public
   */
  ContextGraphStatus?: ContextGraphStatus | undefined;

  /**
   * The primary destination account of the organization centralization rule.
   *
   * @public
   */
  DestinationAccountId?: string | undefined;

  /**
   * The primary destination region of the organization centralization rule.
   *
   * @public
   */
  DestinationRegion?: string | undefined;
}

/**
 * Parameters specific to Amazon Web Services CloudTrail telemetry configuration.
 *
 * @public
 */
export interface CloudtrailParameters {
  /**
   * The advanced event selectors to use for filtering Amazon Web Services CloudTrail events.
   *
   * @public
   */
  AdvancedEventSelectors: AdvancedEventSelector[] | undefined;
}

/**
 * Condition that matches based on WAF rule labels, with label names limited to 1024 characters.
 *
 * @public
 */
export interface LabelNameCondition {
  /**
   * The label name to match, supporting alphanumeric characters, underscores, hyphens, colons, and periods.
   *
   * @public
   */
  LabelName?: string | undefined;
}

/**
 * A single condition that can match based on WAF rule action or label name.
 *
 * @public
 */
export interface Condition {
  /**
   * Matches log records based on the WAF rule action taken (ALLOW, BLOCK, COUNT, etc.).
   *
   * @public
   */
  ActionCondition?: ActionCondition | undefined;

  /**
   * Matches log records based on WAF rule labels applied to the request.
   *
   * @public
   */
  LabelNameCondition?: LabelNameCondition | undefined;
}

/**
 * Information about a data source associated with the telemetry pipeline. For CloudWatch Logs sources, this includes both a name and type
 * extracted from the log event metadata. For third-party sources (such as S3), this includes only a name, with the type field left empty.
 *
 * @public
 */
export interface DataSource {
  /**
   * The name of the data source. For CloudWatch Logs sources, this corresponds to the `data_source_name` from the log event metadata. For
   * third-party sources, this is either the configured `data_source_name` or defaults to the plugin name if not specified.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The type of the data source. For CloudWatch Logs sources, this corresponds to the `data_source_type` from the log event metadata. For
   * third-party sources, this field is empty.
   *
   * @public
   */
  Type?: string | undefined;
}

/**
 * A list of source plugin types used in the pipeline configuration (such as `cloudwatch_logs` or `s3`). Currently supports a single
 * source per pipeline, but is structured as a list to accommodate multiple pipelines in the configuration.
 *
 * @public
 */
export interface Source {
  /**
   * The plugin name of the source, such as `cloudwatch_logs` or `s3`.
   *
   * @public
   */
  Type?: string | undefined;
}

/**
 * Provides a summary of pipeline configuration components including sources, processors, and destinations.
 *
 * @public
 */
export interface ConfigurationSummary {
  /**
   * The list of data sources configured in the pipeline.
   *
   * @public
   */
  Sources?: Source[] | undefined;

  /**
   * The list of data sources that provide telemetry data to the pipeline.
   *
   * @public
   */
  DataSources?: DataSource[] | undefined;

  /**
   * The list of processors configured in the pipeline for data transformation.
   *
   * @public
   */
  Processors?: string[] | undefined;

  /**
   * The total number of processors configured in the pipeline.
   *
   * @public
   */
  ProcessorCount?: number | undefined;

  /**
   * The list of destinations where processed data is sent.
   *
   * @public
   */
  Sinks?: string[] | undefined;
}

/**
 * The configuration for connecting to a third-party cloud provider. Specify one provider.
 *
 * @public
 */
export type ConnectorConfiguration =
  | ConnectorConfiguration.AzureMember
  | ConnectorConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace ConnectorConfiguration {
  /**
   * The configuration of a connector to Microsoft Azure.
   *
   * @public
   */
  export interface AzureMember {
    Azure: AzureConnectorConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Azure?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Azure: (value: AzureConnectorConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A connector to a third-party cloud provider.
 *
 * @public
 */
export interface Connector {
  /**
   * The Amazon Resource Name (ARN) of the connector.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The cloud provider that the connector connects to.
   *
   * @public
   */
  Provider: ConnectorProvider | undefined;

  /**
   * The configuration for connecting to the third-party cloud provider.
   *
   * @public
   */
  ConnectorConfiguration: ConnectorConfiguration | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Identity and Access Management (IAM) role that CloudWatch assumes to obtain
   * credentials for the third-party cloud provider.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The name of the connector.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The time when the connector was created, in milliseconds since the Unix epoch.
   *
   * @public
   */
  CreatedTimeStamp?: number | undefined;
}

/**
 * What to list in a cloud provider. Specify one provider.
 *
 * @public
 */
export type ConnectorQuery =
  | ConnectorQuery.AzureMember
  | ConnectorQuery.$UnknownMember;

/**
 * @public
 */
export namespace ConnectorQuery {
  /**
   * The type of Azure resource to list.
   *
   * @public
   */
  export interface AzureMember {
    Azure: AzureConnectorQuery;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Azure?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Azure: (value: AzureConnectorQuery) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The results of a query. The populated member matches the member of the query.
 *
 * @public
 */
export type ConnectorQueryResults =
  | ConnectorQueryResults.AzureMember
  | ConnectorQueryResults.$UnknownMember;

/**
 * @public
 */
export namespace ConnectorQueryResults {
  /**
   * The results of an Azure discovery query.
   *
   * @public
   */
  export interface AzureMember {
    Azure: AzureConnectorQueryResults;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Azure?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Azure: (value: AzureConnectorQueryResults) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Summary information about a connector.
 *
 * @public
 */
export interface ConnectorSummary {
  /**
   * The Amazon Resource Name (ARN) of the connector.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The cloud provider that the connector connects to.
   *
   * @public
   */
  Provider: ConnectorProvider | undefined;

  /**
   * The name of the connector.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The time when the connector was created, in milliseconds since the Unix epoch.
   *
   * @public
   */
  CreatedTimeStamp?: number | undefined;
}

/**
 * @public
 */
export interface CreateCentralizationRuleForOrganizationInput {
  /**
   * A unique name for the organization-wide centralization rule being created.
   *
   * @public
   */
  RuleName: string | undefined;

  /**
   * The configuration details for the organization-wide centralization rule, including the source configuration and the destination
   * configuration to centralize telemetry data across the organization.
   *
   * @public
   */
  Rule: CentralizationRule | undefined;

  /**
   * The key-value pairs to associate with the organization telemetry rule resource for categorization and management purposes.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateCentralizationRuleForOrganizationOutput {
  /**
   * The Amazon Resource Name (ARN) of the created organization centralization rule.
   *
   * @public
   */
  RuleArn?: string | undefined;
}

/**
 * Represents a detailed validation error with message, reason, and field mapping for comprehensive error reporting.
 *
 * @public
 */
export interface ValidationError {
  /**
   * The error message describing the validation issue.
   *
   * @public
   */
  Message?: string | undefined;

  /**
   * The reason code or category for the validation error.
   *
   * @public
   */
  Reason?: string | undefined;

  /**
   * A mapping of field names to specific validation issues within the configuration.
   *
   * @public
   */
  FieldMap?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateConnectorInput {
  /**
   * The configuration for connecting to the third-party cloud provider.
   *
   * @public
   */
  ConnectorConfiguration: ConnectorConfiguration | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Identity and Access Management (IAM) role that CloudWatch assumes to get
   * credentials for the third-party cloud provider. The role must trust the Amazon CloudWatch Observability Admin service principal,
   * `observabilityadmin.amazonaws.com`. The role must also allow `sts:GetWebIdentityToken` for the provider's token exchange audience.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The name of the connector. The name must be unique in the account and Region (case-sensitive). If another connector already uses the
   * name, the request fails with a `ConflictException`.
   *
   * The name can contain letters, digits, hyphens (-), underscores (_) and periods (.), and must start with a letter.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The tags that you want to apply to the connector.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the operation completes no more than one time. If you use an Amazon Web
   * Services SDK, the SDK generates this value and reuses it on retries. If this token matches a previous request with the same parameters,
   * the service returns the connector from the first request without an error. If you use the same token with different parameters,
   * including different tags, the service returns a `ValidationException`. This operation is idempotent when you use the same token and
   * parameters.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateConnectorOutput {
  /**
   * The connector that this request created.
   *
   * @public
   */
  Connector: Connector | undefined;
}

/**
 * @public
 */
export interface CreateDatasetIntegrationInput {
  /**
   * The Amazon Resource Name (ARN) of the IAM role that grants Amazon CloudWatch permission to access the resources needed for the dataset
   * integration.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The key-value pairs to associate with the dataset integration resource for categorization and management purposes.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateDatasetIntegrationOutput {
  /**
   * The Amazon Resource Name (ARN) of the created dataset integration.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role associated with the dataset integration.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The timestamp when the dataset integration was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The timestamp when the dataset integration was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * Defines the encryption configuration for S3 Table integrations, including the encryption algorithm and KMS key settings.
 *
 * @public
 */
export interface Encryption {
  /**
   * The server-side encryption algorithm used for encrypting data in the S3 Table integration.
   *
   * @public
   */
  SseAlgorithm: SSEAlgorithm | undefined;

  /**
   * The Amazon Resource Name (ARN) of the KMS key used for encryption when using customer-managed keys.
   *
   * @public
   */
  KmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateS3TableIntegrationInput {
  /**
   * The encryption configuration for the S3 Table integration, including the encryption algorithm and KMS key settings.
   *
   * @public
   */
  Encryption: Encryption | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that grants permissions for the S3 Table integration to access necessary resources.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The key-value pairs to associate with the S3 Table integration resource for categorization and management purposes.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateS3TableIntegrationOutput {
  /**
   * The Amazon Resource Name (ARN) of the created S3 Table integration.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Defines the configuration for a pipeline, including how data flows from sources through processors to destinations. The configuration
 * is specified in YAML format and must include a valid pipeline definition with required source and sink components. This pipeline
 * enables end-to-end telemetry data collection, transformation, and delivery while supporting optional processing steps and extensions
 * for enhanced functionality.
 *
 * The primary pipeline configuration section are:
 *
 * - **Source:** Defines where log data originates from (S3 buckets, CloudWatch Logs, third-party APIs). Each pipeline must have exactly
 *   one source.
 * - **Processors (optional):** Transform, parse, and enrich log data as it flows through the pipeline. Processors are applied
 *   sequentially in the order they are defined.
 * - **Sink:** Defines the destination where processed log data is sent. Each pipeline must have exactly one sink.
 * - **Extensions (optional):** Provide additional functionality such as Amazon Web Services Secrets Manager integration for credential
 *   management.
 *
 * For more details on each configuration section see [CloudWatch pipelines User
 * Guide](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-pipelines.html). Additional comprehensive
 * configuration examples can be found in the [CreateTelemetryPipeline API
 * docs](https://docs.aws.amazon.com/cloudwatch/latest/observabilityadmin/API_CreateTelemetryPipeline.html#API_CreateTelemetryPipeline_Examples).
 *
 * @public
 */
export interface TelemetryPipelineConfiguration {
  /**
   * The pipeline configuration body that defines the data processing rules and transformations.
   *
   * @public
   */
  Body: string | undefined;
}

/**
 * @public
 */
export interface CreateTelemetryPipelineInput {
  /**
   * The name of the telemetry pipeline to create. The name must be unique within your account.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The configuration that defines how the telemetry pipeline processes data, including sources, processors, and destinations. For more
   * information about pipeline components, see the [Amazon CloudWatch User
   * Guide](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/pipeline-components-reference.html)
   *
   * @public
   */
  Configuration: TelemetryPipelineConfiguration | undefined;

  /**
   * The key-value pairs to associate with the telemetry pipeline resource for categorization and management purposes.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateTelemetryPipelineOutput {
  /**
   * The Amazon Resource Name (ARN) of the created telemetry pipeline.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Configuration parameters for ELB load balancer logging, including output format and field delimiter settings.
 *
 * @public
 */
export interface ELBLoadBalancerLoggingParameters {
  /**
   * The format for ELB access log entries (plain text or JSON format).
   *
   * @public
   */
  OutputFormat?: OutputFormat | undefined;

  /**
   * The delimiter character used to separate fields in ELB access log entries when using plain text format.
   *
   * @public
   */
  FieldDelimiter?: string | undefined;
}

/**
 * The configuration parameters for log delivery, including `logType` settings. Applies to resource types that support configurable log
 * delivery, such as Amazon Bedrock Knowledge Bases, Amazon Bedrock AgentCore payment managers, Amazon Web Services Network Firewall
 * firewalls, Amazon Web Services Config configuration recorders, and Elastic Load Balancing Application Load Balancers.
 *
 * @public
 */
export interface LogDeliveryParameters {
  /**
   * The types of logs to collect from the resource.
   *
   * @public
   */
  LogTypes?: LogType[] | undefined;
}

/**
 * Configuration parameters for Amazon MSK cluster monitoring, including enhanced monitoring level settings.
 *
 * @public
 */
export interface MskMonitoringParameters {
  /**
   * The level of enhanced monitoring for the MSK cluster.
   *
   * @public
   */
  EnhancedMonitoring?: MskEnhancedMonitoringLevel | undefined;
}

/**
 * Specifies the tag keys to include in the flow log records for one resource type. The `ResourceType` field identifies the resource type,
 * and the `TagKeys` field lists the tag keys whose values are included.
 *
 * @public
 */
export interface VPCFlowLogTagFieldSpecification {
  /**
   * Specify the resource type whose tags are included in the flow log records. Each resource type can appear only once. Valid values are
   * the following:
   *
   * - `network-interface` - Used for `$\{interface-tag\}` and `$\{interface-tag-2\}`.
   * - `instance` - Used for `$\{instance-tag\}` and `$\{instance-tag-2\}`.
   * - `auto-scaling-group` - Used for `$\{asg-tag\}` and `$\{asg-tag-2\}`.
   *
   * @public
   */
  ResourceType: VPCFlowLogTagFieldResourceType | undefined;

  /**
   * Specify one or two tag keys whose values are included in the flow log records. The first key populates the first tag field of the
   * resource type, for example `$\{instance-tag\}`. The second key populates the second tag field, for example `$\{instance-tag-2\}`.
   *
   * The number of keys must equal the number of tag fields for the resource type in `LogFormat`. You can use the second tag field only
   * together with the first. Each key must be unique within the entry.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * Configuration parameters specific to VPC Flow Logs.
 *
 * @public
 */
export interface VPCFlowLogParameters {
  /**
   * The format in which VPC Flow Log entries should be logged.
   *
   * @public
   */
  LogFormat?: string | undefined;

  /**
   * The type of traffic to log (ACCEPT, REJECT, or ALL).
   *
   * @public
   */
  TrafficType?: string | undefined;

  /**
   * The maximum interval in seconds between the capture of flow log records.
   *
   * @public
   */
  MaxAggregationInterval?: number | undefined;

  /**
   * The tag keys whose values are used to populate the Amazon EC2 tag fields in the flow log records. This parameter is required when
   * `LogFormat` includes any of the following fields: `$\{interface-tag\}`, `$\{interface-tag-2\}`, `$\{instance-tag\}`,
   * `$\{instance-tag-2\}`, `$\{asg-tag\}`, or `$\{asg-tag-2\}`.
   *
   * Specify one entry for each resource type whose tag fields are used in `LogFormat`. Don't specify entries for resource types whose tag
   * fields aren't used.
   *
   * @public
   */
  TagFieldSpecifications?: VPCFlowLogTagFieldSpecification[] | undefined;
}

/**
 * A single filter condition that specifies behavior, requirement, and matching conditions for WAF log records.
 *
 * @public
 */
export interface Filter {
  /**
   * The action to take for log records matching this filter (KEEP or DROP).
   *
   * @public
   */
  Behavior?: FilterBehavior | undefined;

  /**
   * Whether the log record must meet all conditions (MEETS_ALL) or any condition (MEETS_ANY) to match this filter.
   *
   * @public
   */
  Requirement?: FilterRequirement | undefined;

  /**
   * The list of conditions that determine if a log record matches this filter.
   *
   * @public
   */
  Conditions?: Condition[] | undefined;
}

/**
 * Configuration that determines which WAF log records to keep or drop based on specified conditions.
 *
 * @public
 */
export interface LoggingFilter {
  /**
   * A list of filter conditions that determine log record handling behavior.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * The default action (KEEP or DROP) for log records that don't match any filter conditions.
   *
   * @public
   */
  DefaultBehavior?: FilterBehavior | undefined;
}

/**
 * Structure containing a name field limited to 64 characters for header or query parameter identification.
 *
 * @public
 */
export interface SingleHeader {
  /**
   * The name value, limited to 64 characters.
   *
   * @public
   */
  Name?: string | undefined;
}

/**
 * Specifies a field in the request to redact from WAF logs, such as headers, query parameters, or body content.
 *
 * @public
 */
export interface FieldToMatch {
  /**
   * Redacts a specific header field by name from WAF logs.
   *
   * @public
   */
  SingleHeader?: SingleHeader | undefined;

  /**
   * Redacts the URI path from WAF logs.
   *
   * @public
   */
  UriPath?: string | undefined;

  /**
   * Redacts the entire query string from WAF logs.
   *
   * @public
   */
  QueryString?: string | undefined;

  /**
   * Redacts the HTTP method from WAF logs.
   *
   * @public
   */
  Method?: string | undefined;
}

/**
 * Configuration parameters for WAF logging, including redacted fields and logging filters.
 *
 * @public
 */
export interface WAFLoggingParameters {
  /**
   * The fields to redact from WAF logs to protect sensitive information.
   *
   * @public
   */
  RedactedFields?: FieldToMatch[] | undefined;

  /**
   * A filter configuration that determines which WAF log records to include or exclude.
   *
   * @public
   */
  LoggingFilter?: LoggingFilter | undefined;

  /**
   * The type of WAF logs to collect (currently supports WAF_LOGS).
   *
   * @public
   */
  LogType?: WAFLogType | undefined;
}

/**
 * Configuration specifying where and how telemetry data should be delivered for Amazon Web Services resources.
 *
 * @public
 */
export interface TelemetryDestinationConfiguration {
  /**
   * The type of destination for the telemetry data (e.g., "Amazon CloudWatch Logs", "S3").
   *
   * @public
   */
  DestinationType?: DestinationType | undefined;

  /**
   * The pattern used to generate the destination path or name, supporting macros like &lt;resourceId&gt; and &lt;accountId&gt;.
   *
   * @public
   */
  DestinationPattern?: string | undefined;

  /**
   * The number of days to retain the telemetry data in the destination.
   *
   * @public
   */
  RetentionInDays?: number | undefined;

  /**
   * Configuration parameters specific to VPC Flow Logs when VPC is the resource type.
   *
   * @public
   */
  VPCFlowLogParameters?: VPCFlowLogParameters | undefined;

  /**
   * Configuration parameters specific to Amazon Web Services CloudTrail when CloudTrail is the source type.
   *
   * @public
   */
  CloudtrailParameters?: CloudtrailParameters | undefined;

  /**
   * Configuration parameters specific to ELB load balancer logging when ELB is the resource type.
   *
   * @public
   */
  ELBLoadBalancerLoggingParameters?: ELBLoadBalancerLoggingParameters | undefined;

  /**
   * Configuration parameters specific to WAF logging when WAF is the resource type.
   *
   * @public
   */
  WAFLoggingParameters?: WAFLoggingParameters | undefined;

  /**
   * The configuration parameters for log delivery when the resource type supports configurable log types, such as Amazon Bedrock Knowledge
   * Bases, Amazon Bedrock AgentCore payment managers, Amazon Web Services Network Firewall firewalls, Amazon Web Services Config
   * configuration recorders, or Elastic Load Balancing Application Load Balancers.
   *
   * @public
   */
  LogDeliveryParameters?: LogDeliveryParameters | undefined;

  /**
   * Configuration parameters specific to MSK monitoring when MSK is the resource type.
   *
   * @public
   */
  MskMonitoringParameters?: MskMonitoringParameters | undefined;

  /**
   * The Amazon Resource Name (ARN) of the customer-managed Amazon Web Services KMS key used to encrypt the log groups created during
   * telemetry rule remediation.
   *
   * @public
   */
  KmsKeyArn?: string | undefined;
}

/**
 * Defines how telemetry should be configured for specific Amazon Web Services resources.
 *
 * @public
 */
export interface TelemetryRule {
  /**
   * The type of Amazon Web Services resource to configure telemetry for (for example, `AWS::EC2::VPC`, `AWS::EKS::Cluster`,
   * `AWS::ElasticLoadBalancingV2::LoadBalancer`, `AWS::Bedrock::KnowledgeBase`, `AWS::BedrockAgentCore::PaymentManager`,
   * `AWS::XRay::TransactionSearchConfig`, `AWS::CloudWatchOmni`, `AWS::NetworkFirewall::Firewall`, or
   * `AWS::Config::ConfigurationRecorder`).
   *
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * The type of telemetry to collect (Logs, Metrics, Traces, or Insights).
   *
   * @public
   */
  TelemetryType: TelemetryType | undefined;

  /**
   * The specific telemetry source types to configure for the resource, such as VPC_FLOW_LOGS or EKS_AUDIT_LOGS. TelemetrySourceTypes must
   * be correlated with the specific resource type.
   *
   * @public
   */
  TelemetrySourceTypes?: TelemetrySourceType[] | undefined;

  /**
   * Configuration specifying where and how the telemetry data should be delivered.
   *
   * @public
   */
  DestinationConfiguration?: TelemetryDestinationConfiguration | undefined;

  /**
   * The organizational scope to which the rule applies, specified using accounts or organizational units.
   *
   * @public
   */
  Scope?: string | undefined;

  /**
   * Criteria for selecting which resources the rule applies to, such as resource tags.
   *
   * @public
   */
  SelectionCriteria?: string | undefined;

  /**
   * If set to `true`, Amazon CloudWatch Observability Admin detects and remediates configuration drift in telemetry resources that it
   * manages. For example, if a VPC flow log's format, traffic type, or aggregation interval no longer matches the rule's destination
   * configuration, the flow log is replaced with one that matches. Only Observability Admin-managed resources are updated; customer-created
   * resources are never modified. Currently supported for `AWS::EC2::VPC` resources (VPC flow logs).
   *
   * @public
   */
  AllowFieldUpdates?: boolean | undefined;

  /**
   * An optional list of Amazon Web Services Regions where this telemetry rule should be replicated. When specified, the rule is created in
   * the home region and automatically replicated to all listed regions. Mutually exclusive with `AllRegions`.
   *
   * @public
   */
  Regions?: string[] | undefined;

  /**
   * If set to `true`, the telemetry rule is replicated to all Amazon Web Services Regions where Amazon CloudWatch Observability Admin is
   * available in the current partition. When new regions become available, the rule automatically replicates to them. Mutually exclusive
   * with `Regions`.
   *
   * @public
   */
  AllRegions?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateTelemetryRuleInput {
  /**
   * A unique name for the telemetry rule being created.
   *
   * @public
   */
  RuleName: string | undefined;

  /**
   * The configuration details for the telemetry rule, including the resource type, telemetry type, destination configuration, and selection
   * criteria for which resources the rule applies to.
   *
   * @public
   */
  Rule: TelemetryRule | undefined;

  /**
   * The key-value pairs to associate with the telemetry rule resource for categorization and management purposes.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateTelemetryRuleOutput {
  /**
   * The Amazon Resource Name (ARN) of the created telemetry rule.
   *
   * @public
   */
  RuleArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateTelemetryRuleForOrganizationInput {
  /**
   * A unique name for the organization-wide telemetry rule being created.
   *
   * @public
   */
  RuleName: string | undefined;

  /**
   * The configuration details for the organization-wide telemetry rule, including the resource type, telemetry type, destination
   * configuration, and selection criteria for which resources the rule applies to across the organization.
   *
   * @public
   */
  Rule: TelemetryRule | undefined;

  /**
   * The key-value pairs to associate with the organization telemetry rule resource for categorization and management purposes.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateTelemetryRuleForOrganizationOutput {
  /**
   * The Amazon Resource Name (ARN) of the created organization telemetry rule.
   *
   * @public
   */
  RuleArn?: string | undefined;
}

/**
 * Contains summary information about a dataset integration, including its ARN, associated IAM role, and creation and update timestamps,
 * as returned by `ListDatasetIntegrations`.
 *
 * @public
 */
export interface DatasetIntegrationSummary {
  /**
   * The Amazon Resource Name (ARN) of the dataset integration.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role associated with the dataset integration.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The timestamp when the dataset integration was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The timestamp when the dataset integration was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface DeleteCentralizationRuleForOrganizationInput {
  /**
   * The identifier (name or ARN) of the organization centralization rule to delete.
   *
   * @public
   */
  RuleIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteConnectorInput {
  /**
   * The connector to delete. Specify one of the following:
   *
   * - The Amazon Resource Name (ARN) of the connector
   * - The ID of the connector
   *
   * @public
   */
  ConnectorIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteConnectorOutput {}

/**
 * @public
 */
export interface DeleteDatasetIntegrationInput {
  /**
   * The Amazon Resource Name (ARN) of the dataset integration to delete.
   *
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface DeleteS3TableIntegrationInput {
  /**
   * The Amazon Resource Name (ARN) of the S3 Table integration to delete.
   *
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface DeleteTelemetryPipelineInput {
  /**
   * The ARN of the telemetry pipeline to delete.
   *
   * @public
   */
  PipelineIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteTelemetryPipelineOutput {}

/**
 * @public
 */
export interface DeleteTelemetryRuleInput {
  /**
   * The identifier (name or ARN) of the telemetry rule to delete.
   *
   * @public
   */
  RuleIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteTelemetryRuleForOrganizationInput {
  /**
   * The identifier (name or ARN) of the organization telemetry rule to delete.
   *
   * @public
   */
  RuleIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetCentralizationRuleForOrganizationInput {
  /**
   * The identifier (name or ARN) of the organization centralization rule to retrieve.
   *
   * @public
   */
  RuleIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetCentralizationRuleForOrganizationOutput {
  /**
   * The name of the organization centralization rule.
   *
   * @public
   */
  RuleName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the organization centralization rule.
   *
   * @public
   */
  RuleArn?: string | undefined;

  /**
   * The Amazon Web Services Account that created the organization centralization rule.
   *
   * @public
   */
  CreatorAccountId?: string | undefined;

  /**
   * The timestamp when the organization centralization rule was created.
   *
   * @public
   */
  CreatedTimeStamp?: number | undefined;

  /**
   * The Amazon Web Services region where the organization centralization rule was created.
   *
   * @public
   */
  CreatedRegion?: string | undefined;

  /**
   * The timestamp when the organization centralization rule was last updated.
   *
   * @public
   */
  LastUpdateTimeStamp?: number | undefined;

  /**
   * The health status of the organization centralization rule.
   *
   * @public
   */
  RuleHealth?: RuleHealth | undefined;

  /**
   * The reason why an organization centralization rule is marked UNHEALTHY.
   *
   * @public
   */
  FailureReason?: CentralizationFailureReason | undefined;

  /**
   * The health status of tag propagation for this rule. This status is independent of the overall `RuleHealth` for log delivery. Returns
   * `Healthy` when the most recent tag-propagation attempt succeeded, or `Unhealthy` when the most recent attempt failed.
   *
   * @public
   */
  TagPropagationStatus?: TagPropagationStatus | undefined;

  /**
   * The reason tag propagation is unhealthy for this rule. Only present when `TagPropagationStatus` is `Unhealthy`.
   *
   * @public
   */
  TagPropagationFailureReason?: TagPropagationFailureReason | undefined;

  /**
   * The status of context graph centralization for this rule. Returns `Provisioning` while the context graph is being set up, `Healthy`
   * once it is active, or `Unhealthy` if provisioning failed. This status is independent of the overall `RuleHealth` for log delivery.
   *
   * @public
   */
  ContextGraphStatus?: ContextGraphStatus | undefined;

  /**
   * The configuration details for the organization centralization rule.
   *
   * @public
   */
  CentralizationRule?: CentralizationRule | undefined;
}

/**
 * @public
 */
export interface GetConnectorInput {
  /**
   * The connector. Specify one of the following:
   *
   * - The Amazon Resource Name (ARN) of the connector
   * - The ID of the connector
   *
   * @public
   */
  ConnectorIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetConnectorOutput {
  /**
   * The connector.
   *
   * @public
   */
  Connector: Connector | undefined;
}

/**
 * @public
 */
export interface GetConnectorTelemetryManifestInput {
  /**
   * The connector. Specify one of the following:
   *
   * - The Amazon Resource Name (ARN) of the connector
   * - The ID of the connector
   *
   * @public
   */
  ConnectorIdentifier: string | undefined;
}

/**
 * The choices for the infrastructure that the setup creates. Specify one provider, which must match the provider in `Source`.
 *
 * @public
 */
export type TelemetryManifestInfrastructure =
  | TelemetryManifestInfrastructure.AzureMember
  | TelemetryManifestInfrastructure.$UnknownMember;

/**
 * @public
 */
export namespace TelemetryManifestInfrastructure {
  /**
   * The choices for the Azure infrastructure that the setup creates.
   *
   * @public
   */
  export interface AzureMember {
    Azure: AzureInfrastructure;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Azure?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Azure: (value: AzureInfrastructure) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The resources to collect telemetry from, for one cloud provider. Specify one provider.
 *
 * @public
 */
export type TelemetryManifestSource =
  | TelemetryManifestSource.AzureMember
  | TelemetryManifestSource.$UnknownMember;

/**
 * @public
 */
export namespace TelemetryManifestSource {
  /**
   * The Azure scope items. Each `AzureScopeItem` specifies a set of Azure resources and the telemetry types to collect from them. You can
   * specify up to 100 scope items.
   *
   * @public
   */
  export interface AzureMember {
    Azure: AzureScopeItem[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Azure?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Azure: (value: AzureScopeItem[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Declares which resources in a cloud provider to collect telemetry from and which telemetry types to collect.
 *
 * @public
 */
export interface TelemetryManifest {
  /**
   * The resources to collect telemetry from and the telemetry types to collect.
   *
   * @public
   */
  Source: TelemetryManifestSource | undefined;

  /**
   * The choices for the infrastructure that the setup creates in your cloud provider, such as the subscription that contains the Event Hubs
   * and their size. If you omit this value, the setup uses default settings. If an `AzureScopeItem` collects `ResourceLogs`, you must
   * specify at least the Azure `SubscriptionId`.
   *
   * @public
   */
  Infrastructure?: TelemetryManifestInfrastructure | undefined;
}

/**
 * @public
 */
export interface GetConnectorTelemetryManifestOutput {
  /**
   * The telemetry manifest.
   *
   * @public
   */
  Manifest: TelemetryManifest | undefined;

  /**
   * The current version of the telemetry manifest. Pass this value as `ExpectedVersion` when you next call `PutConnectorTelemetryManifest`.
   *
   * @public
   */
  Version: number | undefined;

  /**
   * The time when the telemetry manifest was last updated, in milliseconds since the Unix epoch.
   *
   * @public
   */
  LastUpdateTimeStamp?: number | undefined;
}

/**
 * @public
 */
export interface GetConnectorTelemetrySetupInput {
  /**
   * The connector whose telemetry manifest you want to generate the setup from. Specify one of the following:
   *
   * - The Amazon Resource Name (ARN) of the connector
   * - The ID of the connector
   *
   * @public
   */
  ConnectorIdentifier: string | undefined;

  /**
   * The format of the setup artifacts. If you omit this value, the service uses the default format for the connector's provider (`BICEP`
   * for an Azure connector). If the provider doesn't support the format, the service returns a `ValidationException`.
   *
   * @public
   */
  Format?: SetupFormat | undefined;
}

/**
 * A setup artifact, which is one file in the requested format.
 *
 * @public
 */
export interface SetupArtifact {
  /**
   * The suggested file name, for example `main.bicep`.
   *
   * @public
   */
  FileName: string | undefined;

  /**
   * The content of the artifact.
   *
   * @public
   */
  Content: string | undefined;

  /**
   * The format of the artifact.
   *
   * @public
   */
  Format: SetupFormat | undefined;

  /**
   * The content type of the artifact, for example `text/plain`.
   *
   * @public
   */
  ContentType?: string | undefined;
}

/**
 * @public
 */
export interface GetConnectorTelemetrySetupOutput {
  /**
   * The setup artifacts to apply in your cloud provider.
   *
   * @public
   */
  Artifacts: SetupArtifact[] | undefined;

  /**
   * The permissions or roles in your cloud provider that you need to apply the artifacts, for example Azure Contributor and User Access
   * Administrator.
   *
   * @public
   */
  RequiredPermissionsToApply?: string[] | undefined;

  /**
   * The format of the setup artifacts.
   *
   * @public
   */
  Format: SetupFormat | undefined;

  /**
   * The cloud provider that the setup artifacts are for.
   *
   * @public
   */
  Provider?: ConnectorProvider | undefined;

  /**
   * The version of the telemetry manifest that the service generated the setup artifacts from.
   *
   * @public
   */
  ManifestVersion?: number | undefined;
}

/**
 * @public
 */
export interface GetDatasetIntegrationInput {
  /**
   * The Amazon Resource Name (ARN) of the dataset integration to retrieve.
   *
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface GetDatasetIntegrationOutput {
  /**
   * The Amazon Resource Name (ARN) of the dataset integration.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role associated with the dataset integration.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The timestamp when the dataset integration was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The timestamp when the dataset integration was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetS3TableIntegrationInput {
  /**
   * The Amazon Resource Name (ARN) of the S3 Table integration to retrieve.
   *
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface GetS3TableIntegrationOutput {
  /**
   * The Amazon Resource Name (ARN) of the S3 Table integration.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role used by the S3 Table integration.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The current status of the S3 Table integration.
   *
   * @public
   */
  Status?: IntegrationStatus | undefined;

  /**
   * The encryption configuration for the S3 Table integration.
   *
   * @public
   */
  Encryption?: Encryption | undefined;

  /**
   * The Amazon Resource Name (ARN) of the S3 bucket used as the destination for the table data.
   *
   * @public
   */
  DestinationTableBucketArn?: string | undefined;

  /**
   * The timestamp when the S3 Table integration was created.
   *
   * @public
   */
  CreatedTimeStamp?: number | undefined;
}

/**
 * @public
 */
export interface GetTelemetryEnrichmentStatusOutput {
  /**
   * The current status of the resource tags for telemetry feature (`Running`, `Stopped`, or `Impaired`).
   *
   * @public
   */
  Status?: TelemetryEnrichmentStatus | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Resource Explorer managed view used for resource tags for telemetry, if the feature is enabled.
   *
   * @public
   */
  AwsResourceExplorerManagedViewArn?: string | undefined;
}

/**
 * Represents the status of a multi-region operation in a specific Amazon Web Services Region. This structure is used to report per-region
 * progress for both telemetry evaluation and telemetry rule replication.
 *
 * @public
 */
export interface RegionStatus {
  /**
   * The Amazon Web Services Region code (for example, `eu-west-1` or `us-west-2`) that this status applies to.
   *
   * @public
   */
  Region?: string | undefined;

  /**
   * The status of the operation in this region. For telemetry evaluation, valid values include `STARTING`, `RUNNING`, and `FAILED_START`.
   * For telemetry rules, valid values include `PENDING`, `ACTIVE`, and `FAILED`.
   *
   * @public
   */
  Status?: string | undefined;

  /**
   * The reason for a failure status in this region. This field is only populated when `Status` indicates a failure.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the telemetry rule in this spoke region. This field is only present for telemetry rule region
   * statuses and is populated when the rule has been successfully created in the spoke region (status is `ACTIVE`).
   *
   * @public
   */
  RuleArn?: string | undefined;
}

/**
 * @public
 */
export interface GetTelemetryEvaluationStatusOutput {
  /**
   * The onboarding status of the telemetry config feature.
   *
   * @public
   */
  Status?: Status | undefined;

  /**
   * Describes the reason for the failure status. The field will only be populated if `Status` is `FAILED_START` or `FAILED_STOP`.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The Amazon Web Services Region that is designated as the home region for multi-region telemetry evaluation. The home region is the
   * single management point for all multi-region operations on this account. This field is only present when multi-region telemetry
   * evaluation is active.
   *
   * @public
   */
  HomeRegion?: string | undefined;

  /**
   * A list of per-region telemetry evaluation statuses. Each entry indicates the evaluation status for a specific spoke region included in
   * the multi-region configuration. This field is only present when multi-region telemetry evaluation is active.
   *
   * @public
   */
  RegionStatuses?: RegionStatus[] | undefined;
}

/**
 * @public
 */
export interface GetTelemetryEvaluationStatusForOrganizationOutput {
  /**
   * The onboarding status of the telemetry config feature for the organization.
   *
   * @public
   */
  Status?: Status | undefined;

  /**
   * This field describes the reason for the failure status. The field will only be populated if `Status` is `FAILED_START` or
   * `FAILED_STOP`.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The Amazon Web Services Region that is designated as the home region for multi-region telemetry evaluation for the organization. The
   * home region is the single management point for all multi-region operations on this organization. This field is only present when
   * multi-region telemetry evaluation is active.
   *
   * @public
   */
  HomeRegion?: string | undefined;

  /**
   * A list of per-region telemetry evaluation statuses for the organization. Each entry indicates the evaluation status for a specific
   * spoke region included in the multi-region configuration. This field is only present when multi-region telemetry evaluation is active.
   *
   * @public
   */
  RegionStatuses?: RegionStatus[] | undefined;
}

/**
 * @public
 */
export interface GetTelemetryPipelineInput {
  /**
   * The identifier (name or ARN) of the telemetry pipeline to retrieve.
   *
   * @public
   */
  PipelineIdentifier: string | undefined;
}

/**
 * A summary of source activation for an external-cloud telemetry pipeline, with the number of active sources and the total number of
 * discovered sources.
 *
 * @public
 */
export interface SourceProgress {
  /**
   * The number of discovered sources that are active and sending telemetry to the pipeline.
   *
   * @public
   */
  Active?: number | undefined;

  /**
   * The total number of sources discovered for the pipeline.
   *
   * @public
   */
  Total?: number | undefined;
}

/**
 * Provides detailed information about the status of a telemetry pipeline, including reasons for specific states.
 *
 * @public
 */
export interface TelemetryPipelineStatusReason {
  /**
   * A description of the pipeline status reason, providing additional context about the current state.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * Represents a complete telemetry pipeline resource with configuration, status, and metadata for data processing and transformation.
 *
 * @public
 */
export interface TelemetryPipeline {
  /**
   * The timestamp when the telemetry pipeline was created.
   *
   * @public
   */
  CreatedTimeStamp?: number | undefined;

  /**
   * The timestamp when the telemetry pipeline was last updated.
   *
   * @public
   */
  LastUpdateTimeStamp?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the telemetry pipeline.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The name of the telemetry pipeline.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The configuration that defines how the telemetry pipeline processes data.
   *
   * @public
   */
  Configuration?: TelemetryPipelineConfiguration | undefined;

  /**
   * The current status of the telemetry pipeline.
   *
   * @public
   */
  Status?: TelemetryPipelineStatus | undefined;

  /**
   * Additional information about the pipeline status, including reasons for failure states.
   *
   * @public
   */
  StatusReason?: TelemetryPipelineStatusReason | undefined;

  /**
   * The key-value pairs associated with the telemetry pipeline resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The timestamp when the most recent refresh of the telemetry pipeline started. This field is only present for external-cloud pipelines
   * that you have refreshed.
   *
   * @public
   */
  LastRefreshTimeStamp?: number | undefined;

  /**
   * The progress of source activation for the telemetry pipeline. This field is only present for external-cloud pipelines.
   *
   * @public
   */
  SourceProgress?: SourceProgress | undefined;

  /**
   * A summary of the pipeline configuration components.
   *
   * @public
   */
  ConfigurationSummary?: ConfigurationSummary | undefined;
}

/**
 * @public
 */
export interface GetTelemetryPipelineOutput {
  /**
   * The complete telemetry pipeline resource information, including configuration, status, and metadata.
   *
   * @public
   */
  Pipeline?: TelemetryPipeline | undefined;
}

/**
 * @public
 */
export interface GetTelemetryRuleInput {
  /**
   * The identifier (name or ARN) of the telemetry rule to retrieve.
   *
   * @public
   */
  RuleIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetTelemetryRuleOutput {
  /**
   * The name of the telemetry rule.
   *
   * @public
   */
  RuleName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the telemetry rule.
   *
   * @public
   */
  RuleArn?: string | undefined;

  /**
   * The timestamp when the telemetry rule was created.
   *
   * @public
   */
  CreatedTimeStamp?: number | undefined;

  /**
   * The timestamp when the telemetry rule was last updated.
   *
   * @public
   */
  LastUpdateTimeStamp?: number | undefined;

  /**
   * The configuration details of the telemetry rule.
   *
   * @public
   */
  TelemetryRule?: TelemetryRule | undefined;

  /**
   * The Amazon Web Services Region where the telemetry rule was originally created. For replicated rules in spoke regions, this indicates
   * the region that manages the rule. For rules created without multi-region scope, this field is not present.
   *
   * @public
   */
  HomeRegion?: string | undefined;

  /**
   * Indicates whether this telemetry rule is a replica that was created in this region through multi-region fan-out from the home region.
   * Replicated rules cannot be directly updated or deleted in the spoke region. To modify a replicated rule, make changes in the home
   * region.
   *
   * @public
   */
  IsReplicated?: boolean | undefined;

  /**
   * A list of per-region replication statuses for the telemetry rule. Each entry indicates the replication status of the rule in a specific
   * spoke region. This field is only present for rules created with multi-region scope.
   *
   * @public
   */
  RegionStatuses?: RegionStatus[] | undefined;
}

/**
 * @public
 */
export interface GetTelemetryRuleForOrganizationInput {
  /**
   * The identifier (name or ARN) of the organization telemetry rule to retrieve.
   *
   * @public
   */
  RuleIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetTelemetryRuleForOrganizationOutput {
  /**
   * The name of the organization telemetry rule.
   *
   * @public
   */
  RuleName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the organization telemetry rule.
   *
   * @public
   */
  RuleArn?: string | undefined;

  /**
   * The timestamp when the organization telemetry rule was created.
   *
   * @public
   */
  CreatedTimeStamp?: number | undefined;

  /**
   * The timestamp when the organization telemetry rule was last updated.
   *
   * @public
   */
  LastUpdateTimeStamp?: number | undefined;

  /**
   * The configuration details of the organization telemetry rule.
   *
   * @public
   */
  TelemetryRule?: TelemetryRule | undefined;

  /**
   * The Amazon Web Services Region where the organization telemetry rule was originally created. For replicated rules in spoke regions,
   * this indicates the region that manages the rule. For rules created without multi-region scope, this field is not present.
   *
   * @public
   */
  HomeRegion?: string | undefined;

  /**
   * Indicates whether this organization telemetry rule is a replica that was created in this region through multi-region fan-out from the
   * home region. Replicated rules cannot be directly updated or deleted in the spoke region. To modify a replicated rule, make changes in
   * the home region.
   *
   * @public
   */
  IsReplicated?: boolean | undefined;

  /**
   * A list of per-region replication statuses for the organization telemetry rule. Each entry indicates the replication status of the rule
   * in a specific spoke region. This field is only present for rules created with multi-region scope.
   *
   * @public
   */
  RegionStatuses?: RegionStatus[] | undefined;
}

/**
 * @public
 */
export interface GetThirdPartyTelemetryEnrichmentInput {
  /**
   * The identifier of the enrichment to return. You can specify one of the following:
   *
   * - The name of the enrichment.
   * - The Amazon Resource Name (ARN) of the enrichment.
   *
   * @public
   */
  TelemetryEnrichmentIdentifier: string | undefined;
}

/**
 * The third-party source configuration of an enrichment.
 *
 * @public
 */
export type TelemetrySourceConfigurationOutput =
  | TelemetrySourceConfigurationOutput.AzureMember
  | TelemetrySourceConfigurationOutput.$UnknownMember;

/**
 * @public
 */
export namespace TelemetrySourceConfigurationOutput {
  /**
   * The configuration of the Microsoft Azure source.
   *
   * @public
   */
  export interface AzureMember {
    Azure: AzureTelemetrySourceConfigurationOutput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Azure?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Azure: (value: AzureTelemetrySourceConfigurationOutput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetThirdPartyTelemetryEnrichmentOutput {
  /**
   * The Amazon Resource Name (ARN) of the enrichment.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The name of the enrichment.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The current status of the enrichment. Valid values:
   *
   * - `Initializing` - CloudWatch is setting up the enrichment. Some telemetry can be enriched before setup completes.
   * - `Running` - The enrichment is active.
   * - `Stopped` - The enrichment is stopped.
   * - `Impaired` - The enrichment has a problem. `StatusReason` describes the problem.
   *
   * @public
   */
  Status: ThirdPartyTelemetryEnrichmentStatus | undefined;

  /**
   * The reason for the current status. This field is present when the status is `Impaired`.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * The source configuration of the enrichment.
   *
   * @public
   */
  TelemetrySourceConfiguration: TelemetrySourceConfigurationOutput | undefined;

  /**
   * The tags associated with the enrichment.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Contains summary information about an S3 Table integration for listing operations.
 *
 * @public
 */
export interface IntegrationSummary {
  /**
   * The Amazon Resource Name (ARN) of the S3 Table integration.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The current status of the S3 Table integration.
   *
   * @public
   */
  Status?: IntegrationStatus | undefined;
}

/**
 * @public
 */
export interface ListCentralizationRulesForOrganizationInput {
  /**
   * A string to filter organization centralization rules whose names begin with the specified prefix.
   *
   * @public
   */
  RuleNamePrefix?: string | undefined;

  /**
   * A flag determining whether to return organization centralization rules from all regions or only the current region.
   *
   * @public
   */
  AllRegions?: boolean | undefined;

  /**
   * The maximum number of organization centralization rules to return in a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results. A previous call generates this token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCentralizationRulesForOrganizationOutput {
  /**
   * A list of centralization rule summaries.
   *
   * @public
   */
  CentralizationRuleSummaries?: CentralizationRuleSummary[] | undefined;

  /**
   * A token to resume pagination of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListConnectorsInput {
  /**
   * The maximum number of connectors to return in one call. The default is 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results, returned by a previous call.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListConnectorsOutput {
  /**
   * The connectors in the account and Region.
   *
   * @public
   */
  ConnectorSummaries: ConnectorSummary[] | undefined;

  /**
   * The token to use in the next call to get the next page of results. Absent when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDatasetIntegrationsInput {
  /**
   * The maximum number of results to return in a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results. A previous call generates this token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDatasetIntegrationsOutput {
  /**
   * The dataset integrations in your account.
   *
   * @public
   */
  DatasetIntegrationSummaries: DatasetIntegrationSummary[] | undefined;

  /**
   * A token to resume pagination of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListResourcesByConnectorInput {
  /**
   * The connector to use for the query. Specify one of the following:
   *
   * - The Amazon Resource Name (ARN) of the connector
   * - The ID of the connector
   *
   * @public
   */
  ConnectorIdentifier: string | undefined;

  /**
   * What to list: one cloud provider, and one type of resource in that provider.
   *
   * @public
   */
  Selector: ConnectorQuery | undefined;

  /**
   * The maximum number of results to return in one call. For an `EventHubs` query, a page can contain more results than this value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results, returned by a previous call.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListResourcesByConnectorOutput {
  /**
   * The results, in the same shape as the `Selector` that you specified.
   *
   * @public
   */
  Results: ConnectorQueryResults | undefined;

  /**
   * The token to use in the next call to get the next page of results. Absent when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListResourceTelemetryInput {
  /**
   * A string used to filter resources which have a `ResourceIdentifier` starting with the `ResourceIdentifierPrefix`.
   *
   * @public
   */
  ResourceIdentifierPrefix?: string | undefined;

  /**
   * A list of resource types used to filter resources supported by telemetry config. If this parameter is provided, the service returns the
   * resources in the same order as specified in the request. Currently supported resource types for discovery are:
   *
   * - `AWS::EC2::Instance`
   * - `AWS::EC2::VPC`
   * - `AWS::Lambda::Function`
   * - `AWS::EKS::Cluster`
   * - `AWS::WAFv2::WebACL`
   * - `AWS::ElasticLoadBalancingV2::LoadBalancer` (Network Load Balancers only)
   *
   * @public
   */
  ResourceTypes?: ResourceType[] | undefined;

  /**
   * A key-value pair to filter resources based on the telemetry type and the state of the telemetry configuration. The key is the telemetry
   * type and the value is the state.
   *
   * @public
   */
  TelemetryConfigurationState?: Partial<Record<TelemetryType, TelemetryState>> | undefined;

  /**
   * A key-value pair to filter resources based on tags associated with the resource. For more information about tags, see [What are
   * tags?](https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/what-are-tags.html)
   *
   * @public
   */
  ResourceTags?: Record<string, string> | undefined;

  /**
   * A number field used to limit the number of results within the returned list.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of items to return. A previous call generates this token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A model representing the state of a resource within an account according to telemetry config.
 *
 * @public
 */
export interface TelemetryConfiguration {
  /**
   * The account ID which contains the resource managed in telemetry configuration. An example of a valid account ID is `012345678901`.
   *
   * @public
   */
  AccountIdentifier?: string | undefined;

  /**
   * The configuration state for the resource, for example
   * `\{ Logs: NotApplicable; Metrics: Enabled; Traces: NotApplicable; Insights: NotApplicable; \}`.
   *
   * @public
   */
  TelemetryConfigurationState?: Partial<Record<TelemetryType, TelemetryState>> | undefined;

  /**
   * The type of resource, for example `Amazon Web Services::EC2::Instance`, or `Amazon Web Services::EKS::Cluster`, etc.
   *
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * The identifier of the resource, for example for Amazon VPC, it would be `vpc-1a2b3c4d5e6f1a2b3`.
   *
   * @public
   */
  ResourceIdentifier?: string | undefined;

  /**
   * Tags associated with the resource, for example `\{ Name: "ExampleInstance", Environment: "Development" \}`.
   *
   * @public
   */
  ResourceTags?: Record<string, string> | undefined;

  /**
   * The timestamp of the last change to the telemetry configuration for the resource. For example, `1728679196318`.
   *
   * @public
   */
  LastUpdateTimeStamp?: number | undefined;

  /**
   * Specifies the type of telemetry source for a resource, such as EKS cluster logs.
   *
   * @public
   */
  TelemetrySourceType?: TelemetrySourceType | undefined;
}

/**
 * @public
 */
export interface ListResourceTelemetryOutput {
  /**
   * A list of telemetry configurations for Amazon Web Services resources supported by telemetry config in the caller's account.
   *
   * @public
   */
  TelemetryConfigurations?: TelemetryConfiguration[] | undefined;

  /**
   * The token for the next set of items to return. A previous call generates this token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListResourceTelemetryForOrganizationInput {
  /**
   * A list of Amazon Web Services accounts used to filter the resources to those associated with the specified accounts.
   *
   * @public
   */
  AccountIdentifiers?: string[] | undefined;

  /**
   * A string used to filter resources in the organization which have a `ResourceIdentifier` starting with the `ResourceIdentifierPrefix`.
   *
   * @public
   */
  ResourceIdentifierPrefix?: string | undefined;

  /**
   * A list of resource types used to filter resources in the organization. If this parameter is provided, the service returns the resources
   * in the same order as specified in the request. Currently supported resource types for discovery are:
   *
   * - `AWS::EC2::Instance`
   * - `AWS::EC2::VPC`
   * - `AWS::Lambda::Function`
   * - `AWS::EKS::Cluster`
   * - `AWS::WAFv2::WebACL`
   * - `AWS::ElasticLoadBalancingV2::LoadBalancer` (Network Load Balancers only)
   *
   * @public
   */
  ResourceTypes?: ResourceType[] | undefined;

  /**
   * A key-value pair to filter resources in the organization based on the telemetry type and the state of the telemetry configuration. The
   * key is the telemetry type and the value is the state.
   *
   * @public
   */
  TelemetryConfigurationState?: Partial<Record<TelemetryType, TelemetryState>> | undefined;

  /**
   * A key-value pair to filter resources in the organization based on tags associated with the resource. Fore more information about tags,
   * see [What are tags?](https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/what-are-tags.html)
   *
   * @public
   */
  ResourceTags?: Record<string, string> | undefined;

  /**
   * A number field used to limit the number of results within the returned list.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of items to return. A previous call provides this token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListResourceTelemetryForOrganizationOutput {
  /**
   * A list of telemetry configurations for Amazon Web Services resources supported by telemetry config in the organization.
   *
   * @public
   */
  TelemetryConfigurations?: TelemetryConfiguration[] | undefined;

  /**
   * The token for the next set of items to return. A previous call provides this token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListS3TableIntegrationsInput {
  /**
   * The maximum number of S3 Table integrations to return in a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results. A previous call generates this token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListS3TableIntegrationsOutput {
  /**
   * A list of S3 Table integration summaries containing key information about each integration.
   *
   * @public
   */
  IntegrationSummaries?: IntegrationSummary[] | undefined;

  /**
   * A token to resume pagination of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * The Amazon Resource Name (ARN) of the telemetry rule resource whose tags you want to list.
   *
   * @public
   */
  ResourceARN: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * The list of tags associated with the telemetry rule resource.
   *
   * @public
   */
  Tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListTelemetryPipelinesInput {
  /**
   * The maximum number of telemetry pipelines to return in a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results. A previous call generates this token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains summary information about a telemetry pipeline for listing operations.
 *
 * @public
 */
export interface TelemetryPipelineSummary {
  /**
   * The timestamp when the telemetry pipeline was created.
   *
   * @public
   */
  CreatedTimeStamp?: number | undefined;

  /**
   * The timestamp when the telemetry pipeline was last updated.
   *
   * @public
   */
  LastUpdateTimeStamp?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the telemetry pipeline.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The name of the telemetry pipeline.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The current status of the telemetry pipeline.
   *
   * @public
   */
  Status?: TelemetryPipelineStatus | undefined;

  /**
   * The key-value pairs associated with the telemetry pipeline resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * A summary of the pipeline configuration components.
   *
   * @public
   */
  ConfigurationSummary?: ConfigurationSummary | undefined;
}

/**
 * @public
 */
export interface ListTelemetryPipelinesOutput {
  /**
   * A list of telemetry pipeline summaries containing key information about each pipeline.
   *
   * @public
   */
  PipelineSummaries?: TelemetryPipelineSummary[] | undefined;

  /**
   * A token to resume pagination of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTelemetryRulesInput {
  /**
   * A string to filter telemetry rules whose names begin with the specified prefix.
   *
   * @public
   */
  RuleNamePrefix?: string | undefined;

  /**
   * The maximum number of telemetry rules to return in a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results. A previous call generates this token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A summary of a telemetry rule's key properties.
 *
 * @public
 */
export interface TelemetryRuleSummary {
  /**
   * The name of the telemetry rule.
   *
   * @public
   */
  RuleName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the telemetry rule.
   *
   * @public
   */
  RuleArn?: string | undefined;

  /**
   * The timestamp when the telemetry rule was created.
   *
   * @public
   */
  CreatedTimeStamp?: number | undefined;

  /**
   * The timestamp when the telemetry rule was last modified.
   *
   * @public
   */
  LastUpdateTimeStamp?: number | undefined;

  /**
   * The type of Amazon Web Services resource the rule applies to.
   *
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * The type of telemetry (Logs, Metrics, Traces, or Insights) the rule configures.
   *
   * @public
   */
  TelemetryType?: TelemetryType | undefined;

  /**
   * The types of telemetry sources configured for this rule, such as VPC Flow Logs or EKS audit logs. TelemetrySourceTypes must be
   * correlated with the specific resource type.
   *
   * @public
   */
  TelemetrySourceTypes?: TelemetrySourceType[] | undefined;
}

/**
 * @public
 */
export interface ListTelemetryRulesOutput {
  /**
   * A list of telemetry rule summaries.
   *
   * @public
   */
  TelemetryRuleSummaries?: TelemetryRuleSummary[] | undefined;

  /**
   * A token to resume pagination of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTelemetryRulesForOrganizationInput {
  /**
   * A string to filter organization telemetry rules whose names begin with the specified prefix.
   *
   * @public
   */
  RuleNamePrefix?: string | undefined;

  /**
   * The list of account IDs to filter organization telemetry rules by their source accounts.
   *
   * @public
   */
  SourceAccountIds?: string[] | undefined;

  /**
   * The list of organizational unit IDs to filter organization telemetry rules by their source organizational units.
   *
   * @public
   */
  SourceOrganizationUnitIds?: string[] | undefined;

  /**
   * The maximum number of organization telemetry rules to return in a single call.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results. A previous call generates this token.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTelemetryRulesForOrganizationOutput {
  /**
   * A list of organization telemetry rule summaries.
   *
   * @public
   */
  TelemetryRuleSummaries?: TelemetryRuleSummary[] | undefined;

  /**
   * A token to resume pagination of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListThirdPartyTelemetryEnrichmentsInput {
  /**
   * Returns only the enrichments that have this status. Valid values:
   *
   * - `Initializing` - CloudWatch is setting up the enrichment. Some telemetry can be enriched before setup completes.
   * - `Running` - The enrichment is active.
   * - `Stopped` - The enrichment is stopped.
   * - `Impaired` - The enrichment has a problem. `StatusReason` describes the problem.
   *
   * @public
   */
  Status?: ThirdPartyTelemetryEnrichmentStatus | undefined;

  /**
   * Returns only the enrichments for this third-party telemetry source.
   *
   * @public
   */
  TelemetrySource?: ThirdPartyTelemetrySource | undefined;

  /**
   * The maximum number of results to return in a single call. If you omit this parameter, the operation returns up to 100 results.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results. A previous call generates this token. If you omit this parameter, the operation returns the
   * first page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Summary information about a third-party telemetry enrichment, as returned by `ListThirdPartyTelemetryEnrichments`.
 *
 * @public
 */
export interface ThirdPartyTelemetryEnrichmentSummary {
  /**
   * The name of the enrichment.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The third-party telemetry source of the enrichment.
   *
   * @public
   */
  TelemetrySource?: ThirdPartyTelemetrySource | undefined;

  /**
   * The current status of the enrichment. Valid values:
   *
   * - `Initializing` - CloudWatch is setting up the enrichment. Some telemetry can be enriched before setup completes.
   * - `Running` - The enrichment is active.
   * - `Stopped` - The enrichment is stopped.
   * - `Impaired` - The enrichment has a problem. `StatusReason` describes the problem.
   *
   * @public
   */
  Status?: ThirdPartyTelemetryEnrichmentStatus | undefined;
}

/**
 * @public
 */
export interface ListThirdPartyTelemetryEnrichmentsOutput {
  /**
   * The enrichments in your account and Region.
   *
   * @public
   */
  TelemetryEnrichments?: ThirdPartyTelemetryEnrichmentSummary[] | undefined;

  /**
   * A token to resume pagination of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface PutConnectorTelemetryManifestInput {
  /**
   * The connector. Specify one of the following:
   *
   * - The Amazon Resource Name (ARN) of the connector
   * - The ID of the connector
   *
   * @public
   */
  ConnectorIdentifier: string | undefined;

  /**
   * The telemetry manifest.
   *
   * @public
   */
  Manifest: TelemetryManifest | undefined;

  /**
   * The version of the telemetry manifest that you expect to replace, as returned by `GetConnectorTelemetryManifest`. Omit this value when
   * you create the first telemetry manifest. If the value doesn't match the current version, the request fails with a `ConflictException`.
   *
   * @public
   */
  ExpectedVersion?: number | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the operation completes no more than one time. If you use an Amazon Web
   * Services SDK, the SDK generates this value and reuses it on retries. If this token matches a previous request with the same telemetry
   * manifest, the service returns the stored version without an error. If you use the same token with a different telemetry manifest, the
   * service returns a `ValidationException`. This operation is idempotent when you use the same token and parameters.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutConnectorTelemetryManifestOutput {
  /**
   * The version of the telemetry manifest after this update.
   *
   * @public
   */
  Version: number | undefined;
}

/**
 * @public
 */
export interface StartTelemetryEnrichmentOutput {
  /**
   * The status of the resource tags for telemetry feature after the start operation (`Running`, `Stopped`, or `Impaired`).
   *
   * @public
   */
  Status?: TelemetryEnrichmentStatus | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Resource Explorer managed view created for resource tags for telemetry.
   *
   * @public
   */
  AwsResourceExplorerManagedViewArn?: string | undefined;
}

/**
 * @public
 */
export interface StartTelemetryEvaluationInput {
  /**
   * An optional list of Amazon Web Services Regions to include in multi-region telemetry evaluation. The current region is always
   * implicitly included and must not be specified in this list. When provided, telemetry evaluation starts in the current region and
   * propagates to all specified regions. Mutually exclusive with `AllRegions`. If neither `Regions` nor `AllRegions` is provided, the
   * operation applies only to the current region.
   *
   * @public
   */
  Regions?: string[] | undefined;

  /**
   * If set to `true`, telemetry evaluation starts in all Amazon Web Services Regions where Amazon CloudWatch Observability Admin is
   * available in the current partition. The current region becomes the home region for managing multi-region evaluation. When new regions
   * become available, evaluation automatically expands to include them. Mutually exclusive with `Regions`.
   *
   * @public
   */
  AllRegions?: boolean | undefined;
}

/**
 * @public
 */
export interface StartTelemetryEvaluationForOrganizationInput {
  /**
   * An optional list of Amazon Web Services Regions to include in multi-region telemetry evaluation for the organization. The current
   * region is always implicitly included and must not be specified in this list. When provided, telemetry evaluation starts in the current
   * region and propagates to all specified regions for the organization. Mutually exclusive with `AllRegions`. If neither `Regions` nor
   * `AllRegions` is provided, the operation applies only to the current region.
   *
   * @public
   */
  Regions?: string[] | undefined;

  /**
   * If set to `true`, telemetry evaluation for the organization starts in all Amazon Web Services Regions where Amazon CloudWatch
   * Observability Admin is available in the current partition. The current region becomes the home region for managing multi-region
   * evaluation for the organization. When new regions become available, evaluation automatically expands to include them. Mutually
   * exclusive with `Regions`.
   *
   * @public
   */
  AllRegions?: boolean | undefined;
}

/**
 * The configuration of the third-party telemetry source that a new enrichment collects resource metadata from. Specify exactly one
 * member.
 *
 * @public
 */
export type TelemetrySourceConfigurationInput =
  | TelemetrySourceConfigurationInput.AzureMember
  | TelemetrySourceConfigurationInput.$UnknownMember;

/**
 * @public
 */
export namespace TelemetrySourceConfigurationInput {
  /**
   * The configuration for a Microsoft Azure source.
   *
   * @public
   */
  export interface AzureMember {
    Azure: AzureTelemetrySourceConfigurationInput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Azure?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Azure: (value: AzureTelemetrySourceConfigurationInput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface StartThirdPartyTelemetryEnrichmentInput {
  /**
   * A name for the enrichment. The name must be unique in your account and Region. You can use the name instead of the ARN to identify the
   * enrichment in other operations.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The third-party telemetry source to collect resource metadata from. Specify exactly one telemetry source.
   *
   * @public
   */
  TelemetrySourceConfiguration: TelemetrySourceConfigurationInput | undefined;

  /**
   * The tags to associate with the enrichment resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartThirdPartyTelemetryEnrichmentOutput {
  /**
   * The Amazon Resource Name (ARN) of the enrichment.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The name of the enrichment.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The status of the enrichment after the start operation. Valid values:
   *
   * - `Initializing` - CloudWatch is setting up the enrichment. Some telemetry can be enriched before setup completes.
   * - `Running` - The enrichment is active.
   * - `Stopped` - The enrichment is stopped.
   * - `Impaired` - The enrichment has a problem. `StatusReason` describes the problem.
   *
   * @public
   */
  Status: ThirdPartyTelemetryEnrichmentStatus | undefined;

  /**
   * The reason for the current status. This field is present when the status is `Impaired`.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * The source configuration of the enrichment.
   *
   * @public
   */
  TelemetrySourceConfiguration: TelemetrySourceConfigurationOutput | undefined;

  /**
   * The tags associated with the enrichment.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StopTelemetryEnrichmentOutput {
  /**
   * The status of the resource tags for telemetry feature after the stop operation (`Running`, `Stopped`, or `Impaired`).
   *
   * @public
   */
  Status?: TelemetryEnrichmentStatus | undefined;
}

/**
 * @public
 */
export interface StopThirdPartyTelemetryEnrichmentInput {
  /**
   * The identifier of the enrichment to stop. You can specify one of the following:
   *
   * - The name of the enrichment.
   * - The Amazon Resource Name (ARN) of the enrichment.
   *
   * @public
   */
  TelemetryEnrichmentIdentifier: string | undefined;
}

/**
 * @public
 */
export interface StopThirdPartyTelemetryEnrichmentOutput {
  /**
   * The name of the enrichment.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The third-party telemetry source of the enrichment.
   *
   * @public
   */
  TelemetrySource: ThirdPartyTelemetrySource | undefined;

  /**
   * The status of the enrichment after the stop operation. Valid values:
   *
   * - `Initializing` - CloudWatch is setting up the enrichment. Some telemetry can be enriched before setup completes.
   * - `Running` - The enrichment is active.
   * - `Stopped` - The enrichment is stopped.
   * - `Impaired` - The enrichment has a problem. `StatusReason` describes the problem.
   *
   * @public
   */
  Status: ThirdPartyTelemetryEnrichmentStatus | undefined;

  /**
   * The reason for the current status. This field is present when the status is `Impaired`.
   *
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * The Amazon Resource Name (ARN) of the telemetry rule resource to tag.
   *
   * @public
   */
  ResourceARN: string | undefined;

  /**
   * The key-value pairs to add or update for the telemetry rule resource.
   *
   * @public
   */
  Tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartTelemetryPipelineRefreshInput {
  /**
   * The Amazon Resource Name (ARN) of the telemetry pipeline to refresh.
   *
   * @public
   */
  PipelineIdentifier: string | undefined;
}

/**
 * @public
 */
export interface StartTelemetryPipelineRefreshOutput {}

/**
 * @public
 */
export interface UpdateTelemetryPipelineInput {
  /**
   * The ARN of the telemetry pipeline to update.
   *
   * @public
   */
  PipelineIdentifier: string | undefined;

  /**
   * The new configuration for the telemetry pipeline, including updated sources, processors, and destinations.
   *
   * @public
   */
  Configuration: TelemetryPipelineConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateTelemetryPipelineOutput {}

/**
 * Represents a test record structure used for pipeline testing operations to validate data processing.
 *
 * @public
 */
export interface _Record {
  /**
   * The data content of the test record used for pipeline validation.
   *
   * @public
   */
  Data?: string | undefined;

  /**
   * The type of the test record, indicating the format or category of the data.
   *
   * @public
   */
  Type?: RecordFormat | undefined;
}

/**
 * @public
 */
export interface TestTelemetryPipelineInput {
  /**
   * The sample records to process through the pipeline configuration for testing purposes.
   *
   * @public
   */
  Records: _Record[] | undefined;

  /**
   * The pipeline configuration to test with the provided sample records.
   *
   * @public
   */
  Configuration: TelemetryPipelineConfiguration | undefined;

  /**
   * The type of telemetry signal to test. If not specified, defaults to log processing.
   *
   * @public
   */
  SignalType?: SignalType | undefined;
}

/**
 * Contains detailed error information from pipeline test operations, providing structured error responses for better debugging and
 * troubleshooting capabilities.
 *
 * @public
 */
export interface PipelineOutputError {
  /**
   * The detailed error message describing what went wrong during the pipeline test operation for this record.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * Contains the output from pipeline test operations, including processed records and any errors encountered.
 *
 * @public
 */
export interface PipelineOutput {
  /**
   * The processed record output from the pipeline test operation.
   *
   * @public
   */
  Record?: _Record | undefined;

  /**
   * Any error that occurred during the pipeline test operation for this record.
   *
   * @public
   */
  Error?: PipelineOutputError | undefined;
}

/**
 * @public
 */
export interface TestTelemetryPipelineOutput {
  /**
   * The results of processing the test records through the pipeline configuration, including any outputs or errors.
   *
   * @public
   */
  Results?: PipelineOutput[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * The Amazon Resource Name (ARN) of the telemetry rule resource to remove tags from.
   *
   * @public
   */
  ResourceARN: string | undefined;

  /**
   * The list of tag keys to remove from the telemetry rule resource.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateCentralizationRuleForOrganizationInput {
  /**
   * The identifier (name or ARN) of the organization centralization rule to update.
   *
   * @public
   */
  RuleIdentifier: string | undefined;

  /**
   * The configuration details for the organization-wide centralization rule, including the source configuration and the destination
   * configuration to centralize telemetry data across the organization.
   *
   * @public
   */
  Rule: CentralizationRule | undefined;
}

/**
 * @public
 */
export interface UpdateCentralizationRuleForOrganizationOutput {
  /**
   * The Amazon Resource Name (ARN) of the updated organization centralization rule.
   *
   * @public
   */
  RuleArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDatasetIntegrationInput {
  /**
   * The Amazon Resource Name (ARN) of the dataset integration to update.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role to associate with the dataset integration.
   *
   * @public
   */
  RoleArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateDatasetIntegrationOutput {
  /**
   * The Amazon Resource Name (ARN) of the updated dataset integration.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role associated with the updated dataset integration.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The timestamp when the dataset integration was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The timestamp when the dataset integration was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface UpdateTelemetryRuleInput {
  /**
   * The identifier (name or ARN) of the telemetry rule to update.
   *
   * @public
   */
  RuleIdentifier: string | undefined;

  /**
   * The new configuration details for the telemetry rule.
   *
   * @public
   */
  Rule: TelemetryRule | undefined;
}

/**
 * @public
 */
export interface UpdateTelemetryRuleOutput {
  /**
   * The Amazon Resource Name (ARN) of the updated telemetry rule.
   *
   * @public
   */
  RuleArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTelemetryRuleForOrganizationInput {
  /**
   * The identifier (name or ARN) of the organization telemetry rule to update.
   *
   * @public
   */
  RuleIdentifier: string | undefined;

  /**
   * The new configuration details for the organization telemetry rule, including resource type, telemetry type, and destination
   * configuration.
   *
   * @public
   */
  Rule: TelemetryRule | undefined;
}

/**
 * @public
 */
export interface UpdateTelemetryRuleForOrganizationOutput {
  /**
   * The Amazon Resource Name (ARN) of the updated organization telemetry rule.
   *
   * @public
   */
  RuleArn?: string | undefined;
}

/**
 * @public
 */
export interface ValidateTelemetryPipelineConfigurationInput {
  /**
   * The pipeline configuration to validate for syntax and compatibility.
   *
   * @public
   */
  Configuration: TelemetryPipelineConfiguration | undefined;
}

/**
 * @public
 */
export interface ValidateTelemetryPipelineConfigurationOutput {
  /**
   * A list of validation errors found in the pipeline configuration, if any.
   *
   * @public
   */
  Errors?: ValidationError[] | undefined;
}
