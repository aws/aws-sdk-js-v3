// smithy-typescript generated code
import type {
  CrossDatasetTypes,
  FilterNullOption,
  HierarchyFilterMatchOperator,
  ResourceStatus,
  TopicV2PublishOption,
  UserRole,
  VisualRole,
  VPCConnectionAvailabilityStatus,
  VPCConnectionResourceStatus,
  WidgetStatus,
} from "./enums";
import type {
  AnalysisDefaults,
  AnalysisError,
  AssetOptions,
  CalculatedField,
  CategoryFilter,
  ColumnConfiguration,
  ColumnIdentifier,
  DataSetIdentifierDeclaration,
  DefaultFilterControlConfiguration,
  FilterScopeConfiguration,
  HierarchyFilterLevel,
  NestedFilter,
  NumericEqualityFilter,
  NumericRangeFilter,
  ParameterDeclaration,
  QueryExecutionOptions,
  RelativeDatesFilter,
  TimeEqualityFilter,
  TimeRangeFilter,
  TopBottomFilter,
} from "./models_0";
import type {
  AnalysisSourceEntity,
  ResourcePermission,
  SheetDefinition,
  StaticFile,
  Tag,
  TooltipSheetDefinition,
  TopicIdentifierDeclaration,
  TopicIR,
  TopicTemplate,
} from "./models_2";
import type {
  _Parameters,
  CustomInstructions,
  DashboardError,
  DashboardPublishOptions,
  DashboardSourceEntity,
  DataSetConfiguration,
  LinkSharingConfiguration,
  TemplateAlias,
  TemplateSourceEntity,
  ThemeAlias,
  ThemeConfiguration,
  TopicConfiguration,
  TopicDetails,
  TopicRefreshSchedule,
  TopicV2Details,
  ValidationStrategy,
} from "./models_3";
import type { TemplateError, User } from "./models_4";

/**
 * @public
 */
export interface UpdateTemplateAliasResponse {
  /**
   * The template alias.
   *
   * @public
   */
  TemplateAlias?: TemplateAlias | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTemplatePermissionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the template.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the template.
   *
   * @public
   */
  TemplateId: string | undefined;

  /**
   * A list of resource permissions to be granted on the template.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * A list of resource permissions to be revoked from the template.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateTemplatePermissionsResponse {
  /**
   * The ID for the template.
   *
   * @public
   */
  TemplateId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the template.
   *
   * @public
   */
  TemplateArn?: string | undefined;

  /**
   * A list of resource permissions to be set on the template.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateThemeRequest {
  /**
   * The ID of the Amazon Web Services account that contains the theme that you're updating.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the theme.
   *
   * @public
   */
  ThemeId: string | undefined;

  /**
   * The name for the theme.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The theme ID, defined by Amazon Quick Sight, that a custom theme inherits from. All themes initially inherit from a default Quick Sight
   * theme.
   *
   * @public
   */
  BaseThemeId: string | undefined;

  /**
   * A description of the theme version that you're updating Every time that you call `UpdateTheme`, you create a new version of the theme.
   * Each version of the theme maintains a description of the version in `VersionDescription`.
   *
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * The theme configuration, which contains the theme display properties.
   *
   * @public
   */
  Configuration?: ThemeConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateThemeResponse {
  /**
   * The ID for the theme.
   *
   * @public
   */
  ThemeId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) for the theme.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) for the new version of the theme.
   *
   * @public
   */
  VersionArn?: string | undefined;

  /**
   * The creation status of the theme.
   *
   * @public
   */
  CreationStatus?: ResourceStatus | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateThemeAliasRequest {
  /**
   * The ID of the Amazon Web Services account that contains the theme alias that you're updating.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the theme.
   *
   * @public
   */
  ThemeId: string | undefined;

  /**
   * The name of the theme alias that you want to update.
   *
   * @public
   */
  AliasName: string | undefined;

  /**
   * The version number of the theme that the alias should reference.
   *
   * @public
   */
  ThemeVersionNumber: number | undefined;
}

/**
 * @public
 */
export interface UpdateThemeAliasResponse {
  /**
   * Information about the theme alias.
   *
   * @public
   */
  ThemeAlias?: ThemeAlias | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateThemePermissionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the theme.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the theme.
   *
   * @public
   */
  ThemeId: string | undefined;

  /**
   * A list of resource permissions to be granted for the theme.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * A list of resource permissions to be revoked from the theme.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateThemePermissionsResponse {
  /**
   * The ID for the theme.
   *
   * @public
   */
  ThemeId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the theme.
   *
   * @public
   */
  ThemeArn?: string | undefined;

  /**
   * The resulting list of resource permissions for the theme.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateTopicRequest {
  /**
   * The ID of the Amazon Web Services account that contains the topic that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the topic that you want to modify. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId: string | undefined;

  /**
   * The definition of the topic that you want to update.
   *
   * @public
   */
  Topic: TopicDetails | undefined;

  /**
   * Custom instructions for the topic.
   *
   * @public
   */
  CustomInstructions?: CustomInstructions | undefined;
}

/**
 * @public
 */
export interface UpdateTopicResponse {
  /**
   * The ID of the topic that you want to modify. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the topic.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the topic refresh.
   *
   * @public
   */
  RefreshArn?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateTopicPermissionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the topic that you want to update the permissions for.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the topic that you want to modify. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId: string | undefined;

  /**
   * The resource permissions that you want to grant to the topic.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * The resource permissions that you want to revoke from the topic.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateTopicPermissionsResponse {
  /**
   * The ID of the topic that you want to modify. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the topic.
   *
   * @public
   */
  TopicArn?: string | undefined;

  /**
   * A list of resource permissions on the topic.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTopicPermissionsV2Request {
  /**
   * The ID of the Amazon Web Services account that contains the topic that you want to update the permissions for.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the topic that you want to modify. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId: string | undefined;

  /**
   * The resource permissions that you want to grant to the topic.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * The resource permissions that you want to revoke from the topic.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateTopicPermissionsV2Response {
  /**
   * The ID of the topic that you want to modify. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the topic.
   *
   * @public
   */
  TopicArn?: string | undefined;

  /**
   * A list of resource permissions on the topic.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTopicRefreshScheduleRequest {
  /**
   * The ID of the Amazon Web Services account that contains the topic whose refresh schedule you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the topic that you want to modify. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId: string | undefined;

  /**
   * The ID of the dataset.
   *
   * @public
   */
  DatasetId: string | undefined;

  /**
   * The definition of a refresh schedule.
   *
   * @public
   */
  RefreshSchedule: TopicRefreshSchedule | undefined;
}

/**
 * @public
 */
export interface UpdateTopicRefreshScheduleResponse {
  /**
   * The ID of the topic that you want to modify. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the topic.
   *
   * @public
   */
  TopicArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the dataset.
   *
   * @public
   */
  DatasetArn?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTopicV2Request {
  /**
   * The ID of the Amazon Web Services account that contains the topic that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the topic that you want to modify. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId: string | undefined;

  /**
   * The definition of the topic that you want to update.
   *
   * @public
   */
  Topic: TopicV2Details | undefined;

  /**
   * Instructions that provide additional guidance and context for response generation.
   *
   * @public
   */
  CustomInstructions?: CustomInstructions | undefined;

  /**
   * The publish option for the topic that you want to update.
   *
   * @public
   */
  PublishOption?: TopicV2PublishOption | undefined;
}

/**
 * @public
 */
export interface UpdateTopicV2Response {
  /**
   * The Amazon Resource Name (ARN) of the topic.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the topic that you want to modify. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateUserRequest {
  /**
   * The Amazon Quick Sight user name that you want to update.
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The ID for the Amazon Web Services account that the user is in. Currently, you use the ID for the Amazon Web Services account that
   * contains your Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace. Currently, you should set this to `default`.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The email address of the user that you want to update.
   *
   * @public
   */
  Email: string | undefined;

  /**
   * The Amazon Quick Sight role of the user. The role can be one of the following default security cohorts:
   *
   * - `READER`: A user who has read-only access to dashboards.
   * - `AUTHOR`: A user who can create data sources, datasets, analyses, and dashboards.
   * - `ADMIN`: A user who is an author, who can also manage Amazon Quick Sight settings.
   * - `READER_PRO`: Reader Pro adds Generative BI capabilities to the Reader role. Reader Pros have access to Amazon Q in Quick Sight, can
   *   build stories with Amazon Q, and can generate executive summaries from dashboards.
   * - `AUTHOR_PRO`: Author Pro adds Generative BI capabilities to the Author role. Author Pros can author dashboards with natural language
   *   with Amazon Q, build stories with Amazon Q, create Topics for Q&A, and generate executive summaries from dashboards.
   * - `ADMIN_PRO`: Admin Pros are Author Pros who can also manage Amazon Quick Sight administrative settings. Admin Pro users are billed at
   *   Author Pro pricing.
   *
   * The name of the Quick Sight role is invisible to the user except for the console screens dealing with permissions.
   *
   * @public
   */
  Role: UserRole | undefined;

  /**
   * (Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions
   * allows you to control a user's access by restricting access the following operations:
   *
   * - Create and update data sources
   * - Create and update datasets
   * - Create and update email reports
   * - Subscribe to email reports
   *
   * A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom
   * permission sets by using the Quick Sight console. Then, you use the `RegisterUser` API operation to assign the named set of permissions
   * to a Quick Sight user.
   *
   * Quick Sight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by
   * assigning Quick Sight users to one of the default security cohorts in Quick Sight (admin, author, reader).
   *
   * This feature is available only to Quick Sight Enterprise edition subscriptions.
   *
   * @public
   */
  CustomPermissionsName?: string | undefined;

  /**
   * A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to
   * the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other
   * value.
   *
   * @public
   */
  UnapplyCustomPermissions?: boolean | undefined;

  /**
   * The type of supported external login provider that provides identity to let a user federate into Quick Sight with an associated
   * Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.
   *
   * - `COGNITO`: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the `COGNITO` provider type, don’t use
   *   the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.
   * - `CUSTOM_OIDC`: Custom OpenID Connect (OIDC) provider. When choosing `CUSTOM_OIDC` type, use the `CustomFederationProviderUrl`
   *   parameter to provide the custom OIDC provider URL.
   * - `NONE`: This clears all the previously saved external login information for a user. Use the `DescribeUser` API operation to check the
   *   external login information.
   *
   * @public
   */
  ExternalLoginFederationProviderType?: string | undefined;

  /**
   * The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Quick Sight with an associated
   * Identity and Access Management(IAM) role. This parameter should only be used when `ExternalLoginFederationProviderType` parameter is
   * set to `CUSTOM_OIDC`.
   *
   * @public
   */
  CustomFederationProviderUrl?: string | undefined;

  /**
   * The identity ID for a user in the external login provider.
   *
   * @public
   */
  ExternalLoginId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateUserResponse {
  /**
   * The Amazon Quick Sight user.
   *
   * @public
   */
  User?: User | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateUserCustomPermissionRequest {
  /**
   * The username of the user that you want to update custom permissions for.
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The ID of the Amazon Web Services account that contains the custom permission configuration that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace that the user belongs to.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The name of the custom permissions that you want to update.
   *
   * @public
   */
  CustomPermissionsName: string | undefined;
}

/**
 * @public
 */
export interface UpdateUserCustomPermissionResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateVPCConnectionRequest {
  /**
   * The Amazon Web Services account ID of the account that contains the VPC connection that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the VPC connection that you're updating. This ID is a unique identifier for each Amazon Web Services Region in an Amazon Web
   * Services account.
   *
   * @public
   */
  VPCConnectionId: string | undefined;

  /**
   * The display name for the VPC connection.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A list of subnet IDs for the VPC connection.
   *
   * @public
   */
  SubnetIds: string[] | undefined;

  /**
   * A list of security group IDs for the VPC connection.
   *
   * @public
   */
  SecurityGroupIds: string[] | undefined;

  /**
   * A list of IP addresses of DNS resolver endpoints for the VPC connection.
   *
   * @public
   */
  DnsResolvers?: string[] | undefined;

  /**
   * An IAM role associated with the VPC connection.
   *
   * @public
   */
  RoleArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateVPCConnectionResponse {
  /**
   * The Amazon Resource Name (ARN) of the VPC connection.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the VPC connection that you are updating. This ID is a unique identifier for each Amazon Web Services Region in anAmazon Web
   * Services account.
   *
   * @public
   */
  VPCConnectionId?: string | undefined;

  /**
   * The update status of the VPC connection's last update.
   *
   * @public
   */
  UpdateStatus?: VPCConnectionResourceStatus | undefined;

  /**
   * The availability status of the VPC connection.
   *
   * @public
   */
  AvailabilityStatus?: VPCConnectionAvailabilityStatus | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * A node in the selection tree of a `HierarchyFilter`. Each node records the values that are selected at one level of the hierarchy.
 * Nodes nest through `Children` to record selections at deeper levels.
 *
 * The tree cannot be deeper than the number of levels declared in `HierarchyLevels`. A tree can be a maximum of 5 levels deep, and a node
 * can have a maximum of 1,000 children.
 *
 * @public
 */
export interface HierarchyFilterNode {
  /**
   * The column that this node selects values from. This column must match the column of the corresponding level in
   * `HierarchyFilter$HierarchyLevels`. The node at depth 1 must match the first level, the node at depth 2 must match the second level, and
   * so on.
   *
   * @public
   */
  Column: ColumnIdentifier | undefined;

  /**
   * The value in the parent node's `HierarchyValues` that this node belongs to. When a parent selects several values, each of its children
   * repeats one of them here to identify which branch of the hierarchy that child describes.
   *
   * Omit this attribute on the root node of `HierarchyTree`, which has no parent.
   *
   * @public
   */
  ParentValue?: string | undefined;

  /**
   * The values that are selected at this level of the hierarchy. You can specify a maximum of 2,000 values per node.
   *
   * @public
   */
  HierarchyValues?: string[] | undefined;

  /**
   * The nodes that record the selections at the next level of the hierarchy. You can specify a maximum of 1,000 children per node.
   *
   * @public
   */
  Children?: HierarchyFilterNode[] | undefined;
}

/**
 * The definition for a `TopicVisual`.
 *
 * @public
 */
export interface TopicVisual {
  /**
   * The visual ID for the `TopicVisual`.
   *
   * @public
   */
  VisualId?: string | undefined;

  /**
   * The role for the `TopicVisual`.
   *
   * @public
   */
  Role?: VisualRole | undefined;

  /**
   * The ir for the `TopicVisual`.
   *
   * @public
   */
  Ir?: TopicIR | undefined;

  /**
   * The supporting visuals for the `TopicVisual`.
   *
   * @public
   */
  SupportingVisuals?: TopicVisual[] | undefined;
}

/**
 * The definition for a `CreateTopicReviewedAnswer`.
 *
 * @public
 */
export interface CreateTopicReviewedAnswer {
  /**
   * The answer ID for the `CreateTopicReviewedAnswer`.
   *
   * @public
   */
  AnswerId: string | undefined;

  /**
   * The Dataset arn for the `CreateTopicReviewedAnswer`.
   *
   * @public
   */
  DatasetArn: string | undefined;

  /**
   * The Question to be created.
   *
   * @public
   */
  Question: string | undefined;

  /**
   * The Mir for the `CreateTopicReviewedAnswer`.
   *
   * @public
   */
  Mir?: TopicIR | undefined;

  /**
   * The `PrimaryVisual` for the `CreateTopicReviewedAnswer`.
   *
   * @public
   */
  PrimaryVisual?: TopicVisual | undefined;

  /**
   * The template for the `CreateTopicReviewedAnswer`.
   *
   * @public
   */
  Template?: TopicTemplate | undefined;
}

/**
 * A `HierarchyFilter` filters data by drilling down through an ordered list of columns. Each level in the list narrows the data by one
 * column, and the selected values at each level determine which values are available at the next.
 *
 * @public
 */
export interface HierarchyFilter {
  /**
   * An identifier that uniquely identifies a filter within a dashboard, analysis, or template.
   *
   * @public
   */
  FilterId: string | undefined;

  /**
   * The column that anchors the filter. This column determines the dataset that the whole filter applies to, so every column in
   * `HierarchyLevels` and in `HierarchyTree` must belong to the same dataset.
   *
   * @public
   */
  Column: ColumnIdentifier | undefined;

  /**
   * The ordered list of columns that defines the drill-down path of the filter. The first level is the top of the hierarchy. You can
   * specify a maximum of 5 levels.
   *
   * @public
   */
  HierarchyLevels: HierarchyFilterLevel[] | undefined;

  /**
   * The tree of selected values for the filter. Each node records the values that are selected at one level of the hierarchy, and its
   * children record the selections beneath those values. Omit this attribute to define the drill-down path without restricting any values.
   *
   * @public
   */
  HierarchyTree?: HierarchyFilterNode | undefined;

  /**
   * This option determines how null values should be treated when filtering data.
   *
   * - `ALL_VALUES`: Include null values in filtered results.
   * - `NULLS_ONLY`: Only include null values in filtered results.
   * - `NON_NULLS_ONLY`: Exclude null values from filtered results.
   *
   * @public
   */
  NullOption: FilterNullOption | undefined;

  /**
   * Determines whether the values selected in `HierarchyTree` are kept or removed. Choose one of the following options:
   *
   * - `INCLUDE`: Keep only the selected values.
   * - `EXCLUDE`: Remove the selected values.
   *
   * @public
   */
  MatchOperator: HierarchyFilterMatchOperator | undefined;

  /**
   * The default configurations for the associated controls. This applies only for filters that are scoped to multiple sheets.
   *
   * @public
   */
  DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration | undefined;
}

/**
 * The deinition for a `TopicReviewedAnswer`.
 *
 * @public
 */
export interface TopicReviewedAnswer {
  /**
   * The Amazon Resource Name (ARN) of the reviewed answer.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The answer ID of the reviewed answer.
   *
   * @public
   */
  AnswerId: string | undefined;

  /**
   * The Dataset ARN for the `TopicReviewedAnswer`.
   *
   * @public
   */
  DatasetArn: string | undefined;

  /**
   * The question for the `TopicReviewedAnswer`.
   *
   * @public
   */
  Question: string | undefined;

  /**
   * The mir for the `TopicReviewedAnswer`.
   *
   * @public
   */
  Mir?: TopicIR | undefined;

  /**
   * The primary visual for the `TopicReviewedAnswer`.
   *
   * @public
   */
  PrimaryVisual?: TopicVisual | undefined;

  /**
   * The template for the `TopicReviewedAnswer`.
   *
   * @public
   */
  Template?: TopicTemplate | undefined;
}

/**
 * With a `Filter`, you can remove portions of data from a particular visual or view.
 *
 * This is a union type structure. For this structure to be valid, only one of the attributes can be defined.
 *
 * @public
 */
export interface Filter {
  /**
   * A `CategoryFilter` filters text values.
   *
   * For more information, see [Adding text filters](https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html) in
   * the *Amazon Quick Suite User Guide*.
   *
   * @public
   */
  CategoryFilter?: CategoryFilter | undefined;

  /**
   * A `NumericRangeFilter` filters numeric values that are either inside or outside a given numeric range.
   *
   * @public
   */
  NumericRangeFilter?: NumericRangeFilter | undefined;

  /**
   * A `NumericEqualityFilter` filters numeric values that equal or do not equal a given numeric value.
   *
   * @public
   */
  NumericEqualityFilter?: NumericEqualityFilter | undefined;

  /**
   * A `TimeEqualityFilter` filters date-time values that equal or do not equal a given date/time value.
   *
   * @public
   */
  TimeEqualityFilter?: TimeEqualityFilter | undefined;

  /**
   * A `TimeRangeFilter` filters date-time values that are either inside or outside a given date/time range.
   *
   * @public
   */
  TimeRangeFilter?: TimeRangeFilter | undefined;

  /**
   * A `RelativeDatesFilter` filters date values that are relative to a given date.
   *
   * @public
   */
  RelativeDatesFilter?: RelativeDatesFilter | undefined;

  /**
   * A `TopBottomFilter` filters data to the top or bottom values for a given column.
   *
   * @public
   */
  TopBottomFilter?: TopBottomFilter | undefined;

  /**
   * A `NestedFilter` filters data with a subset of data that is defined by the nested inner filter.
   *
   * @public
   */
  NestedFilter?: NestedFilter | undefined;

  /**
   * A `HierarchyFilter` filters data by drilling down through an ordered list of columns. Each level in the list narrows the data by one
   * column, and the selected values at each level determine which values are available at the next.
   *
   * @public
   */
  HierarchyFilter?: HierarchyFilter | undefined;
}

/**
 * @public
 */
export interface BatchCreateTopicReviewedAnswerRequest {
  /**
   * The ID of the Amazon Web Services account that you want to create a reviewed answer in.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the topic reviewed answer that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web
   * Services account.
   *
   * @public
   */
  TopicId: string | undefined;

  /**
   * The definition of the Answers to be created.
   *
   * @public
   */
  Answers: CreateTopicReviewedAnswer[] | undefined;
}

/**
 * @public
 */
export interface ListTopicReviewedAnswersResponse {
  /**
   * The ID for the topic that contains the reviewed answer that you want to list. This ID is unique per Amazon Web Services Region for each
   * Amazon Web Services account.
   *
   * @public
   */
  TopicId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the topic.
   *
   * @public
   */
  TopicArn?: string | undefined;

  /**
   * The definition of all Answers in the topic.
   *
   * @public
   */
  Answers?: TopicReviewedAnswer[] | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * A grouping of individual filters. Filter groups are applied to the same group of visuals.
 *
 * For more information, see [Adding filter conditions (group filters) with AND and OR
 * operators](https://docs.aws.amazon.com/quicksight/latest/user/add-a-compound-filter.html) in the *Amazon Quick Suite User Guide*.
 *
 * @public
 */
export interface FilterGroup {
  /**
   * The value that uniquely identifies a `FilterGroup` within a dashboard, template, or analysis.
   *
   * @public
   */
  FilterGroupId: string | undefined;

  /**
   * The list of filters that are present in a `FilterGroup`.
   *
   * @public
   */
  Filters: Filter[] | undefined;

  /**
   * The configuration that specifies what scope to apply to a `FilterGroup`.
   *
   * This is a union type structure. For this structure to be valid, only one of the attributes can be defined.
   *
   * @public
   */
  ScopeConfiguration: FilterScopeConfiguration | undefined;

  /**
   * The status of the `FilterGroup`.
   *
   * @public
   */
  Status?: WidgetStatus | undefined;

  /**
   * The filter new feature which can apply filter group to all data sets. Choose one of the following options:
   *
   * - `ALL_DATASETS`
   * - `SINGLE_DATASET`
   *
   * @public
   */
  CrossDataset: CrossDatasetTypes | undefined;
}

/**
 * The definition of an analysis.
 *
 * @public
 */
export interface AnalysisDefinition {
  /**
   * An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout
   * analysis sub-structures.
   *
   * @public
   */
  DataSetIdentifierDeclarations: DataSetIdentifierDeclaration[] | undefined;

  /**
   * An array of topic identifier declarations. This mapping allows the usage of topic identifiers instead of topic ARNs throughout analysis
   * sub-structures.
   *
   * @public
   */
  TopicIdentifierDeclarations?: TopicIdentifierDeclaration[] | undefined;

  /**
   * An array of sheet definitions for an analysis. Each `SheetDefinition` provides detailed information about a sheet within this analysis.
   *
   * @public
   */
  Sheets?: SheetDefinition[] | undefined;

  /**
   * An array of tooltip sheet definitions for an analysis. Each `TooltipSheetDefinition` provides detailed information about a tooltip
   * sheet within this analysis.
   *
   * @public
   */
  TooltipSheets?: TooltipSheetDefinition[] | undefined;

  /**
   * An array of calculated field definitions for the analysis.
   *
   * @public
   */
  CalculatedFields?: CalculatedField[] | undefined;

  /**
   * An array of parameter declarations for an analysis.
   *
   * Parameters are named variables that can transfer a value for use by an action or an object.
   *
   * For more information, see [Parameters in Amazon Quick
   * Sight](https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html) in the *Amazon Quick Suite User Guide*.
   *
   * @public
   */
  ParameterDeclarations?: ParameterDeclaration[] | undefined;

  /**
   * Filter definitions for an analysis.
   *
   * For more information, see [Filtering Data in Amazon Quick
   * Sight](https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html) in the *Amazon Quick Suite User Guide*.
   *
   * @public
   */
  FilterGroups?: FilterGroup[] | undefined;

  /**
   * An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used
   * throughout an analysis.
   *
   * @public
   */
  ColumnConfigurations?: ColumnConfiguration[] | undefined;

  /**
   * The configuration for default analysis settings.
   *
   * @public
   */
  AnalysisDefaults?: AnalysisDefaults | undefined;

  /**
   * An array of option definitions for an analysis.
   *
   * @public
   */
  Options?: AssetOptions | undefined;

  /**
   * A structure that describes the query execution options.
   *
   * @public
   */
  QueryExecutionOptions?: QueryExecutionOptions | undefined;

  /**
   * The static files for the definition.
   *
   * @public
   */
  StaticFiles?: StaticFile[] | undefined;
}

/**
 * The contents of a dashboard.
 *
 * @public
 */
export interface DashboardVersionDefinition {
  /**
   * An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names
   * (ARNs) throughout the dashboard's sub-structures.
   *
   * @public
   */
  DataSetIdentifierDeclarations: DataSetIdentifierDeclaration[] | undefined;

  /**
   * An array of topic identifier declarations. With this mapping, you can use topic identifiers instead of topic Amazon Resource Names
   * (ARNs) throughout the dashboard's sub-structures.
   *
   * @public
   */
  TopicIdentifierDeclarations?: TopicIdentifierDeclaration[] | undefined;

  /**
   * An array of sheet definitions for a dashboard.
   *
   * @public
   */
  Sheets?: SheetDefinition[] | undefined;

  /**
   * An array of tooltip sheet definitions for a dashboard.
   *
   * @public
   */
  TooltipSheets?: TooltipSheetDefinition[] | undefined;

  /**
   * An array of calculated field definitions for the dashboard.
   *
   * @public
   */
  CalculatedFields?: CalculatedField[] | undefined;

  /**
   * The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.
   *
   * For more information, see [Parameters in Amazon Quick
   * Sight](https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html) in the *Amazon Quick Suite User Guide*.
   *
   * @public
   */
  ParameterDeclarations?: ParameterDeclaration[] | undefined;

  /**
   * The filter definitions for a dashboard.
   *
   * For more information, see [Filtering Data in Amazon Quick
   * Sight](https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html) in the *Amazon Quick Suite User Guide*.
   *
   * @public
   */
  FilterGroups?: FilterGroup[] | undefined;

  /**
   * An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is
   * used throughout a dashboard.
   *
   * @public
   */
  ColumnConfigurations?: ColumnConfiguration[] | undefined;

  /**
   * The configuration for default analysis settings.
   *
   * @public
   */
  AnalysisDefaults?: AnalysisDefaults | undefined;

  /**
   * An array of option definitions for a dashboard.
   *
   * @public
   */
  Options?: AssetOptions | undefined;

  /**
   * The static files for the definition.
   *
   * @public
   */
  StaticFiles?: StaticFile[] | undefined;
}

/**
 * The detailed definition of a template.
 *
 * @public
 */
export interface TemplateVersionDefinition {
  /**
   * An array of dataset configurations. These configurations define the required columns for each dataset used within a template.
   *
   * @public
   */
  DataSetConfigurations: DataSetConfiguration[] | undefined;

  /**
   * An array of topic configurations. These configurations define the required columns for each topic used within a template.
   *
   * @public
   */
  TopicConfigurations?: TopicConfiguration[] | undefined;

  /**
   * An array of sheet definitions for a template.
   *
   * @public
   */
  Sheets?: SheetDefinition[] | undefined;

  /**
   * An array of tooltip sheet definitions for a template.
   *
   * @public
   */
  TooltipSheets?: TooltipSheetDefinition[] | undefined;

  /**
   * An array of calculated field definitions for the template.
   *
   * @public
   */
  CalculatedFields?: CalculatedField[] | undefined;

  /**
   * An array of parameter declarations for a template.
   *
   * *Parameters* are named variables that can transfer a value for use by an action or an object.
   *
   * For more information, see [Parameters in Amazon Quick
   * Sight](https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html) in the *Amazon Quick Suite User Guide*.
   *
   * @public
   */
  ParameterDeclarations?: ParameterDeclaration[] | undefined;

  /**
   * Filter definitions for a template.
   *
   * For more information, see [Filtering Data](https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html) in
   * the *Amazon Quick Suite User Guide*.
   *
   * @public
   */
  FilterGroups?: FilterGroup[] | undefined;

  /**
   * An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used
   * throughout a template.
   *
   * @public
   */
  ColumnConfigurations?: ColumnConfiguration[] | undefined;

  /**
   * The configuration for default analysis settings.
   *
   * @public
   */
  AnalysisDefaults?: AnalysisDefaults | undefined;

  /**
   * An array of option definitions for a template.
   *
   * @public
   */
  Options?: AssetOptions | undefined;

  /**
   * A structure that describes the query execution options.
   *
   * @public
   */
  QueryExecutionOptions?: QueryExecutionOptions | undefined;

  /**
   * The static files for the definition.
   *
   * @public
   */
  StaticFiles?: StaticFile[] | undefined;
}

/**
 * @public
 */
export interface CreateAnalysisRequest {
  /**
   * The ID of the Amazon Web Services account where you are creating an analysis.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the analysis that you're creating. This ID displays in the URL of the analysis.
   *
   * @public
   */
  AnalysisId: string | undefined;

  /**
   * A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon Quick Sight console.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept
   * multiple values.
   *
   * @public
   */
  Parameters?: _Parameters | undefined;

  /**
   * A structure that describes the principals and the resource-level permissions on an analysis. You can use the `Permissions` structure to
   * grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon
   * Resource Name (ARN).
   *
   * To specify no permissions, omit `Permissions`.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * A source entity to use for the analysis that you're creating. This metadata structure contains details that describe a source template
   * and one or more datasets or topics.
   *
   * Either a `SourceEntity` or a `Definition` must be provided in order for the request to be valid.
   *
   * @public
   */
  SourceEntity?: AnalysisSourceEntity | undefined;

  /**
   * The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon Quick Sight console, make sure that
   * you have access to it.
   *
   * @public
   */
  ThemeArn?: string | undefined;

  /**
   * Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The definition of an analysis.
   *
   * A definition is the data model of all features in a Dashboard, Template, or Analysis.
   *
   * Either a `SourceEntity` or a `Definition` must be provided in order for the request to be valid.
   *
   * @public
   */
  Definition?: AnalysisDefinition | undefined;

  /**
   * The option to relax the validation needed to create an analysis with definition objects. This skips the validation step for specific
   * errors.
   *
   * @public
   */
  ValidationStrategy?: ValidationStrategy | undefined;

  /**
   * When you create the analysis, Amazon Quick Sight adds the analysis to these folders.
   *
   * @public
   */
  FolderArns?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateDashboardRequest {
  /**
   * The ID of the Amazon Web Services account where you want to create the dashboard.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the dashboard, also added to the IAM policy.
   *
   * @public
   */
  DashboardId: string | undefined;

  /**
   * The display name of the dashboard.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The parameters for the creation of the dashboard, which you want to use to override the default settings. A dashboard can have any type
   * of parameters, and some parameters might accept multiple values.
   *
   * @public
   */
  Parameters?: _Parameters | undefined;

  /**
   * A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of
   * IAM action information for each principal ARN.
   *
   * To specify no permissions, omit the permissions list.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The entity that you are using as a source when you create the dashboard. In `SourceEntity`, you specify the type of object you're using
   * as source. You can only create a dashboard from a template, so you use a `SourceTemplate` entity. If you need to create a dashboard
   * from an analysis, first convert the analysis to a template by using the `CreateTemplate` API operation. For `SourceTemplate`, specify
   * the Amazon Resource Name (ARN) of the source template. The `SourceTemplate`ARN can contain any Amazon Web Services account and any
   * Amazon Quick Sight-supported Amazon Web Services Region.
   *
   * Use the `DataSetReferences` entity within `SourceTemplate` to list the replacement datasets for the placeholders listed in the
   * original. The schema in each dataset must match its placeholder. Use the `TopicReferences` entity to list the replacement topics for
   * the topic placeholders listed in the original. The schema in each topic must match its placeholder.
   *
   * Either a `SourceEntity` or a `Definition` must be provided in order for the request to be valid.
   *
   * @public
   */
  SourceEntity?: DashboardSourceEntity | undefined;

  /**
   * Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A description for the first version of the dashboard being created.
   *
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * Options for publishing the dashboard when you create it:
   *
   * - `AvailabilityStatus` for `AdHocFilteringOption` - This status can be either `ENABLED` or `DISABLED`. When this is set to `DISABLED`,
   *   Amazon Quick Sight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This
   *   option is `ENABLED` by default.
   * - `AvailabilityStatus` for `ExportToCSVOption` - This status can be either `ENABLED` or `DISABLED`. The visual option to export data to
   *   .CSV format isn't enabled when this is set to `DISABLED`. This option is `ENABLED` by default.
   * - `VisibilityState` for `SheetControlsOption` - This visibility state can be either `COLLAPSED` or `EXPANDED`. This option is
   *   `COLLAPSED` by default.
   * - `AvailabilityStatus` for `QuickSuiteActionsOption` - This status can be either `ENABLED` or `DISABLED`. Features related to Actions
   *   in Amazon Quick Suite on dashboards are disabled when this is set to `DISABLED`. This option is `DISABLED` by default.
   * - `AvailabilityStatus` for `ExecutiveSummaryOption` - This status can be either `ENABLED` or `DISABLED`. The option to build an
   *   executive summary is disabled when this is set to `DISABLED`. This option is `ENABLED` by default.
   * - `AvailabilityStatus` for `DataStoriesSharingOption` - This status can be either `ENABLED` or `DISABLED`. The option to share a data
   *   story is disabled when this is set to `DISABLED`. This option is `ENABLED` by default.
   *
   * @public
   */
  DashboardPublishOptions?: DashboardPublishOptions | undefined;

  /**
   * The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the
   * value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the
   * dashboard.
   *
   * @public
   */
  ThemeArn?: string | undefined;

  /**
   * The definition of a dashboard.
   *
   * A definition is the data model of all features in a Dashboard, Template, or Analysis.
   *
   * Either a `SourceEntity` or a `Definition` must be provided in order for the request to be valid.
   *
   * @public
   */
  Definition?: DashboardVersionDefinition | undefined;

  /**
   * The option to relax the validation needed to create a dashboard with definition objects. This option skips the validation step for
   * specific errors.
   *
   * @public
   */
  ValidationStrategy?: ValidationStrategy | undefined;

  /**
   * When you create the dashboard, Amazon Quick Sight adds the dashboard to these folders.
   *
   * @public
   */
  FolderArns?: string[] | undefined;

  /**
   * A structure that contains the permissions of a shareable link to the dashboard.
   *
   * @public
   */
  LinkSharingConfiguration?: LinkSharingConfiguration | undefined;

  /**
   * A list of analysis Amazon Resource Names (ARNs) to be linked to the dashboard.
   *
   * @public
   */
  LinkEntities?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateTemplateRequest {
  /**
   * The ID for the Amazon Web Services account that the group is in. You use the ID for the Amazon Web Services account that contains your
   * Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * An ID for the template that you want to create. This template is unique per Amazon Web Services Region; in each Amazon Web Services
   * account.
   *
   * @public
   */
  TemplateId: string | undefined;

  /**
   * A display name for the template.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * A list of resource permissions to be set on the template.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The entity that you are using as a source when you create the template. In `SourceEntity`, you specify the type of object you're using
   * as source: `SourceTemplate` for a template or `SourceAnalysis` for an analysis. Both of these require an Amazon Resource Name (ARN).
   * For `SourceTemplate`, specify the ARN of the source template. For `SourceAnalysis`, specify the ARN of the source analysis. The
   * `SourceTemplate` ARN can contain any Amazon Web Services account and any Quick Sight-supported Amazon Web Services Region.
   *
   * Use the `DataSetReferences` entity within `SourceTemplate` or `SourceAnalysis` to list the replacement datasets for the placeholders
   * listed in the original. The schema in each dataset must match its placeholder. Use the `TopicReferences` entity to list the replacement
   * topics for the topic placeholders listed in the original. The schema in each topic must match its placeholder.
   *
   * Either a `SourceEntity` or a `Definition` must be provided in order for the request to be valid.
   *
   * @public
   */
  SourceEntity?: TemplateSourceEntity | undefined;

  /**
   * Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A description of the current template version being created. This API operation creates the first version of the template. Every time
   * `UpdateTemplate` is called, a new version is created. Each version of the template maintains a description of the version in the
   * `VersionDescription` field.
   *
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * The definition of a template.
   *
   * A definition is the data model of all features in a Dashboard, Template, or Analysis.
   *
   * Either a `SourceEntity` or a `Definition` must be provided in order for the request to be valid.
   *
   * @public
   */
  Definition?: TemplateVersionDefinition | undefined;

  /**
   * TThe option to relax the validation needed to create a template with definition objects. This skips the validation step for specific
   * errors.
   *
   * @public
   */
  ValidationStrategy?: ValidationStrategy | undefined;
}

/**
 * @public
 */
export interface DescribeAnalysisDefinitionResponse {
  /**
   * The ID of the analysis described.
   *
   * @public
   */
  AnalysisId?: string | undefined;

  /**
   * The descriptive name of the analysis.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Errors associated with the analysis.
   *
   * @public
   */
  Errors?: AnalysisError[] | undefined;

  /**
   * Status associated with the analysis.
   *
   * - `CREATION_IN_PROGRESS`
   * - `CREATION_SUCCESSFUL`
   * - `CREATION_FAILED`
   * - `UPDATE_IN_PROGRESS`
   * - `UPDATE_SUCCESSFUL`
   * - `UPDATE_FAILED`
   * - `DELETED`
   *
   * @public
   */
  ResourceStatus?: ResourceStatus | undefined;

  /**
   * The ARN of the theme of the analysis.
   *
   * @public
   */
  ThemeArn?: string | undefined;

  /**
   * The definition of an analysis.
   *
   * A definition is the data model of all features in a Dashboard, Template, or Analysis.
   *
   * @public
   */
  Definition?: AnalysisDefinition | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface DescribeDashboardDefinitionResponse {
  /**
   * The ID of the dashboard described.
   *
   * @public
   */
  DashboardId?: string | undefined;

  /**
   * Errors associated with this dashboard version.
   *
   * @public
   */
  Errors?: DashboardError[] | undefined;

  /**
   * The display name of the dashboard.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Status associated with the dashboard version.
   *
   * - `CREATION_IN_PROGRESS`
   * - `CREATION_SUCCESSFUL`
   * - `CREATION_FAILED`
   * - `UPDATE_IN_PROGRESS`
   * - `UPDATE_SUCCESSFUL`
   * - `UPDATE_FAILED`
   * - `DELETED`
   *
   * @public
   */
  ResourceStatus?: ResourceStatus | undefined;

  /**
   * The ARN of the theme of the dashboard.
   *
   * @public
   */
  ThemeArn?: string | undefined;

  /**
   * The definition of a dashboard.
   *
   * A definition is the data model of all features in a Dashboard, Template, or Analysis.
   *
   * @public
   */
  Definition?: DashboardVersionDefinition | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * Options for publishing the dashboard:
   *
   * - `AvailabilityStatus` for `AdHocFilteringOption` - This status can be either `ENABLED` or `DISABLED`. When this is set to `DISABLED`,
   *   Amazon Quick Sight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This
   *   option is `ENABLED` by default.
   * - `AvailabilityStatus` for `ExportToCSVOption` - This status can be either `ENABLED` or `DISABLED`. The visual option to export data to
   *   .CSV format isn't enabled when this is set to `DISABLED`. This option is `ENABLED` by default.
   * - `VisibilityState` for `SheetControlsOption` - This visibility state can be either `COLLAPSED` or `EXPANDED`. This option is
   *   `COLLAPSED` by default.
   * - `AvailabilityStatus` for `QuickSuiteActionsOption` - This status can be either `ENABLED` or `DISABLED`. Features related to Actions
   *   in Amazon Quick Suite on dashboards are disabled when this is set to `DISABLED`. This option is `DISABLED` by default.
   * - `AvailabilityStatus` for `ExecutiveSummaryOption` - This status can be either `ENABLED` or `DISABLED`. The option to build an
   *   executive summary is disabled when this is set to `DISABLED`. This option is `ENABLED` by default.
   * - `AvailabilityStatus` for `DataStoriesSharingOption` - This status can be either `ENABLED` or `DISABLED`. The option to share a data
   *   story is disabled when this is set to `DISABLED`. This option is `ENABLED` by default.
   *
   * @public
   */
  DashboardPublishOptions?: DashboardPublishOptions | undefined;
}

/**
 * @public
 */
export interface DescribeTemplateDefinitionResponse {
  /**
   * The descriptive name of the template.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The ID of the template described.
   *
   * @public
   */
  TemplateId?: string | undefined;

  /**
   * Errors associated with the template version.
   *
   * @public
   */
  Errors?: TemplateError[] | undefined;

  /**
   * Status associated with the template.
   *
   * - `CREATION_IN_PROGRESS`
   * - `CREATION_SUCCESSFUL`
   * - `CREATION_FAILED`
   * - `UPDATE_IN_PROGRESS`
   * - `UPDATE_SUCCESSFUL`
   * - `UPDATE_FAILED`
   * - `DELETED`
   *
   * @public
   */
  ResourceStatus?: ResourceStatus | undefined;

  /**
   * The ARN of the theme of the template.
   *
   * @public
   */
  ThemeArn?: string | undefined;

  /**
   * The definition of the template.
   *
   * A definition is the data model of all features in a Dashboard, Template, or Analysis.
   *
   * @public
   */
  Definition?: TemplateVersionDefinition | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAnalysisRequest {
  /**
   * The ID of the Amazon Web Services account that contains the analysis that you're updating.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the analysis that you're updating. This ID displays in the URL of the analysis.
   *
   * @public
   */
  AnalysisId: string | undefined;

  /**
   * A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon Quick Sight console.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept
   * multiple values.
   *
   * @public
   */
  Parameters?: _Parameters | undefined;

  /**
   * A source entity to use for the analysis that you're updating. This metadata structure contains details that describe a source template
   * and one or more datasets or topics.
   *
   * @public
   */
  SourceEntity?: AnalysisSourceEntity | undefined;

  /**
   * The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon Quick Sight
   * console, make sure that you have access to it.
   *
   * @public
   */
  ThemeArn?: string | undefined;

  /**
   * The definition of an analysis.
   *
   * A definition is the data model of all features in a Dashboard, Template, or Analysis.
   *
   * @public
   */
  Definition?: AnalysisDefinition | undefined;

  /**
   * The option to relax the validation needed to update an analysis with definition objects. This skips the validation step for specific
   * errors.
   *
   * @public
   */
  ValidationStrategy?: ValidationStrategy | undefined;
}

/**
 * @public
 */
export interface UpdateDashboardRequest {
  /**
   * The ID of the Amazon Web Services account that contains the dashboard that you're updating.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the dashboard.
   *
   * @public
   */
  DashboardId: string | undefined;

  /**
   * The display name of the dashboard.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The entity that you are using as a source when you update the dashboard. In `SourceEntity`, you specify the type of object you're using
   * as source. You can only update a dashboard from a template, so you use a `SourceTemplate` entity. If you need to update a dashboard
   * from an analysis, first convert the analysis to a template by using the `CreateTemplate` API operation. For `SourceTemplate`, specify
   * the Amazon Resource Name (ARN) of the source template. The `SourceTemplate` ARN can contain any Amazon Web Services account and any
   * Amazon Quick Sight-supported Amazon Web Services Region.
   *
   * Use the `DataSetReferences` entity within `SourceTemplate` to list the replacement datasets for the placeholders listed in the
   * original. The schema in each dataset must match its placeholder. Use the `TopicReferences` entity to list the replacement topics for
   * the topic placeholders listed in the original. The schema in each topic must match its placeholder.
   *
   * @public
   */
  SourceEntity?: DashboardSourceEntity | undefined;

  /**
   * A structure that contains the parameters of the dashboard. These are parameter overrides for a dashboard. A dashboard can have any type
   * of parameters, and some parameters might accept multiple values.
   *
   * @public
   */
  Parameters?: _Parameters | undefined;

  /**
   * A description for the first version of the dashboard being created.
   *
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * Options for publishing the dashboard when you create it:
   *
   * - `AvailabilityStatus` for `AdHocFilteringOption` - This status can be either `ENABLED` or `DISABLED`. When this is set to `DISABLED`,
   *   Amazon Quick Sight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This
   *   option is `ENABLED` by default.
   * - `AvailabilityStatus` for `ExportToCSVOption` - This status can be either `ENABLED` or `DISABLED`. The visual option to export data to
   *   .CSV format isn't enabled when this is set to `DISABLED`. This option is `ENABLED` by default.
   * - `VisibilityState` for `SheetControlsOption` - This visibility state can be either `COLLAPSED` or `EXPANDED`. This option is
   *   `COLLAPSED` by default.
   * - `AvailabilityStatus` for `QuickSuiteActionsOption` - This status can be either `ENABLED` or `DISABLED`. Features related to Actions
   *   in Amazon Quick Suite on dashboards are disabled when this is set to `DISABLED`. This option is `DISABLED` by default.
   * - `AvailabilityStatus` for `ExecutiveSummaryOption` - This status can be either `ENABLED` or `DISABLED`. The option to build an
   *   executive summary is disabled when this is set to `DISABLED`. This option is `ENABLED` by default.
   * - `AvailabilityStatus` for `DataStoriesSharingOption` - This status can be either `ENABLED` or `DISABLED`. The option to share a data
   *   story is disabled when this is set to `DISABLED`. This option is `ENABLED` by default.
   *
   * @public
   */
  DashboardPublishOptions?: DashboardPublishOptions | undefined;

  /**
   * The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the
   * value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create
   * the dashboard.
   *
   * @public
   */
  ThemeArn?: string | undefined;

  /**
   * The definition of a dashboard.
   *
   * A definition is the data model of all features in a Dashboard, Template, or Analysis.
   *
   * @public
   */
  Definition?: DashboardVersionDefinition | undefined;

  /**
   * The option to relax the validation needed to update a dashboard with definition objects. This skips the validation step for specific
   * errors.
   *
   * @public
   */
  ValidationStrategy?: ValidationStrategy | undefined;
}

/**
 * @public
 */
export interface UpdateTemplateRequest {
  /**
   * The ID of the Amazon Web Services account that contains the template that you're updating.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the template.
   *
   * @public
   */
  TemplateId: string | undefined;

  /**
   * The entity that you are using as a source when you update the template. In `SourceEntity`, you specify the type of object you're using
   * as source: `SourceTemplate` for a template or `SourceAnalysis` for an analysis. Both of these require an Amazon Resource Name (ARN).
   * For `SourceTemplate`, specify the ARN of the source template. For `SourceAnalysis`, specify the ARN of the source analysis. The
   * `SourceTemplate` ARN can contain any Amazon Web Services account and any Quick Sight-supported Amazon Web Services Region;.
   *
   * Use the `DataSetReferences` entity within `SourceTemplate` or `SourceAnalysis` to list the replacement datasets for the placeholders
   * listed in the original. The schema in each dataset must match its placeholder. Use the `TopicReferences` entity to list the replacement
   * topics for the topic placeholders listed in the original. The schema in each topic must match its placeholder.
   *
   * @public
   */
  SourceEntity?: TemplateSourceEntity | undefined;

  /**
   * A description of the current template version that is being updated. Every time you call `UpdateTemplate`, you create a new version of
   * the template. Each version of the template maintains a description of the version in the `VersionDescription` field.
   *
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * The name for the template.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The definition of a template.
   *
   * A definition is the data model of all features in a Dashboard, Template, or Analysis.
   *
   * @public
   */
  Definition?: TemplateVersionDefinition | undefined;

  /**
   * The option to relax the validation needed to update a template with definition objects. This skips the validation step for specific
   * errors.
   *
   * @public
   */
  ValidationStrategy?: ValidationStrategy | undefined;
}
