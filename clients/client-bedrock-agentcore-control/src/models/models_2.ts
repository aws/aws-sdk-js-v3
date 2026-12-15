// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  AmazonPayEnvironmentType,
  AmazonPayRegionType,
  CoinbaseCdpSecret,
  DescriptorType,
  EnforcementMode,
  FindingType,
  OnlineEvaluationConfigStatus,
  OnlineEvaluationExecutionStatus,
  PaymentConnectorProvisionMode,
  PaymentConnectorStatus,
  PaymentConnectorType,
  PaymentCredentialProviderVendorType,
  PaymentManagerStatus,
  PaymentsAuthorizerType,
  PayPalEnvironmentType,
  PolicyEngineStatus,
  PolicyGenerationStatus,
  PolicyInformationProviderParameterTypeName,
  PolicyStatus,
  PolicyValidationMode,
  RegistryAuthorizerType,
  RegistryRecordCredentialProviderType,
  RegistryRecordOAuthGrantType,
  RegistryRecordStatus,
  RegistryStatus,
  SchemaType,
  SecretSourceType,
  SynchronizationType,
  TargetProtocolType,
  TargetStatus,
} from "./enums";
import type {
  A2aDescriptor,
  AgentSkillsDescriptor,
  AuthorizerConfiguration,
  CertificateConfiguration,
  PrivateEndpoint,
  Secret,
  SecretReference,
  SkillDefinition,
  SkillMdDefinition,
  UpdatedDescription,
  WorkloadIdentityDetails,
} from "./models_0";
import type {
  ApiGatewayTargetConfiguration,
  ApiSchemaConfiguration,
  AuthorizationData,
  ClusteringConfig,
  ConnectorTargetConfiguration,
  CredentialProviderConfiguration,
  DataSourceConfig,
  EvaluatorReference,
  HttpTargetConfiguration,
  InferenceTargetConfiguration,
  Insight,
  KmsConfiguration,
  ManagedResourceDetails,
  McpServerTargetConfiguration,
  MetadataConfiguration,
  OutputConfig,
  Rule,
  S3Configuration,
  UpdatedAuthorizerConfiguration,
} from "./models_1";

/**
 * @public
 */
export interface CreateOnlineEvaluationConfigRequest {
  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p> The name of the online evaluation configuration. Must be unique within your account. </p>
   * @public
   */
  onlineEvaluationConfigName: string | undefined;

  /**
   * <p> The description of the online evaluation configuration that explains its monitoring purpose and scope. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p> The evaluation rule that defines sampling configuration, filters, and session detection settings for the online evaluation. </p>
   * @public
   */
  rule: Rule | undefined;

  /**
   * <p> The data source configuration that specifies CloudWatch log groups and service names to monitor for agent traces. </p>
   * @public
   */
  dataSourceConfig: DataSourceConfig | undefined;

  /**
   * <p> The list of evaluators to apply during online evaluation. Can include both built-in evaluators and custom evaluators created with <code>CreateEvaluator</code>. </p>
   * @public
   */
  evaluators?: EvaluatorReference[] | undefined;

  /**
   * <p>The list of insight types to run against agent sessions.</p>
   * @public
   */
  insights?: Insight[] | undefined;

  /**
   * <p>Configuration for periodic batch evaluation clustering of insight results.</p>
   * @public
   */
  clusteringConfig?: ClusteringConfig | undefined;

  /**
   * <p> The configuration that specifies where evaluation results should be written for monitoring and analysis. </p>
   * @public
   */
  outputConfig?: OutputConfig | undefined;

  /**
   * <p> The Amazon Resource Name (ARN) of the IAM role that grants permissions to read from CloudWatch logs, write evaluation results, and invoke Amazon Bedrock models for evaluation. If the configuration references evaluators encrypted with a customer managed KMS key, this role must also have <code>kms:Decrypt</code> permission on the KMS key. The service validates this permission at configuration creation time. For more information, see <a href="https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations-encryption.html">Encryption at rest for AgentCore Evaluations</a>. </p>
   * @public
   */
  evaluationExecutionRoleArn: string | undefined;

  /**
   * <p> Whether to enable the online evaluation configuration immediately upon creation. If true, evaluation begins automatically. </p>
   * @public
   */
  enableOnCreate: boolean | undefined;

  /**
   * <p>A map of tag keys and values to assign to an AgentCore Online Evaluation Config. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateOnlineEvaluationConfigResponse {
  /**
   * <p> The Amazon Resource Name (ARN) of the created online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigArn: string | undefined;

  /**
   * <p> The unique identifier of the created online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigId: string | undefined;

  /**
   * <p> The timestamp when the online evaluation configuration was created. </p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p> The configuration that specifies where evaluation results should be written for monitoring and analysis. </p>
   * @public
   */
  outputConfig?: OutputConfig | undefined;

  /**
   * <p> The status of the online evaluation configuration. </p>
   * @public
   */
  status: OnlineEvaluationConfigStatus | undefined;

  /**
   * <p> The execution status indicating whether the online evaluation is currently running. </p>
   * @public
   */
  executionStatus: OnlineEvaluationExecutionStatus | undefined;

  /**
   * <p> The reason for failure if the online evaluation configuration creation or execution failed. </p>
   * @public
   */
  failureReason?: string | undefined;
}

/**
 * @public
 */
export interface DeleteOnlineEvaluationConfigRequest {
  /**
   * <p> The unique identifier of the online evaluation configuration to delete. </p>
   * @public
   */
  onlineEvaluationConfigId: string | undefined;
}

/**
 * @public
 */
export interface DeleteOnlineEvaluationConfigResponse {
  /**
   * <p> The Amazon Resource Name (ARN) of the deleted online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigArn: string | undefined;

  /**
   * <p> The unique identifier of the deleted online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigId: string | undefined;

  /**
   * <p> The status of the online evaluation configuration deletion operation. </p>
   * @public
   */
  status: OnlineEvaluationConfigStatus | undefined;
}

/**
 * @public
 */
export interface GetOnlineEvaluationConfigRequest {
  /**
   * <p> The unique identifier of the online evaluation configuration to retrieve. </p>
   * @public
   */
  onlineEvaluationConfigId: string | undefined;
}

/**
 * @public
 */
export interface GetOnlineEvaluationConfigResponse {
  /**
   * <p> The Amazon Resource Name (ARN) of the online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigArn: string | undefined;

  /**
   * <p> The unique identifier of the online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigId: string | undefined;

  /**
   * <p> The name of the online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigName: string | undefined;

  /**
   * <p> The description of the online evaluation configuration. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p> The evaluation rule containing sampling configuration, filters, and session settings. </p>
   * @public
   */
  rule: Rule | undefined;

  /**
   * <p> The data source configuration specifying CloudWatch log groups and service names to monitor. </p>
   * @public
   */
  dataSourceConfig: DataSourceConfig | undefined;

  /**
   * <p> The list of evaluators applied during online evaluation. </p>
   * @public
   */
  evaluators?: EvaluatorReference[] | undefined;

  /**
   * <p>The list of insight types configured for this evaluation.</p>
   * @public
   */
  insights?: Insight[] | undefined;

  /**
   * <p>The clustering configuration for periodic batch evaluation.</p>
   * @public
   */
  clusteringConfig?: ClusteringConfig | undefined;

  /**
   * <p> The output configuration specifying where evaluation results are written. </p>
   * @public
   */
  outputConfig?: OutputConfig | undefined;

  /**
   * <p> The Amazon Resource Name (ARN) of the IAM role used for evaluation execution. </p>
   * @public
   */
  evaluationExecutionRoleArn?: string | undefined;

  /**
   * <p> The status of the online evaluation configuration. </p>
   * @public
   */
  status: OnlineEvaluationConfigStatus | undefined;

  /**
   * <p> The execution status indicating whether the online evaluation is currently running. </p>
   * @public
   */
  executionStatus: OnlineEvaluationExecutionStatus | undefined;

  /**
   * <p> The timestamp when the online evaluation configuration was created. </p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p> The timestamp when the online evaluation configuration was last updated. </p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p> The reason for failure if the online evaluation configuration execution failed. </p>
   * @public
   */
  failureReason?: string | undefined;
}

/**
 * @public
 */
export interface ListOnlineEvaluationConfigsRequest {
  /**
   * <p> The pagination token from a previous request to retrieve the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p> The maximum number of online evaluation configurations to return in a single response. </p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p> The summary information about an online evaluation configuration, including basic metadata and execution status. </p>
 * @public
 */
export interface OnlineEvaluationConfigSummary {
  /**
   * <p> The Amazon Resource Name (ARN) of the online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigArn: string | undefined;

  /**
   * <p> The unique identifier of the online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigId: string | undefined;

  /**
   * <p> The name of the online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigName: string | undefined;

  /**
   * <p> The description of the online evaluation configuration. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p> The status of the online evaluation configuration. </p>
   * @public
   */
  status: OnlineEvaluationConfigStatus | undefined;

  /**
   * <p> The execution status indicating whether the online evaluation is currently running. </p>
   * @public
   */
  executionStatus: OnlineEvaluationExecutionStatus | undefined;

  /**
   * <p> The timestamp when the online evaluation configuration was created. </p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p> The timestamp when the online evaluation configuration was last updated. </p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p> The reason for failure if the online evaluation configuration execution failed. </p>
   * @public
   */
  failureReason?: string | undefined;

  /**
   * <p>The list of insight types configured for this evaluation.</p>
   * @public
   */
  insights?: Insight[] | undefined;

  /**
   * <p>The clustering configuration for periodic batch evaluation.</p>
   * @public
   */
  clusteringConfig?: ClusteringConfig | undefined;
}

/**
 * @public
 */
export interface ListOnlineEvaluationConfigsResponse {
  /**
   * <p> The list of online evaluation configuration summaries containing basic information about each configuration. </p>
   * @public
   */
  onlineEvaluationConfigs: OnlineEvaluationConfigSummary[] | undefined;

  /**
   * <p> The pagination token to use in a subsequent request to retrieve the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateOnlineEvaluationConfigRequest {
  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p> The unique identifier of the online evaluation configuration to update. </p>
   * @public
   */
  onlineEvaluationConfigId: string | undefined;

  /**
   * <p> The updated description of the online evaluation configuration. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p> The updated evaluation rule containing sampling configuration, filters, and session settings. </p>
   * @public
   */
  rule?: Rule | undefined;

  /**
   * <p> The updated data source configuration specifying CloudWatch log groups and service names to monitor. </p>
   * @public
   */
  dataSourceConfig?: DataSourceConfig | undefined;

  /**
   * <p> The updated list of evaluators to apply during online evaluation. </p>
   * @public
   */
  evaluators?: EvaluatorReference[] | undefined;

  /**
   * <p>The updated list of insight types to run against agent sessions.</p>
   * @public
   */
  insights?: Insight[] | undefined;

  /**
   * <p>The updated clustering configuration for periodic batch evaluation.</p>
   * @public
   */
  clusteringConfig?: ClusteringConfig | undefined;

  /**
   * <p> The configuration that specifies where evaluation results should be written for monitoring and analysis. </p>
   * @public
   */
  outputConfig?: OutputConfig | undefined;

  /**
   * <p> The updated Amazon Resource Name (ARN) of the IAM role used for evaluation execution. </p>
   * @public
   */
  evaluationExecutionRoleArn?: string | undefined;

  /**
   * <p> The updated execution status to enable or disable the online evaluation. </p>
   * @public
   */
  executionStatus?: OnlineEvaluationExecutionStatus | undefined;
}

/**
 * @public
 */
export interface UpdateOnlineEvaluationConfigResponse {
  /**
   * <p> The Amazon Resource Name (ARN) of the updated online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigArn: string | undefined;

  /**
   * <p> The unique identifier of the updated online evaluation configuration. </p>
   * @public
   */
  onlineEvaluationConfigId: string | undefined;

  /**
   * <p> The timestamp when the online evaluation configuration was last updated. </p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p> The status of the online evaluation configuration. </p>
   * @public
   */
  status: OnlineEvaluationConfigStatus | undefined;

  /**
   * <p> The execution status indicating whether the online evaluation is currently running. </p>
   * @public
   */
  executionStatus: OnlineEvaluationExecutionStatus | undefined;

  /**
   * <p> The reason for failure if the online evaluation configuration update or execution failed. </p>
   * @public
   */
  failureReason?: string | undefined;
}

/**
 * <p>Amazon Pay configuration. The merchant grants AgentCore access to its Amazon Pay account in Seller Central, and then provides its merchant ID, store ID, and authorization token.</p>
 * @public
 */
export interface AmazonPayConfigurationInput {
  /**
   * <p>The Amazon Pay merchant ID (Seller ID) of the merchant account.</p>
   * @public
   */
  merchantId: string | undefined;

  /**
   * <p>The Amazon Pay client store ID of the merchant's store.</p>
   * @public
   */
  storeId: string | undefined;

  /**
   * <p>The authorization token, provided inline: either the MWS authorization token from the Seller Central grant or a delegated authorization token. AgentCore stores it for you. Mutually exclusive with <code>authorizationTokenConfig</code>.</p>
   * @public
   */
  authorizationToken?: string | undefined;

  /**
   * <p>Where the authorization token is stored. If you provide <code>authorizationToken</code> and omit this field, <code>MANAGED</code> is used.</p> <ul> <li> <p> <code>MANAGED</code> - AgentCore stores the authorization token that you provide in <code>authorizationToken</code>.</p> </li> <li> <p> <code>EXTERNAL</code> - The authorization token is in your own Amazon Web Services Secrets Manager secret, referenced by <code>authorizationTokenConfig</code>.</p> </li> </ul>
   * @public
   */
  authorizationTokenSource?: SecretSourceType | undefined;

  /**
   * Reference to your Secrets Manager secret that holds the authorization token (EXTERNAL). Mutually
   * exclusive with authorizationToken.
   * @public
   */
  authorizationTokenConfig?: SecretReference | undefined;

  /**
   * <p>The Amazon Pay environment of the merchant account.</p> <ul> <li> <p> <code>LIVE</code> - The Amazon Pay production environment.</p> </li> <li> <p> <code>SANDBOX</code> - The Amazon Pay sandbox environment, for testing.</p> </li> </ul>
   * @public
   */
  environment: AmazonPayEnvironmentType | undefined;

  /**
   * <p>The Amazon Pay region that the merchant's authorization token belongs to. AgentCore uses it to select the Amazon Pay API endpoint.</p> <ul> <li> <p> <code>NA</code> - North America.</p> </li> <li> <p> <code>EU</code> - Europe.</p> </li> </ul>
   * @public
   */
  amazonPayRegion: AmazonPayRegionType | undefined;
}

/**
 * <p>Coinbase CDP configuration — credentials provided by Coinbase Developer Platform.</p>
 * @public
 */
export interface CoinbaseCdpConfigurationInput {
  /**
   * <p>The API key identifier provided by Coinbase Developer Platform.</p>
   * @public
   */
  apiKeyId: string | undefined;

  /**
   * <p>The API key secret provided by Coinbase Developer Platform.</p>
   * @public
   */
  apiKeySecret?: string | undefined;

  /**
   * <p>The source type of the API key secret for the Coinbase Developer Platform. Use <code>MANAGED</code> if the secret is managed by the service, or <code>EXTERNAL</code> if you manage the secret yourself in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  apiKeySecretSource?: SecretSourceType | undefined;

  /**
   * <p>A reference to the Amazon Web Services Secrets Manager secret that stores the API key secret. This includes the secret ID and the JSON key used to extract the API key secret value from the secret. Required when <code>apiKeySecretSource</code> is set to <code>EXTERNAL</code>.</p>
   * @public
   */
  apiKeySecretConfig?: SecretReference | undefined;

  /**
   * <p>The wallet secret provided by Coinbase Developer Platform.</p>
   * @public
   */
  walletSecret?: string | undefined;

  /**
   * <p>The source type of the wallet secret for the Coinbase Developer Platform. Use <code>MANAGED</code> if the secret is managed by the service, or <code>EXTERNAL</code> if you manage the secret yourself in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  walletSecretSource?: SecretSourceType | undefined;

  /**
   * <p>A reference to the Amazon Web Services Secrets Manager secret that stores the wallet secret. This includes the secret ID and the JSON key used to extract the wallet secret value from the secret. Required when <code>walletSecretSource</code> is set to <code>EXTERNAL</code>.</p>
   * @public
   */
  walletSecretConfig?: SecretReference | undefined;
}

/**
 * <p>PayPal configuration: the client ID and client secret of the merchant's own PayPal REST app, which you create in the PayPal Developer Dashboard. AgentCore uses them to get a short-lived OAuth 2.0 access token when you request a payment token.</p>
 * @public
 */
export interface PayPalConfigurationInput {
  /**
   * PayPal REST app client ID.
   * @public
   */
  clientId: string | undefined;

  /**
   * Inline client secret. AgentCore stores it for you (clientSecretSource MANAGED). Mutually
   * exclusive with clientSecretConfig.
   * @public
   */
  clientSecret?: string | undefined;

  /**
   * <p>Where the client secret is stored. If you provide <code>clientSecret</code> and omit this field, <code>MANAGED</code> is used.</p> <ul> <li> <p> <code>MANAGED</code> - AgentCore stores the client secret that you provide in <code>clientSecret</code>.</p> </li> <li> <p> <code>EXTERNAL</code> - The client secret is in your own Amazon Web Services Secrets Manager secret, referenced by <code>clientSecretConfig</code>.</p> </li> </ul>
   * @public
   */
  clientSecretSource?: SecretSourceType | undefined;

  /**
   * Reference to your Secrets Manager secret that holds the client secret (EXTERNAL). Mutually
   * exclusive with clientSecret.
   * @public
   */
  clientSecretConfig?: SecretReference | undefined;

  /**
   * <p>The PayPal environment that the REST app belongs to.</p> <ul> <li> <p> <code>LIVE</code> - The PayPal production environment.</p> </li> <li> <p> <code>SANDBOX</code> - The PayPal sandbox environment, for testing.</p> </li> </ul>
   * @public
   */
  environment: PayPalEnvironmentType | undefined;
}

/**
 * <p>Stripe configuration: a restricted API key for the merchant's own Stripe account. You create the restricted key in the Stripe Dashboard. The key must be a restricted key (<code>rk_live_</code> or <code>rk_test_</code>); a secret key (<code>sk_</code>) or a publishable key (<code>pk_</code>) is rejected.</p>
 * @public
 */
export interface StripeConfigurationInput {
  /**
   * The restricted key value, supplied inline. Use this when AgentCore should own the secret
   * (MANAGED): the service stores the value in a service-linked Secrets Manager secret.
   * Mutually exclusive with restrictedKeyConfig.
   * @public
   */
  restrictedKey?: string | undefined;

  /**
   * <p>Where the restricted key is stored. If you provide <code>restrictedKey</code> and omit this field, <code>MANAGED</code> is used.</p> <ul> <li> <p> <code>MANAGED</code> - AgentCore stores the restricted key that you provide in <code>restrictedKey</code>.</p> </li> <li> <p> <code>EXTERNAL</code> - The restricted key is in your own Amazon Web Services Secrets Manager secret, referenced by <code>restrictedKeyConfig</code>.</p> </li> </ul>
   * @public
   */
  restrictedKeySource?: SecretSourceType | undefined;

  /**
   * Secrets Manager reference to a restricted key the merchant owns (EXTERNAL). Preferred over
   * restrictedKey: the value never travels through this API, so it stays out of the CloudTrail
   * request body and out of shell history. Mutually exclusive with restrictedKey.
   * @public
   */
  restrictedKeyConfig?: SecretReference | undefined;

  /**
   * <p>The Stripe publishable key, which begins with <code>pk_live_</code> or <code>pk_test_</code>. Optional. Its mode must match the restricted key's: use <code>pk_test_</code> with <code>rk_test_</code> and <code>pk_live_</code> with <code>rk_live_</code>.</p>
   * @public
   */
  publishableKey?: string | undefined;
}

/**
 * <p>Stripe Privy configuration — credentials provided by Stripe and Privy.</p>
 * @public
 */
export interface StripePrivyConfigurationInput {
  /**
   * <p>The app ID provided by Privy.</p>
   * @public
   */
  appId: string | undefined;

  /**
   * <p>The app secret provided by Privy.</p>
   * @public
   */
  appSecret?: string | undefined;

  /**
   * <p>The source type of the app secret. Use <code>MANAGED</code> if the secret is managed by the service, or <code>EXTERNAL</code> if you manage the secret yourself in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  appSecretSource?: SecretSourceType | undefined;

  /**
   * <p>A reference to the Amazon Web Services Secrets Manager secret that stores the app secret. This includes the secret ID and the JSON key used to extract the app secret value from the secret. Required when <code>appSecretSource</code> is set to <code>EXTERNAL</code>.</p>
   * @public
   */
  appSecretConfig?: SecretReference | undefined;

  /**
   * <p>The authorization private key for the Stripe Privy integration.</p>
   * @public
   */
  authorizationPrivateKey?: string | undefined;

  /**
   * <p>The source type of the authorization private key. Use <code>MANAGED</code> if the secret is managed by the service, or <code>EXTERNAL</code> if you manage the secret yourself in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  authorizationPrivateKeySource?: SecretSourceType | undefined;

  /**
   * <p>A reference to the Amazon Web Services Secrets Manager secret that stores the authorization private key. This includes the secret ID and the JSON key used to extract the authorization private key value from the secret. Required when <code>authorizationPrivateKeySource</code> is set to <code>EXTERNAL</code>.</p>
   * @public
   */
  authorizationPrivateKeyConfig?: SecretReference | undefined;

  /**
   * <p>The authorization ID for the Stripe Privy integration.</p>
   * @public
   */
  authorizationId: string | undefined;
}

/**
 * <p>Provider configuration input — contains secrets for creation and update. Varies by vendor type.</p>
 * @public
 */
export type PaymentProviderConfigurationInput =
  | PaymentProviderConfigurationInput.AmazonPayConfigurationMember
  | PaymentProviderConfigurationInput.CoinbaseCdpConfigurationMember
  | PaymentProviderConfigurationInput.PayPalConfigurationMember
  | PaymentProviderConfigurationInput.StripeConfigurationMember
  | PaymentProviderConfigurationInput.StripePrivyConfigurationMember
  | PaymentProviderConfigurationInput.$UnknownMember;

/**
 * @public
 */
export namespace PaymentProviderConfigurationInput {
  /**
   * <p>The Coinbase CDP configuration.</p>
   * @public
   */
  export interface CoinbaseCdpConfigurationMember {
    coinbaseCdpConfiguration: CoinbaseCdpConfigurationInput;
    stripePrivyConfiguration?: never;
    stripeConfiguration?: never;
    payPalConfiguration?: never;
    amazonPayConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>The Stripe Privy configuration.</p>
   * @public
   */
  export interface StripePrivyConfigurationMember {
    coinbaseCdpConfiguration?: never;
    stripePrivyConfiguration: StripePrivyConfigurationInput;
    stripeConfiguration?: never;
    payPalConfiguration?: never;
    amazonPayConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>The Stripe configuration.</p>
   * @public
   */
  export interface StripeConfigurationMember {
    coinbaseCdpConfiguration?: never;
    stripePrivyConfiguration?: never;
    stripeConfiguration: StripeConfigurationInput;
    payPalConfiguration?: never;
    amazonPayConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>The PayPal configuration.</p>
   * @public
   */
  export interface PayPalConfigurationMember {
    coinbaseCdpConfiguration?: never;
    stripePrivyConfiguration?: never;
    stripeConfiguration?: never;
    payPalConfiguration: PayPalConfigurationInput;
    amazonPayConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>The Amazon Pay configuration.</p>
   * @public
   */
  export interface AmazonPayConfigurationMember {
    coinbaseCdpConfiguration?: never;
    stripePrivyConfiguration?: never;
    stripeConfiguration?: never;
    payPalConfiguration?: never;
    amazonPayConfiguration: AmazonPayConfigurationInput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    coinbaseCdpConfiguration?: never;
    stripePrivyConfiguration?: never;
    stripeConfiguration?: never;
    payPalConfiguration?: never;
    amazonPayConfiguration?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    coinbaseCdpConfiguration: (value: CoinbaseCdpConfigurationInput) => T;
    stripePrivyConfiguration: (value: StripePrivyConfigurationInput) => T;
    stripeConfiguration: (value: StripeConfigurationInput) => T;
    payPalConfiguration: (value: PayPalConfigurationInput) => T;
    amazonPayConfiguration: (value: AmazonPayConfigurationInput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreatePaymentCredentialProviderRequest {
  /**
   * <p>Unique name for the payment credential provider.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The vendor type for the payment credential provider (e.g., CoinbaseCDP, StripePrivy).</p>
   * @public
   */
  credentialProviderVendor: PaymentCredentialProviderVendorType | undefined;

  /**
   * <p>Configuration specific to the vendor, including API credentials.</p>
   * @public
   */
  providerConfigurationInput: PaymentProviderConfigurationInput | undefined;

  /**
   * <p>Optional tags for resource organization.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Amazon Pay configuration output, with the ARN of the secret that holds the authorization token.</p>
 * @public
 */
export interface AmazonPayConfigurationOutput {
  /**
   * <p>The Amazon Pay merchant ID (Seller ID) of the merchant account.</p>
   * @public
   */
  merchantId: string | undefined;

  /**
   * <p>The Amazon Pay client store ID of the merchant's store.</p>
   * @public
   */
  storeId: string | undefined;

  /**
   * ARN of the secret that holds the authorization token.
   * @public
   */
  authorizationTokenArn: Secret | undefined;

  /**
   * <p>The key in the secret's JSON value that holds the authorization token. Present only when the secret stores the authorization token under a named key.</p>
   * @public
   */
  authorizationTokenJsonKey?: string | undefined;

  /**
   * <p>Where the authorization token is stored.</p> <ul> <li> <p> <code>MANAGED</code> - AgentCore stores the authorization token.</p> </li> <li> <p> <code>EXTERNAL</code> - The authorization token is in your own Amazon Web Services Secrets Manager secret.</p> </li> </ul>
   * @public
   */
  authorizationTokenSource?: SecretSourceType | undefined;

  /**
   * <p>The Amazon Pay environment of the merchant account.</p> <ul> <li> <p> <code>LIVE</code> - The Amazon Pay production environment.</p> </li> <li> <p> <code>SANDBOX</code> - The Amazon Pay sandbox environment, for testing.</p> </li> </ul>
   * @public
   */
  environment: AmazonPayEnvironmentType | undefined;

  /**
   * <p>The Amazon Pay region that the merchant's authorization token belongs to.</p> <ul> <li> <p> <code>NA</code> - North America.</p> </li> <li> <p> <code>EU</code> - Europe.</p> </li> </ul>
   * @public
   */
  amazonPayRegion?: AmazonPayRegionType | undefined;
}

/**
 * <p>Coinbase CDP configuration output with secret ARNs.</p>
 * @public
 */
export interface CoinbaseCdpConfigurationOutput {
  /**
   * <p>The API key identifier provided by Coinbase Developer Platform.</p>
   * @public
   */
  apiKeyId: string | undefined;

  /**
   * <p>Contains information about a secret in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  apiKeySecretArn: Secret | undefined;

  /**
   * <p>The JSON key used to extract the API key secret value from the Amazon Web Services Secrets Manager secret.</p>
   * @public
   */
  apiKeySecretJsonKey?: string | undefined;

  /**
   * <p>The source type of the API key secret. Either <code>MANAGED</code> if the secret is managed by the service, or <code>EXTERNAL</code> if managed by the user in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  apiKeySecretSource?: SecretSourceType | undefined;

  /**
   * <p>Contains information about a secret in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  walletSecretArn: Secret | undefined;

  /**
   * <p>The JSON key used to extract the wallet secret value from the Amazon Web Services Secrets Manager secret.</p>
   * @public
   */
  walletSecretJsonKey?: string | undefined;

  /**
   * <p>The source type of the wallet secret. Either <code>MANAGED</code> if the secret is managed by the service, or <code>EXTERNAL</code> if managed by the user in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  walletSecretSource?: SecretSourceType | undefined;
}

/**
 * <p>PayPal configuration output, with the ARN of the secret that holds the client secret.</p>
 * @public
 */
export interface PayPalConfigurationOutput {
  /**
   * PayPal REST app client ID.
   * @public
   */
  clientId: string | undefined;

  /**
   * ARN of the secret that holds the client secret.
   * @public
   */
  clientSecretArn: Secret | undefined;

  /**
   * <p>The key in the secret's JSON value that holds the client secret. Present only when the secret stores the client secret under a named key.</p>
   * @public
   */
  clientSecretJsonKey?: string | undefined;

  /**
   * <p>Where the client secret is stored.</p> <ul> <li> <p> <code>MANAGED</code> - AgentCore stores the client secret.</p> </li> <li> <p> <code>EXTERNAL</code> - The client secret is in your own Amazon Web Services Secrets Manager secret.</p> </li> </ul>
   * @public
   */
  clientSecretSource?: SecretSourceType | undefined;

  /**
   * <p>The PayPal environment that the REST app belongs to.</p> <ul> <li> <p> <code>LIVE</code> - The PayPal production environment.</p> </li> <li> <p> <code>SANDBOX</code> - The PayPal sandbox environment, for testing.</p> </li> </ul>
   * @public
   */
  environment: PayPalEnvironmentType | undefined;
}

/**
 * <p>Stripe configuration output, with the ARN of the secret that holds the restricted key.</p>
 * @public
 */
export interface StripeConfigurationOutput {
  /**
   * Secrets Manager ARN of the restricted key. Always present: a MANUAL provider either points at
   * the merchant's own secret (EXTERNAL) or at the service-linked secret AgentCore wrote (MANAGED).
   * @public
   */
  restrictedKeyArn: Secret | undefined;

  /**
   * <p>The key in the secret's JSON value that holds the restricted key. Present only when the secret stores the restricted key under a named key.</p>
   * @public
   */
  restrictedKeyJsonKey?: string | undefined;

  /**
   * <p>Where the restricted key is stored.</p> <ul> <li> <p> <code>MANAGED</code> - AgentCore stores the restricted key.</p> </li> <li> <p> <code>EXTERNAL</code> - The restricted key is in your own Amazon Web Services Secrets Manager secret.</p> </li> </ul>
   * @public
   */
  restrictedKeySource?: SecretSourceType | undefined;

  /**
   * The Stripe account the restricted key belongs to.
   *
   * Reserved, and not populated yet: resolving it needs a Stripe GET /v1/account call the service
   * does not make. Treat it as server-written and immutable — no request member sets it, and an
   * update carries the stored value forward untouched. The check that a rotated key still belongs
   * to the same Stripe account is NOT implemented, so do not rely on this field as a control.
   * @public
   */
  connectedAccountId?: string | undefined;

  /**
   * <p>The Stripe publishable key. Present only if you provided one.</p>
   * @public
   */
  publishableKey?: string | undefined;
}

/**
 * <p>Stripe Privy configuration output with secret ARNs.</p>
 * @public
 */
export interface StripePrivyConfigurationOutput {
  /**
   * <p>The app ID provided by Privy.</p>
   * @public
   */
  appId: string | undefined;

  /**
   * <p>Contains information about a secret in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  appSecretArn: Secret | undefined;

  /**
   * <p>The JSON key used to extract the app secret value from the Amazon Web Services Secrets Manager secret.</p>
   * @public
   */
  appSecretJsonKey?: string | undefined;

  /**
   * <p>The source type of the app secret. Either <code>MANAGED</code> if the secret is managed by the service, or <code>EXTERNAL</code> if managed by the user in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  appSecretSource?: SecretSourceType | undefined;

  /**
   * <p>Contains information about a secret in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  authorizationPrivateKeyArn: Secret | undefined;

  /**
   * <p>The JSON key used to extract the authorization private key value from the Amazon Web Services Secrets Manager secret.</p>
   * @public
   */
  authorizationPrivateKeyJsonKey?: string | undefined;

  /**
   * <p>The source type of the authorization private key. Either <code>MANAGED</code> if the secret is managed by the service, or <code>EXTERNAL</code> if managed by the user in Amazon Web Services Secrets Manager.</p>
   * @public
   */
  authorizationPrivateKeySource?: SecretSourceType | undefined;

  /**
   * <p>The authorization ID for the Stripe Privy integration.</p>
   * @public
   */
  authorizationId: string | undefined;
}

/**
 * <p>Provider configuration output — no raw secrets, only ARNs. Varies by vendor type.</p>
 * @public
 */
export type PaymentProviderConfigurationOutput =
  | PaymentProviderConfigurationOutput.AmazonPayConfigurationMember
  | PaymentProviderConfigurationOutput.CoinbaseCdpConfigurationMember
  | PaymentProviderConfigurationOutput.PayPalConfigurationMember
  | PaymentProviderConfigurationOutput.StripeConfigurationMember
  | PaymentProviderConfigurationOutput.StripePrivyConfigurationMember
  | PaymentProviderConfigurationOutput.$UnknownMember;

/**
 * @public
 */
export namespace PaymentProviderConfigurationOutput {
  /**
   * <p>The Coinbase CDP configuration.</p>
   * @public
   */
  export interface CoinbaseCdpConfigurationMember {
    coinbaseCdpConfiguration: CoinbaseCdpConfigurationOutput;
    stripePrivyConfiguration?: never;
    stripeConfiguration?: never;
    payPalConfiguration?: never;
    amazonPayConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>The Stripe Privy configuration.</p>
   * @public
   */
  export interface StripePrivyConfigurationMember {
    coinbaseCdpConfiguration?: never;
    stripePrivyConfiguration: StripePrivyConfigurationOutput;
    stripeConfiguration?: never;
    payPalConfiguration?: never;
    amazonPayConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>The Stripe configuration.</p>
   * @public
   */
  export interface StripeConfigurationMember {
    coinbaseCdpConfiguration?: never;
    stripePrivyConfiguration?: never;
    stripeConfiguration: StripeConfigurationOutput;
    payPalConfiguration?: never;
    amazonPayConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>The PayPal configuration.</p>
   * @public
   */
  export interface PayPalConfigurationMember {
    coinbaseCdpConfiguration?: never;
    stripePrivyConfiguration?: never;
    stripeConfiguration?: never;
    payPalConfiguration: PayPalConfigurationOutput;
    amazonPayConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>The Amazon Pay configuration.</p>
   * @public
   */
  export interface AmazonPayConfigurationMember {
    coinbaseCdpConfiguration?: never;
    stripePrivyConfiguration?: never;
    stripeConfiguration?: never;
    payPalConfiguration?: never;
    amazonPayConfiguration: AmazonPayConfigurationOutput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    coinbaseCdpConfiguration?: never;
    stripePrivyConfiguration?: never;
    stripeConfiguration?: never;
    payPalConfiguration?: never;
    amazonPayConfiguration?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    coinbaseCdpConfiguration: (value: CoinbaseCdpConfigurationOutput) => T;
    stripePrivyConfiguration: (value: StripePrivyConfigurationOutput) => T;
    stripeConfiguration: (value: StripeConfigurationOutput) => T;
    payPalConfiguration: (value: PayPalConfigurationOutput) => T;
    amazonPayConfiguration: (value: AmazonPayConfigurationOutput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreatePaymentCredentialProviderResponse {
  /**
   * <p>The name of the created payment credential provider.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The vendor type for the created payment credential provider.</p>
   * @public
   */
  credentialProviderVendor: PaymentCredentialProviderVendorType | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the created payment credential provider.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>Output configuration (contains secret ARNs, excludes actual secret values).</p>
   * @public
   */
  providerConfigurationOutput: PaymentProviderConfigurationOutput | undefined;
}

/**
 * @public
 */
export interface DeletePaymentCredentialProviderRequest {
  /**
   * <p>The name of the payment credential provider to delete.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface DeletePaymentCredentialProviderResponse {}

/**
 * @public
 */
export interface GetPaymentCredentialProviderRequest {
  /**
   * <p>The name of the payment credential provider to retrieve.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetPaymentCredentialProviderResponse {
  /**
   * <p>The name of the payment credential provider.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the payment credential provider.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>The vendor type for the payment credential provider.</p>
   * @public
   */
  credentialProviderVendor: PaymentCredentialProviderVendorType | undefined;

  /**
   * <p>Output configuration (contains secret ARNs, excludes actual secret values).</p>
   * @public
   */
  providerConfigurationOutput: PaymentProviderConfigurationOutput | undefined;

  /**
   * <p>The timestamp when the payment credential provider was created.</p>
   * @public
   */
  createdTime: Date | undefined;

  /**
   * <p>The timestamp when the payment credential provider was last updated.</p>
   * @public
   */
  lastUpdatedTime: Date | undefined;

  /**
   * <p>The tags associated with the payment credential provider.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListPaymentCredentialProvidersRequest {
  /**
   * <p>Pagination token.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Contains summary information about a payment credential provider.</p>
 * @public
 */
export interface PaymentCredentialProviderItem {
  /**
   * <p>The name of the payment credential provider.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The vendor type for the payment credential provider.</p>
   * @public
   */
  credentialProviderVendor: PaymentCredentialProviderVendorType | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the payment credential provider.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>The timestamp when the payment credential provider was created.</p>
   * @public
   */
  createdTime: Date | undefined;

  /**
   * <p>The timestamp when the payment credential provider was last updated.</p>
   * @public
   */
  lastUpdatedTime: Date | undefined;
}

/**
 * @public
 */
export interface ListPaymentCredentialProvidersResponse {
  /**
   * <p>The list of payment credential providers.</p>
   * @public
   */
  credentialProviders: PaymentCredentialProviderItem[] | undefined;

  /**
   * <p>Pagination token for the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePaymentCredentialProviderRequest {
  /**
   * <p>The name of the payment credential provider to update.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The vendor type for the payment credential provider (e.g., CoinbaseCDP, StripePrivy).</p>
   * @public
   */
  credentialProviderVendor: PaymentCredentialProviderVendorType | undefined;

  /**
   * <p>Configuration specific to the vendor, including API credentials.</p>
   * @public
   */
  providerConfigurationInput: PaymentProviderConfigurationInput | undefined;
}

/**
 * @public
 */
export interface UpdatePaymentCredentialProviderResponse {
  /**
   * <p>The name of the updated payment credential provider.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The vendor type for the updated payment credential provider.</p>
   * @public
   */
  credentialProviderVendor: PaymentCredentialProviderVendorType | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the updated payment credential provider.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>Output configuration (contains secret ARNs, excludes actual secret values).</p>
   * @public
   */
  providerConfigurationOutput: PaymentProviderConfigurationOutput | undefined;

  /**
   * <p>The timestamp when the payment credential provider was created.</p>
   * @public
   */
  createdTime: Date | undefined;

  /**
   * <p>The timestamp when the payment credential provider was last updated.</p>
   * @public
   */
  lastUpdatedTime: Date | undefined;
}

/**
 * @public
 */
export interface CreatePaymentManagerRequest {
  /**
   * <p>The name of the payment manager.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of the payment manager.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The type of authorizer to use for the payment manager.</p> <ul> <li> <p> <code>CUSTOM_JWT</code> - Authorize with a bearer token.</p> </li> <li> <p> <code>AWS_IAM</code> - Authorize with your Amazon Web Services IAM credentials.</p> </li> </ul>
   * @public
   */
  authorizerType: PaymentsAuthorizerType | undefined;

  /**
   * <p>The authorizer configuration for the payment manager.</p>
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role that the payment manager assumes to access resources on your behalf.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>A map of tag keys and values to assign to the payment manager.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the customer managed KMS key to use for encrypting sensitive payment manager data at rest. If you don't specify a key, the data is encrypted with an Amazon Web Services owned key.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface CreatePaymentManagerResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the created payment manager.</p>
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * <p>The unique identifier of the created payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The name of the created payment manager.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of authorizer for the created payment manager.</p>
   * @public
   */
  authorizerType: PaymentsAuthorizerType | undefined;

  /**
   * <p>Represents inbound authorization configuration options used to authenticate incoming requests. </p>
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role associated with the created payment manager.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The information about the workload identity.</p>
   * @public
   */
  workloadIdentityDetails?: WorkloadIdentityDetails | undefined;

  /**
   * <p>The timestamp when the payment manager was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The current status of the payment manager. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>DELETING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: PaymentManagerStatus | undefined;

  /**
   * <p>The tags associated with the created payment manager.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt sensitive payment manager data at rest, if configured.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface DeletePaymentManagerRequest {
  /**
   * <p>The unique identifier of the payment manager to delete.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeletePaymentManagerResponse {
  /**
   * <p>The current status of the payment manager, set to <code>DELETING</code> when deletion is initiated. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>DELETING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: PaymentManagerStatus | undefined;

  /**
   * <p>The unique identifier of the deleted payment manager.</p>
   * @public
   */
  paymentManagerId?: string | undefined;
}

/**
 * @public
 */
export interface GetPaymentManagerRequest {
  /**
   * <p>The unique identifier of the payment manager to retrieve.</p>
   * @public
   */
  paymentManagerId: string | undefined;
}

/**
 * @public
 */
export interface GetPaymentManagerResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the payment manager.</p>
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * <p>The unique identifier of the payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The name of the payment manager.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the payment manager.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The type of authorizer used by the payment manager.</p> <ul> <li> <p> <code>CUSTOM_JWT</code> - Authorize with a bearer token.</p> </li> <li> <p> <code>AWS_IAM</code> - Authorize with your Amazon Web Services IAM credentials.</p> </li> </ul>
   * @public
   */
  authorizerType: PaymentsAuthorizerType | undefined;

  /**
   * <p>Represents inbound authorization configuration options used to authenticate incoming requests. </p>
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role associated with the payment manager.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The information about the workload identity.</p>
   * @public
   */
  workloadIdentityDetails?: WorkloadIdentityDetails | undefined;

  /**
   * <p>The timestamp when the payment manager was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the payment manager was last updated.</p>
   * @public
   */
  lastUpdatedAt: Date | undefined;

  /**
   * <p>The current status of the payment manager. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>DELETING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: PaymentManagerStatus | undefined;

  /**
   * <p>The tags associated with the payment manager.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt sensitive payment manager data at rest, if configured.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface ListPaymentManagersRequest {
  /**
   * <p>The maximum number of results to return in the response. If the total number of results is greater than this value, use the token returned in the response in the <code>nextToken</code> field when making another request to return the next batch of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, enter the token returned in the <code>nextToken</code> field in the response in this field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains summary information about a payment manager.</p>
 * @public
 */
export interface PaymentManagerSummary {
  /**
   * <p>The Amazon Resource Name (ARN) of the payment manager.</p>
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * <p>The unique identifier of the payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The name of the payment manager.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the payment manager.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The type of authorizer used by the payment manager.</p> <ul> <li> <p> <code>CUSTOM_JWT</code> - Authorize with a bearer token.</p> </li> <li> <p> <code>AWS_IAM</code> - Authorize with your Amazon Web Services IAM credentials.</p> </li> </ul>
   * @public
   */
  authorizerType: PaymentsAuthorizerType | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role associated with the payment manager.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The current status of the payment manager. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>DELETING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: PaymentManagerStatus | undefined;

  /**
   * <p>The timestamp when the payment manager was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The timestamp when the payment manager was last updated.</p>
   * @public
   */
  lastUpdatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt sensitive payment manager data at rest, if configured.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface ListPaymentManagersResponse {
  /**
   * <p>The list of payment manager summaries. For details about the fields in each summary, see the <code>PaymentManagerSummary</code> data type.</p>
   * @public
   */
  paymentManagers: PaymentManagerSummary[] | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, use this token when making another request in the <code>nextToken</code> field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Configuration for a payment credential provider that stores authentication credentials for a payment provider.</p>
 * @public
 */
export interface PaymentCredentialProviderConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the credential provider that stores the authentication credentials for the payment provider.</p>
   * @public
   */
  credentialProviderArn: string | undefined;
}

/**
 * <p>The configuration for an Amazon Web Services Billing payment connector. Payments made through an Amazon Web Services Billing payment connector are charged to the Amazon Web Services account that owns the payment manager, and appear on that account's Amazon Web Services bill as Amazon Web Services Marketplace charges.</p>
 * @public
 */
export interface AwsBillingConnectorConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon Web Services Marketplace service-linked role in the account that owns the payment manager. The service sets this value when it creates the connector.</p>
   * @public
   */
  iamRoleArn: string | undefined;
}

/**
 * <p>The configuration for a payment connector. Specifies the payment provider type and either its associated credential provider or, for an Amazon Web Services Billing payment connector, its billing configuration.</p>
 * @public
 */
export type CredentialsProviderConfiguration =
  | CredentialsProviderConfiguration.AmazonPayMember
  | CredentialsProviderConfiguration.AwsBillingMember
  | CredentialsProviderConfiguration.CoinbaseCDPMember
  | CredentialsProviderConfiguration.PayPalMember
  | CredentialsProviderConfiguration.StripeMember
  | CredentialsProviderConfiguration.StripePrivyMember
  | CredentialsProviderConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace CredentialsProviderConfiguration {
  /**
   * <p>The credential provider configuration for a Coinbase CDP payment connector.</p>
   * @public
   */
  export interface CoinbaseCDPMember {
    coinbaseCDP: PaymentCredentialProviderConfiguration;
    stripePrivy?: never;
    stripe?: never;
    payPal?: never;
    amazonPay?: never;
    awsBilling?: never;
    $unknown?: never;
  }

  /**
   * <p>The credential provider configuration for a Stripe Privy payment connector.</p>
   * @public
   */
  export interface StripePrivyMember {
    coinbaseCDP?: never;
    stripePrivy: PaymentCredentialProviderConfiguration;
    stripe?: never;
    payPal?: never;
    amazonPay?: never;
    awsBilling?: never;
    $unknown?: never;
  }

  /**
   * <p>The credential provider configuration for a Stripe payment connector.</p>
   * @public
   */
  export interface StripeMember {
    coinbaseCDP?: never;
    stripePrivy?: never;
    stripe: PaymentCredentialProviderConfiguration;
    payPal?: never;
    amazonPay?: never;
    awsBilling?: never;
    $unknown?: never;
  }

  /**
   * <p>The credential provider configuration for a PayPal payment connector.</p>
   * @public
   */
  export interface PayPalMember {
    coinbaseCDP?: never;
    stripePrivy?: never;
    stripe?: never;
    payPal: PaymentCredentialProviderConfiguration;
    amazonPay?: never;
    awsBilling?: never;
    $unknown?: never;
  }

  /**
   * <p>The credential provider configuration for an Amazon Pay payment connector.</p>
   * @public
   */
  export interface AmazonPayMember {
    coinbaseCDP?: never;
    stripePrivy?: never;
    stripe?: never;
    payPal?: never;
    amazonPay: PaymentCredentialProviderConfiguration;
    awsBilling?: never;
    $unknown?: never;
  }

  /**
   * <p>The configuration for an Amazon Web Services Billing payment connector. The service sets this configuration when it creates the connector and returns it in responses. Don't specify it when you create an Amazon Web Services Billing payment connector.</p>
   * @public
   */
  export interface AwsBillingMember {
    coinbaseCDP?: never;
    stripePrivy?: never;
    stripe?: never;
    payPal?: never;
    amazonPay?: never;
    awsBilling: AwsBillingConnectorConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    coinbaseCDP?: never;
    stripePrivy?: never;
    stripe?: never;
    payPal?: never;
    amazonPay?: never;
    awsBilling?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    coinbaseCDP: (value: PaymentCredentialProviderConfiguration) => T;
    stripePrivy: (value: PaymentCredentialProviderConfiguration) => T;
    stripe: (value: PaymentCredentialProviderConfiguration) => T;
    payPal: (value: PaymentCredentialProviderConfiguration) => T;
    amazonPay: (value: PaymentCredentialProviderConfiguration) => T;
    awsBilling: (value: AwsBillingConnectorConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreatePaymentConnectorRequest {
  /**
   * <p>The unique identifier of the payment manager to create the connector for.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The name of the payment connector.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of the payment connector.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The type of payment connector, which determines the payment provider integration.</p>
   * @public
   */
  type: PaymentConnectorType | undefined;

  /**
   * <p>The credential provider configurations for the payment connector. These configurations specify how the connector authenticates with the payment provider.</p> <p>For an <code>AwsBilling</code> payment connector, omit this parameter or specify an empty list. The service uses the Amazon Web Services Marketplace service-linked role in your account, which must exist before you create the connector, and you must have permission to call <code>iam:GetRole</code> on it.</p>
   * @public
   */
  credentialProviderConfigurations?: CredentialsProviderConfiguration[] | undefined;

  /**
   * <p>The provision mode for creating the payment connector. If you don't specify a value, the default is <code>MANUAL</code>.</p> <ul> <li> <p> <code>MANUAL</code> - You provide the credential provider configurations directly.</p> </li> <li> <p> <code>QUICK_CREATE</code> - The service orchestrates OAuth consent and provisions the credential provider for you.</p> </li> </ul>
   * @public
   */
  provisionMode?: PaymentConnectorProvisionMode | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreatePaymentConnectorResponse {
  /**
   * <p>The unique identifier of the created payment connector.</p>
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * <p>The unique identifier of the parent payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The name of the created payment connector.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of the created payment connector.</p>
   * @public
   */
  type: PaymentConnectorType | undefined;

  /**
   * <p>The credential provider configurations for the created payment connector.</p>
   * @public
   */
  credentialProviderConfigurations: CredentialsProviderConfiguration[] | undefined;

  /**
   * <p>The timestamp when the payment connector was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The current status of the payment connector. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>DELETING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: PaymentConnectorStatus | undefined;

  /**
   * <p>The URL that the user must open to complete OAuth consent. This field is only present when the payment connector status is <code>PENDING_AUTHENTICATION</code>.</p>
   * @public
   */
  authorizationUrl?: string | undefined;
}

/**
 * @public
 */
export interface DeletePaymentConnectorRequest {
  /**
   * <p>The unique identifier of the parent payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The unique identifier of the payment connector to delete.</p>
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeletePaymentConnectorResponse {
  /**
   * <p>The current status of the payment connector, set to <code>DELETING</code> when deletion is initiated. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>DELETING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: PaymentConnectorStatus | undefined;

  /**
   * <p>The unique identifier of the deleted payment connector.</p>
   * @public
   */
  paymentConnectorId?: string | undefined;
}

/**
 * @public
 */
export interface GetPaymentConnectorRequest {
  /**
   * <p>The unique identifier of the parent payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The unique identifier of the payment connector to retrieve.</p>
   * @public
   */
  paymentConnectorId: string | undefined;
}

/**
 * @public
 */
export interface GetPaymentConnectorResponse {
  /**
   * <p>The unique identifier of the payment connector.</p>
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * <p>The name of the payment connector.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the payment connector.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The type of the payment connector, which determines the payment provider integration.</p>
   * @public
   */
  type: PaymentConnectorType | undefined;

  /**
   * <p>Specifies how the payment connector was provisioned. Payment connectors that were created before this field was available return <code>MANUAL</code>.</p> <ul> <li> <p> <code>MANUAL</code> - You provided the credential provider configurations, so you own the credentials. Rotate them with the payment provider, then call <code>UpdatePaymentCredentialProvider</code>.</p> </li> <li> <p> <code>QUICK_CREATE</code> - AgentCore provisioned the credential provider for you, so the credentials are service-managed. You can rotate them with <code>RotatePaymentConnectorCredentials</code>.</p> </li> </ul>
   * @public
   */
  provisionMode?: PaymentConnectorProvisionMode | undefined;

  /**
   * <p>The credential provider configurations for the payment connector.</p>
   * @public
   */
  credentialProviderConfigurations: CredentialsProviderConfiguration[] | undefined;

  /**
   * <p>The timestamp when the payment connector was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the payment connector was last updated.</p>
   * @public
   */
  lastUpdatedAt: Date | undefined;

  /**
   * <p>The current status of the payment connector. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>DELETING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: PaymentConnectorStatus | undefined;

  /**
   * <p>The URL that the user must open to complete OAuth consent. This field is only present when the payment connector status is <code>PENDING_AUTHENTICATION</code>.</p>
   * @public
   */
  authorizationUrl?: string | undefined;

  /**
   * <p>The timestamp when the payment connector's current service-managed credentials took effect. It is first set when the credentials are provisioned and is updated by each rotation. This field is present only for payment connectors with a <code>provisionMode</code> of <code>QUICK_CREATE</code>.</p>
   * @public
   */
  credentialsUpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListPaymentConnectorsRequest {
  /**
   * <p>The unique identifier of the payment manager whose connectors to list.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The maximum number of results to return in the response. If the total number of results is greater than this value, use the token returned in the response in the <code>nextToken</code> field when making another request to return the next batch of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, enter the token returned in the <code>nextToken</code> field in the response in this field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains summary information about a payment connector.</p>
 * @public
 */
export interface PaymentConnectorSummary {
  /**
   * <p>The unique identifier of the payment connector.</p>
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * <p>The name of the payment connector.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of the payment connector, which determines the payment provider integration.</p>
   * @public
   */
  type: PaymentConnectorType | undefined;

  /**
   * <p>Specifies how the payment connector was provisioned. Payment connectors that were created before this field was available return <code>MANUAL</code>.</p> <ul> <li> <p> <code>MANUAL</code> - You provided the credential provider configurations, so you own the credentials.</p> </li> <li> <p> <code>QUICK_CREATE</code> - AgentCore provisioned the credential provider for you, so the credentials are service-managed and you can rotate them with <code>RotatePaymentConnectorCredentials</code>.</p> </li> </ul>
   * @public
   */
  provisionMode?: PaymentConnectorProvisionMode | undefined;

  /**
   * <p>The current status of the payment connector. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>DELETING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: PaymentConnectorStatus | undefined;

  /**
   * <p>The timestamp when the payment connector was last updated.</p>
   * @public
   */
  lastUpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPaymentConnectorsResponse {
  /**
   * <p>The list of payment connector summaries. For details about the fields in each summary, see the <code>PaymentConnectorSummary</code> data type.</p>
   * @public
   */
  paymentConnectors: PaymentConnectorSummary[] | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, use this token when making another request in the <code>nextToken</code> field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Specifies the service-managed Coinbase CDP secrets to rotate.</p>
 * @public
 */
export interface CoinbaseCdpRotationTargets {
  /**
   * <p>The secrets to rotate. Specify at least one value. Each secret that you specify is rotated independently.</p> <ul> <li> <p> <code>API_KEY</code> - The API key that the payment connector uses to call Coinbase CDP. Rotate it as routine maintenance, or if you suspect that it is compromised.</p> </li> <li> <p> <code>WALLET_SECRET</code> - The wallet secret that signs transactions. Rotate it only if it is lost or compromised. Coinbase CDP allows one wallet secret per project, so it is replaced in place and signing can be briefly interrupted.</p> </li> </ul>
   * @public
   */
  secrets: CoinbaseCdpSecret[] | undefined;
}

/**
 * <p>Specifies the service-managed credentials to rotate. Provide the member that matches the payment connector's <code>type</code>.</p>
 * @public
 */
export type CredentialRotationConfig =
  | CredentialRotationConfig.CoinbaseCDPMember
  | CredentialRotationConfig.$UnknownMember;

/**
 * @public
 */
export namespace CredentialRotationConfig {
  /**
   * <p>The credentials to rotate for a Coinbase CDP payment connector.</p>
   * @public
   */
  export interface CoinbaseCDPMember {
    coinbaseCDP: CoinbaseCdpRotationTargets;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    coinbaseCDP?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    coinbaseCDP: (value: CoinbaseCdpRotationTargets) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface RotatePaymentConnectorCredentialsRequest {
  /**
   * <p>The unique identifier of the parent payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The unique identifier of the payment connector whose credentials you want to rotate.</p>
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * <p>The credentials to rotate. Specify the member that matches the payment connector's <code>type</code>. Each credential that you select is rotated independently.</p>
   * @public
   */
  credentialsToRotate: CredentialRotationConfig | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface RotatePaymentConnectorCredentialsResponse {
  /**
   * <p>The unique identifier of the payment connector.</p>
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * <p>The unique identifier of the parent payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The timestamp when the payment connector was last updated, which is when the rotation completed.</p>
   * @public
   */
  lastUpdatedAt: Date | undefined;

  /**
   * <p>The current status of the payment connector, which is <code>READY</code> after a successful rotation.</p>
   * @public
   */
  status: PaymentConnectorStatus | undefined;
}

/**
 * @public
 */
export interface UpdatePaymentConnectorRequest {
  /**
   * <p>The unique identifier of the parent payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The unique identifier of the payment connector to update.</p>
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * <p>The updated description of the payment connector.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The updated type of the payment connector.</p>
   * @public
   */
  type?: PaymentConnectorType | undefined;

  /**
   * <p>The updated credential provider configurations for the payment connector.</p>
   * @public
   */
  credentialProviderConfigurations?: CredentialsProviderConfiguration[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePaymentConnectorResponse {
  /**
   * <p>The unique identifier of the updated payment connector.</p>
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * <p>The unique identifier of the parent payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The name of the updated payment connector.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of the updated payment connector.</p>
   * @public
   */
  type: PaymentConnectorType | undefined;

  /**
   * <p>The credential provider configurations for the updated payment connector.</p>
   * @public
   */
  credentialProviderConfigurations: CredentialsProviderConfiguration[] | undefined;

  /**
   * <p>The timestamp when the payment connector was last updated.</p>
   * @public
   */
  lastUpdatedAt: Date | undefined;

  /**
   * <p>The current status of the updated payment connector. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>DELETING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: PaymentConnectorStatus | undefined;

  /**
   * <p>The URL that the user must open to complete OAuth consent. This field is only present when the payment connector status is <code>PENDING_AUTHENTICATION</code>.</p>
   * @public
   */
  authorizationUrl?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePaymentManagerRequest {
  /**
   * <p>The unique identifier of the payment manager to update.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The updated description of the payment manager.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The updated authorizer type for the payment manager.</p>
   * @public
   */
  authorizerType?: PaymentsAuthorizerType | undefined;

  /**
   * <p>The updated authorizer configuration for the payment manager.</p>
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * <p>The updated Amazon Resource Name (ARN) of the IAM role for the payment manager.</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The updated Amazon Resource Name (ARN) of the customer managed KMS key used to encrypt sensitive payment manager data at rest.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePaymentManagerResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the updated payment manager.</p>
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * <p>The unique identifier of the updated payment manager.</p>
   * @public
   */
  paymentManagerId: string | undefined;

  /**
   * <p>The name of the updated payment manager.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of authorizer for the updated payment manager.</p>
   * @public
   */
  authorizerType: PaymentsAuthorizerType | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role associated with the updated payment manager.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The information about the workload identity.</p>
   * @public
   */
  workloadIdentityDetails?: WorkloadIdentityDetails | undefined;

  /**
   * <p>The timestamp when the payment manager was last updated.</p>
   * @public
   */
  lastUpdatedAt: Date | undefined;

  /**
   * <p>The current status of the updated payment manager. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>DELETING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: PaymentManagerStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt sensitive payment manager data at rest, if configured.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * <p>Identifies the API key credential provider in AgentCore Identity that stores the API key for a third-party guardrail provider.</p>
 * @public
 */
export interface PolicyInformationProviderApiKeyCredentialProvider {
  /**
   * <p>The Amazon Resource Name (ARN) of the API key credential provider in AgentCore Identity that stores your provider API key.</p>
   * @public
   */
  arn: string | undefined;
}

/**
 * <p>Represents the IAM credential type, which only the built-in <code>BedrockGuardrails</code> provider uses. The structure has no fields because the policy engine calls the provider with Amazon Web Services credentials instead of a credential provider.</p>
 * @public
 */
export interface PolicyInformationProviderIamCredentials {}

/**
 * <p>Specifies the credential provider that a policy engine uses to call a guardrail provider.</p>
 * @public
 */
export type PolicyInformationProviderCredentialProvider =
  | PolicyInformationProviderCredentialProvider.ApiKeyMember
  | PolicyInformationProviderCredentialProvider.IamMember
  | PolicyInformationProviderCredentialProvider.$UnknownMember;

/**
 * @public
 */
export namespace PolicyInformationProviderCredentialProvider {
  /**
   * <p>An API key credential provider in AgentCore Identity that stores your provider API key. Use it for every third-party provider.</p>
   * @public
   */
  export interface ApiKeyMember {
    apiKey: PolicyInformationProviderApiKeyCredentialProvider;
    iam?: never;
    $unknown?: never;
  }

  /**
   * <p>The policy engine calls the provider with Amazon Web Services credentials instead of a credential provider. Only the built-in <code>BedrockGuardrails</code> provider reports this value, and you can't specify it in a request.</p>
   * @public
   */
  export interface IamMember {
    apiKey?: never;
    iam: PolicyInformationProviderIamCredentials;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    apiKey?: never;
    iam?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    apiKey: (value: PolicyInformationProviderApiKeyCredentialProvider) => T;
    iam: (value: PolicyInformationProviderIamCredentials) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Specifies a third-party guardrail provider to register when you create a policy engine. It includes the API key credential provider that stores your provider API key and, optionally, the URL of your provider endpoint.</p>
 * @public
 */
export interface CreatePolicyInformationProviderConfiguration {
  /**
   * <p>The credential provider that the policy engine uses to call the provider. Specify the API key credential provider in AgentCore Identity that stores your provider API key.</p>
   * @public
   */
  credentialProvider: PolicyInformationProviderCredentialProvider | undefined;

  /**
   * <p>The URL of your provider endpoint. If you omit it, <code>CheckPoint</code>, <code>PromptSecurity</code>, and <code>Zscaler</code> use their default URL. Netskope and Rubrik have no default URL, so you must specify it. The URL must use HTTPS and must not include a port. Its host name must match the provider:</p> <dl> <dt>CheckPoint</dt> <dd> <p> <code>https://api.lakera.ai</code>, which is also the default.</p> </dd> <dt>Netskope</dt> <dd> <p>The API URL of your Netskope tenant, <code>https://<i>tenant</i>.goskope.com/api/v2</code>. Required.</p> </dd> <dt>PromptSecurity</dt> <dd> <p>The regional host name of your Prompt Security tenant, <code>https://<i>region</i>.prompt.security</code>. The default is <code>https://useast.prompt.security</code>.</p> </dd> <dt>Rubrik</dt> <dd> <p>The moderation webhook URL of your Rubrik Agent Cloud tenant, on a host name such as <code>webhooks.air-prod.predibase.com</code>. Required.</p> </dd> <dt>Zscaler</dt> <dd> <p> <code>https://api.zseclipse.net</code>, which is the default, or a regional host name such as <code>https://api.us1.zseclipse.net</code>.</p> </dd> </dl>
   * @public
   */
  url?: string | undefined;
}

/**
 * @public
 */
export interface CreatePolicyEngineRequest {
  /**
   * <p>The customer-assigned immutable name for the policy engine. This name identifies the policy engine and cannot be changed after creation.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A human-readable description of the policy engine's purpose and scope (1-4,096 characters). This helps administrators understand the policy engine's role in the overall governance strategy. Document which Gateway this engine will be associated with, what types of tools or workflows it governs, and the team or service responsible for maintaining it. Clear descriptions are essential when managing multiple policy engines across different services or environments.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you retry a request with the same client token, the service returns the same response without creating a duplicate policy engine.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data.</p>
   * @public
   */
  encryptionKeyArn?: string | undefined;

  /**
   * <p>A map of tag keys and values to assign to an AgentCore Policy. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The third-party guardrail providers to register on the policy engine, keyed by provider ID. After you register a provider, the policies in the policy engine can call its checks in a guardrails condition block (<code>when guardrails</code> or <code>unless guardrails</code>). Valid provider IDs:</p> <dl> <dt>CheckPoint</dt> <dd> <p>Check Point AI Guardrails</p> </dd> <dt>Netskope</dt> <dd> <p>Netskope AI Guardrails</p> </dd> <dt>PromptSecurity</dt> <dd> <p>Prompt Security</p> </dd> <dt>Rubrik</dt> <dd> <p>Rubrik Agent Cloud</p> </dd> <dt>Zscaler</dt> <dd> <p>Zscaler AI Guard</p> </dd> </dl> <p>For more information about each provider, see <a href="https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-third-party-guardrails.html#policy-3p-supported-providers">Supported providers</a>. Amazon Bedrock Guardrails (<code>BedrockGuardrails</code>) is a built-in provider on every policy engine. You can't include it in this map.</p>
   * @public
   */
  policyInformationProviderConfiguration?: Record<string, CreatePolicyInformationProviderConfiguration> | undefined;
}

/**
 * @public
 */
export interface DeletePolicyEngineRequest {
  /**
   * <p>The unique identifier of the policy engine to be deleted. This must be a valid policy engine ID that exists within the account.</p>
   * @public
   */
  policyEngineId: string | undefined;
}

/**
 * @public
 */
export interface GetPolicyEngineRequest {
  /**
   * <p>The unique identifier of the policy engine to be retrieved. This must be a valid policy engine ID that exists within the account.</p>
   * @public
   */
  policyEngineId: string | undefined;
}

/**
 * @public
 */
export interface GetPolicyEngineSummaryRequest {
  /**
   * <p>The unique identifier of the policy engine to retrieve the summary for. This must be a valid policy engine ID that exists within the account.</p>
   * @public
   */
  policyEngineId: string | undefined;
}

/**
 * @public
 */
export interface GetPolicyEngineSummaryResponse {
  /**
   * <p>The unique identifier of the policy engine.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The customer-assigned name of the policy engine.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The timestamp when the policy engine was originally created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy engine was last modified.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the policy engine.</p>
   * @public
   */
  policyEngineArn: string | undefined;

  /**
   * <p>The current status of the policy engine.</p>
   * @public
   */
  status: PolicyEngineStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data.</p>
   * @public
   */
  encryptionKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface ListPolicyEnginesRequest {
  /**
   * <p>A pagination token returned from a previous <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicyEngines.html">ListPolicyEngines</a> call. Use this token to retrieve the next page of results when the response is paginated.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of policy engines to return in a single response. If not specified, the default is 10 policy engines per page, with a maximum of 100 per page.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListPolicyEngineSummariesRequest {
  /**
   * <p>A pagination token returned from a previous <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicyEngineSummaries.html">ListPolicyEngineSummaries</a> call. Use this token to retrieve the next page of results when the response is paginated.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of policy engine summaries to return in a single response.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Represents a metadata-only summary of a policy engine resource. This structure contains resource identifiers, status, and timestamps without customer-encrypted fields such as description or status reasons. Policy engine summaries are returned by operations that do not require access to the customer's KMS key.</p>
 * @public
 */
export interface PolicyEngineSummary {
  /**
   * <p>The unique identifier for the policy engine.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The customer-assigned name of the policy engine.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The timestamp when the policy engine was originally created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy engine was last modified.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the policy engine.</p>
   * @public
   */
  policyEngineArn: string | undefined;

  /**
   * <p>The current status of the policy engine.</p>
   * @public
   */
  status: PolicyEngineStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data.</p>
   * @public
   */
  encryptionKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface ListPolicyEngineSummariesResponse {
  /**
   * <p>An array of policy engine summary objects that exist in the account. Each summary contains resource identifiers, status, and timestamps without customer-encrypted content.</p>
   * @public
   */
  policyEngines: PolicyEngineSummary[] | undefined;

  /**
   * <p>A pagination token that can be used in subsequent <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicyEngineSummaries.html">ListPolicyEngineSummaries</a> calls to retrieve additional results. This token is only present when there are more results available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A new URL for a third-party guardrail provider. For a provider with a default URL (<code>CheckPoint</code>, <code>PromptSecurity</code>, or <code>Zscaler</code>), send an empty object to return to the default URL.</p>
 * @public
 */
export interface UpdatedPolicyInformationProviderUrl {
  /**
   * <p>The URL of your provider endpoint. For a provider with a default URL (<code>CheckPoint</code>, <code>PromptSecurity</code>, or <code>Zscaler</code>), omit this field to return to the default URL. The URL must use HTTPS and must not include a port, and its host name must match the provider:</p> <dl> <dt>CheckPoint</dt> <dd> <p> <code>api.lakera.ai</code> </p> </dd> <dt>Netskope</dt> <dd> <p>A subdomain of <code>goskope.com</code> </p> </dd> <dt>PromptSecurity</dt> <dd> <p>A subdomain of <code>prompt.security</code> </p> </dd> <dt>Rubrik</dt> <dd> <p>A Rubrik Agent Cloud webhook host name, such as <code>webhooks.air-prod.predibase.com</code> </p> </dd> <dt>Zscaler</dt> <dd> <p> <code>api.zseclipse.net</code> or a regional host name such as <code>api.us1.zseclipse.net</code> </p> </dd> </dl>
   * @public
   */
  optionalValue?: string | undefined;
}

/**
 * <p>Specifies the configuration fields to change for a third-party guardrail provider. Fields that you omit keep their current values. To register a provider that isn't on the policy engine yet, specify <code>credentialProvider</code> in this object.</p>
 * @public
 */
export interface UpdatePolicyInformationProviderConfiguration {
  /**
   * <p>The credential provider that the policy engine uses to call the provider. Specify the API key credential provider in AgentCore Identity that stores your provider API key.</p>
   * @public
   */
  credentialProvider?: PolicyInformationProviderCredentialProvider | undefined;

  /**
   * <p>The provider URL to set. For a provider with a default URL (<code>CheckPoint</code>, <code>PromptSecurity</code>, or <code>Zscaler</code>), send an empty object to return to the default URL.</p>
   * @public
   */
  url?: UpdatedPolicyInformationProviderUrl | undefined;
}

/**
 * <p>An update to one third-party guardrail provider on a policy engine. To register the provider or change its configuration, set the <code>providerConfiguration</code> field of this object. To remove the provider from the policy engine, send an empty object.</p>
 * @public
 */
export interface UpdatedPolicyInformationProviderConfiguration {
  /**
   * <p>The configuration fields to set for the provider. Omit this field to remove the provider from the policy engine.</p>
   * @public
   */
  providerConfiguration?: UpdatePolicyInformationProviderConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdatePolicyEngineRequest {
  /**
   * <p>The unique identifier of the policy engine to be updated.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The new description for the policy engine.</p>
   * @public
   */
  description?: UpdatedDescription | undefined;

  /**
   * <p>Specifies the changes to make to the third-party guardrail providers registered on the policy engine, keyed by provider ID. Only the providers and fields that you include change. For each provider ID, do one of the following:</p> <ul> <li> <p>To register the provider or change its configuration, set the <code>providerConfiguration</code> field of the entry.</p> </li> <li> <p>To remove the provider from the policy engine, send an empty object as the entry. You can't remove a provider while a policy in the policy engine depends on it.</p> </li> </ul> <p>Valid provider IDs are <code>CheckPoint</code>, <code>Netskope</code>, <code>PromptSecurity</code>, <code>Rubrik</code>, and <code>Zscaler</code>. You can't include the built-in <code>BedrockGuardrails</code> provider in this map.</p>
   * @public
   */
  policyInformationProviderConfiguration?: Record<string, UpdatedPolicyInformationProviderConfiguration> | undefined;
}

/**
 * @public
 */
export interface GetPolicyGenerationRequest {
  /**
   * <p>The unique identifier of the policy generation request to be retrieved. This must be a valid generation ID from a previous <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_StartPolicyGeneration.html">StartPolicyGeneration</a> call.</p>
   * @public
   */
  policyGenerationId: string | undefined;

  /**
   * <p>The identifier of the policy engine associated with the policy generation request. This provides the context for the generation operation and schema validation.</p>
   * @public
   */
  policyEngineId: string | undefined;
}

/**
 * <p>Represents a resource within the AgentCore Policy system. Resources are the targets of policy evaluation. Currently, only AgentCore Gateways are supported as resources for policy enforcement.</p>
 * @public
 */
export type Resource =
  | Resource.ArnMember
  | Resource.$UnknownMember;

/**
 * @public
 */
export namespace Resource {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource. This globally unique identifier specifies the exact resource that policies will be evaluated against for access control decisions. </p>
   * @public
   */
  export interface ArnMember {
    arn: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    arn?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    arn: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetPolicyGenerationResponse {
  /**
   * <p>The identifier of the policy engine associated with this policy generation. This confirms the policy engine context for the generation operation.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The unique identifier of the policy generation request. This matches the generation ID provided in the request and serves as the tracking identifier.</p>
   * @public
   */
  policyGenerationId: string | undefined;

  /**
   * <p>The customer-assigned name for the policy generation request. This helps identify and track generation operations across multiple requests.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the policy generation. This globally unique identifier can be used for tracking, auditing, and cross-service references.</p>
   * @public
   */
  policyGenerationArn: string | undefined;

  /**
   * <p>The resource information associated with the policy generation. This provides context about the target resources for which the policies are being generated.</p>
   * @public
   */
  resource: Resource | undefined;

  /**
   * <p>The timestamp when the policy generation request was created. This is used for tracking and auditing generation operations and their lifecycle.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy generation was last updated. This tracks the progress of the generation process and any status changes.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The current status of the policy generation. This indicates whether the generation is in progress, completed successfully, or failed during processing.</p>
   * @public
   */
  status: PolicyGenerationStatus | undefined;

  /**
   * <p>The findings and results from the policy generation process. This includes any issues, recommendations, validation results, or insights from the generated policies.</p>
   * @public
   */
  findings?: string | undefined;

  /**
   * <p>Additional information about the generation status. This provides details about any failures, warnings, or the current state of the generation process.</p>
   * @public
   */
  statusReasons: string[] | undefined;
}

/**
 * @public
 */
export interface GetPolicyGenerationSummaryRequest {
  /**
   * <p>The unique identifier of the policy generation request to retrieve the summary for.</p>
   * @public
   */
  policyGenerationId: string | undefined;

  /**
   * <p>The identifier of the policy engine associated with the policy generation request.</p>
   * @public
   */
  policyEngineId: string | undefined;
}

/**
 * @public
 */
export interface GetPolicyGenerationSummaryResponse {
  /**
   * <p>The identifier of the policy engine associated with this policy generation.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The unique identifier of the policy generation request.</p>
   * @public
   */
  policyGenerationId: string | undefined;

  /**
   * <p>The customer-assigned name for the policy generation request.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the policy generation request.</p>
   * @public
   */
  policyGenerationArn: string | undefined;

  /**
   * <p>The resource information associated with the policy generation.</p>
   * @public
   */
  resource: Resource | undefined;

  /**
   * <p>The timestamp when the policy generation request was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy generation was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The current status of the policy generation request.</p>
   * @public
   */
  status: PolicyGenerationStatus | undefined;

  /**
   * <p>The findings from the policy generation process, if available.</p>
   * @public
   */
  findings?: string | undefined;
}

/**
 * @public
 */
export interface ListPolicyGenerationAssetsRequest {
  /**
   * <p>The unique identifier of the policy generation request whose assets are to be retrieved. This must be a valid generation ID from a previous <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_StartPolicyGeneration.html">StartPolicyGeneration</a> call that has completed processing.</p>
   * @public
   */
  policyGenerationId: string | undefined;

  /**
   * <p>The unique identifier of the policy engine associated with the policy generation request. This provides the context for the generation operation and ensures assets are retrieved from the correct policy engine.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>A pagination token returned from a previous <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicyGenerationAssets.html">ListPolicyGenerationAssets</a> call. Use this token to retrieve the next page of assets when the response is paginated due to large numbers of generated policy options.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of policy generation assets to return in a single response. If not specified, the default is 10 assets per page, with a maximum of 100 per page. This helps control response size when dealing with policy generations that produce many alternative policy options.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Represents a Cedar policy statement within the AgentCore Policy system. Cedar is a policy language designed for authorization that provides human-readable, analyzable, and high-performance policy evaluation for controlling agent behavior and access decisions. </p>
 * @public
 */
export interface CedarPolicy {
  /**
   * <p>The Cedar policy statement that defines the authorization logic. This statement follows Cedar syntax and specifies principals, actions, resources, and conditions that determine when access should be allowed or denied.</p>
   * @public
   */
  statement: string | undefined;
}

/**
 * <p>An AgentCore Cedar or Dogwood policy statement, which supports plain Cedar policies, temporal policies, and guardrails definitions.</p>
 * @public
 */
export interface PolicyStatement {
  /**
   * <p>The body of the AgentCore Cedar or Dogwood policy statement. Contains the policy logic, which can be a Cedar policy, a temporal policy, or a guardrails definition.</p>
   * @public
   */
  statement: string | undefined;
}

/**
 * <p>Represents the information identifying a generated policy asset from the AI-powered policy generation process within the AgentCore Policy system. Each asset contains a Dogwood policy statement generated from natural language input, along with associated metadata and analysis findings to help users evaluate and select the most appropriate policy option.</p>
 * @public
 */
export interface PolicyGenerationDetails {
  /**
   * <p>The unique identifier for this policy generation request.</p>
   * @public
   */
  policyGenerationId: string | undefined;

  /**
   * <p>The unique identifier for this generated policy asset within the policy generation request.</p>
   * @public
   */
  policyGenerationAssetId: string | undefined;
}

/**
 * <p>Represents the definition structure for policies within the AgentCore Policy system. This structure encapsulates different policy formats and languages that can be used to define access control rules.</p>
 * @public
 */
export type PolicyDefinition =
  | PolicyDefinition.CedarMember
  | PolicyDefinition.PolicyMember
  | PolicyDefinition.PolicyGenerationMember
  | PolicyDefinition.$UnknownMember;

/**
 * @public
 */
export namespace PolicyDefinition {
  /**
   * <p>The Cedar policy definition within the policy definition structure. This contains the Cedar policy statement that defines the authorization logic using Cedar's human-readable, analyzable policy language. Cedar policies specify principals (who can access), actions (what operations are allowed), resources (what can be accessed), and optional conditions for fine-grained control. Cedar provides a formal policy language designed for authorization with deterministic evaluation, making policies testable, reviewable, and auditable. All Cedar policies follow a default-deny model where actions are denied unless explicitly permitted, and forbid policies always override permit policies.</p>
   * @public
   */
  export interface CedarMember {
    cedar: CedarPolicy;
    policyGeneration?: never;
    policy?: never;
    $unknown?: never;
  }

  /**
   * <p>The generated policy asset information within the policy definition structure. This contains information identifying a generated policy asset from the AI-powered policy generation process within the AgentCore Policy system. Each asset contains a Dogwood policy statement generated from natural language input, along with associated metadata and analysis findings to help users evaluate and select the most appropriate policy option.</p>
   * @public
   */
  export interface PolicyGenerationMember {
    cedar?: never;
    policyGeneration: PolicyGenerationDetails;
    policy?: never;
    $unknown?: never;
  }

  /**
   * <p>The Dogwood policy statement that defines the access control rules. This policy definition can include Dogwood policies and supports temporal conditions and information providers such as guardrails.</p>
   * @public
   */
  export interface PolicyMember {
    cedar?: never;
    policyGeneration?: never;
    policy: PolicyStatement;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    cedar?: never;
    policyGeneration?: never;
    policy?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    cedar: (value: CedarPolicy) => T;
    policyGeneration: (value: PolicyGenerationDetails) => T;
    policy: (value: PolicyStatement) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Represents a finding or issue discovered during policy generation or validation. Findings provide insights about potential problems, recommendations, or validation results from policy analysis operations. Finding types include: VALID (policy is ready to use), INVALID (policy has validation errors that must be fixed), NOT_TRANSLATABLE (input couldn't be converted to policy), ALLOW_ALL (policy would allow all actions, potential security risk), ALLOW_NONE (policy would allow no actions, unusable), DENY_ALL (policy would deny all actions, may be too restrictive), and DENY_NONE (policy would deny no actions, ineffective). Review all findings before creating policies from generated assets to ensure they match your security requirements.</p>
 * @public
 */
export interface Finding {
  /**
   * <p>The type or category of the finding. This classifies the finding as an error, warning, recommendation, or informational message to help users understand the severity and nature of the issue.</p>
   * @public
   */
  type?: FindingType | undefined;

  /**
   * <p>A human-readable description of the finding. This provides detailed information about the issue, recommendation, or validation result to help users understand and address the finding. </p>
   * @public
   */
  description?: string | undefined;
}

/**
 * <p>Represents a generated policy asset from the AI-powered policy generation process within the AgentCore Policy system. Each asset contains a Dogwood policy statement generated from natural language input, along with associated metadata and analysis findings to help users evaluate and select the most appropriate policy option.</p>
 * @public
 */
export interface PolicyGenerationAsset {
  /**
   * <p>The unique identifier for this generated policy asset within the policy generation request. This ID can be used to reference specific generated policy options when creating actual policies from the generation results.</p>
   * @public
   */
  policyGenerationAssetId: string | undefined;

  /**
   * <p>Represents the definition structure for policies within the AgentCore Policy system. This structure encapsulates different policy formats and languages that can be used to define access control rules.</p>
   * @public
   */
  definition?: PolicyDefinition | undefined;

  /**
   * <p>The portion of the original natural language input that this generated policy asset addresses. This helps users understand which part of their policy description was translated into this specific Dogwood policy statement, enabling better policy selection and refinement. When a single natural language input describes multiple authorization requirements, the generation process creates separate policy assets for each requirement, with each asset's rawTextFragment showing which requirement it addresses. Use this mapping to verify that all parts of your natural language input were correctly translated into Dogwood policies.</p>
   * @public
   */
  rawTextFragment: string | undefined;

  /**
   * <p>Analysis findings and insights related to this specific generated policy asset. These findings may include validation results, potential issues, or recommendations for improvement to help users evaluate the quality and appropriateness of the generated policy.</p>
   * @public
   */
  findings: Finding[] | undefined;
}

/**
 * @public
 */
export interface ListPolicyGenerationAssetsResponse {
  /**
   * <p>An array of generated policy assets including Dogwood policies and related artifacts from the AI-powered policy generation process. Each asset represents a different policy option or variation generated from the original natural language input.</p>
   * @public
   */
  policyGenerationAssets?: PolicyGenerationAsset[] | undefined;

  /**
   * <p>A pagination token that can be used in subsequent <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicyGenerationAssets.html">ListPolicyGenerationAssets</a> calls to retrieve additional assets. This token is only present when there are more generated policy assets available beyond the current response.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPolicyGenerationsRequest {
  /**
   * <p>A pagination token for retrieving additional policy generations when results are paginated.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of policy generations to return in a single response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The identifier of the policy engine whose policy generations to retrieve.</p>
   * @public
   */
  policyEngineId: string | undefined;
}

/**
 * <p>Represents a policy generation request within the AgentCore Policy system. Tracks the AI-powered conversion of natural language descriptions into Dogwood policy statements, enabling users to author policies by describing authorization requirements in plain English. The generation process analyzes the natural language input along with the Gateway's tool context and Cedar schema to produce one or more validated policy options. Each generation request tracks the status of the conversion process and maintains findings about the generated policies, including validation results and potential issues. Generated policy assets remain available for one week after successful generation, allowing time to review and create policies from the generated options.</p>
 * @public
 */
export interface PolicyGeneration {
  /**
   * <p>The identifier of the policy engine associated with this generation request.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The unique identifier for this policy generation request.</p>
   * @public
   */
  policyGenerationId: string | undefined;

  /**
   * <p>The customer-assigned name for this policy generation request.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ARN of this policy generation request.</p>
   * @public
   */
  policyGenerationArn: string | undefined;

  /**
   * <p>The resource information associated with this policy generation.</p>
   * @public
   */
  resource: Resource | undefined;

  /**
   * <p>The timestamp when this policy generation request was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when this policy generation was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The current status of this policy generation request.</p>
   * @public
   */
  status: PolicyGenerationStatus | undefined;

  /**
   * <p>Findings and insights from this policy generation process.</p>
   * @public
   */
  findings?: string | undefined;

  /**
   * <p>Additional information about the generation status.</p>
   * @public
   */
  statusReasons: string[] | undefined;
}

/**
 * @public
 */
export interface ListPolicyGenerationsResponse {
  /**
   * <p>An array of policy generation objects that match the specified criteria.</p>
   * @public
   */
  policyGenerations: PolicyGeneration[] | undefined;

  /**
   * <p>A pagination token for retrieving additional policy generations if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPolicyGenerationSummariesRequest {
  /**
   * <p>A pagination token returned from a previous <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicyGenerationSummaries.html">ListPolicyGenerationSummaries</a> call. Use this token to retrieve the next page of results when the response is paginated.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of policy generation summaries to return in a single response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The identifier of the policy engine whose policy generation summaries to retrieve.</p>
   * @public
   */
  policyEngineId: string | undefined;
}

/**
 * <p>Represents a metadata-only summary of a policy generation resource. This structure contains resource identifiers, status, timestamps, and findings without customer-encrypted fields such as status reasons. Policy generation summaries are returned by operations that do not require access to the customer's KMS key.</p>
 * @public
 */
export interface PolicyGenerationSummary {
  /**
   * <p>The identifier of the policy engine associated with this generation request.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The unique identifier for this policy generation request.</p>
   * @public
   */
  policyGenerationId: string | undefined;

  /**
   * <p>The customer-assigned name for this policy generation request.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ARN of this policy generation request.</p>
   * @public
   */
  policyGenerationArn: string | undefined;

  /**
   * <p>The resource information associated with this policy generation.</p>
   * @public
   */
  resource: Resource | undefined;

  /**
   * <p>The timestamp when this policy generation request was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when this policy generation was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The current status of this policy generation request.</p>
   * @public
   */
  status: PolicyGenerationStatus | undefined;

  /**
   * <p>Findings and insights from this policy generation process.</p>
   * @public
   */
  findings?: string | undefined;
}

/**
 * @public
 */
export interface ListPolicyGenerationSummariesResponse {
  /**
   * <p>An array of policy generation summary objects that match the specified criteria. Each summary contains resource identifiers, status, timestamps, and findings without customer-encrypted content.</p>
   * @public
   */
  policyGenerations: PolicyGenerationSummary[] | undefined;

  /**
   * <p>A pagination token that can be used in subsequent <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicyGenerationSummaries.html">ListPolicyGenerationSummaries</a> calls to retrieve additional results. This token is only present when there are more results available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Represents content input for policy generation operations. This structure encapsulates the natural language descriptions or other content formats that are used as input for AI-powered policy generation.</p>
 * @public
 */
export type Content =
  | Content.RawTextMember
  | Content.$UnknownMember;

/**
 * @public
 */
export namespace Content {
  /**
   * <p>The raw text content containing natural language descriptions of desired policy behavior. This text is processed by AI to generate corresponding Dogwood policy statements that match the described intent.</p>
   * @public
   */
  export interface RawTextMember {
    rawText: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    rawText?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    rawText: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface StartPolicyGenerationRequest {
  /**
   * <p>The identifier of the policy engine that provides the context for policy generation. This engine's schema and tool context are used to ensure generated policies are valid and applicable.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The resource information that provides context for policy generation. This helps the AI understand the target resources and generate appropriate access control rules.</p>
   * @public
   */
  resource: Resource | undefined;

  /**
   * <p>The natural language description of the desired policy behavior. This content is processed by AI to generate corresponding Dogwood policy statements that match the described intent.</p>
   * @public
   */
  content: Content | undefined;

  /**
   * <p>A customer-assigned name for the policy generation request. This helps track and identify generation operations, especially when running multiple generations simultaneously.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure the idempotency of the request. The Amazon Web Services SDK automatically generates this token, so you don't need to provide it in most cases. If you retry a request with the same client token, the service returns the same response without starting a duplicate generation.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartPolicyGenerationResponse {
  /**
   * <p>The identifier of the policy engine associated with the started policy generation. </p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The unique identifier assigned to the policy generation request for tracking progress. </p>
   * @public
   */
  policyGenerationId: string | undefined;

  /**
   * <p>The customer-assigned name for the policy generation request.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ARN of the created policy generation request.</p>
   * @public
   */
  policyGenerationArn: string | undefined;

  /**
   * <p>The resource information associated with the policy generation request.</p>
   * @public
   */
  resource: Resource | undefined;

  /**
   * <p>The timestamp when the policy generation request was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy generation was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The initial status of the policy generation request.</p>
   * @public
   */
  status: PolicyGenerationStatus | undefined;

  /**
   * <p>Initial findings from the policy generation process.</p>
   * @public
   */
  findings?: string | undefined;

  /**
   * <p>Additional information about the generation status.</p>
   * @public
   */
  statusReasons: string[] | undefined;
}

/**
 * @public
 */
export interface CreatePolicyRequest {
  /**
   * <p>The customer-assigned immutable name for the policy. Must be unique within the account. This name is used for policy identification and cannot be changed after creation.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The Cedar or Dogwood policy statement that defines the access control rules. This contains the actual policy logic written in Cedar or Dogwood, specifying effect (permit or forbid), principals, actions, resources, and conditions for agent behavior control.</p>
   * @public
   */
  definition: PolicyDefinition | undefined;

  /**
   * <p>A human-readable description of the policy's purpose and functionality (1-4,096 characters). This helps policy administrators understand the policy's intent, business rules, and operational scope. Use this field to document why the policy exists, what business requirement it addresses, and any special considerations for maintenance. Clear descriptions are essential for policy governance, auditing, and troubleshooting.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The validation mode for the policy creation. Determines how Cedar analyzer validation results are handled during policy creation. FAIL_ON_ANY_FINDINGS (default) runs the Cedar analyzer to validate the policy against the Cedar schema and tool context, failing creation if the analyzer detects any validation issues to ensure strict conformance. IGNORE_ALL_FINDINGS runs the Cedar analyzer but allows policy creation even if validation issues are detected, useful for testing or when the policy schema is evolving. Use FAIL_ON_ANY_FINDINGS for production policies to ensure correctness, and IGNORE_ALL_FINDINGS only when you understand and accept the analyzer findings.</p>
   * @public
   */
  validationMode?: PolicyValidationMode | undefined;

  /**
   * <p>The enforcement mode for the policy. Run this policy in <code>LOG_ONLY</code> mode to collect data on how it affects your application. Once you are satisfied with the data gathered, switch the policy to <code>ACTIVE</code>. Defaults to <code>ACTIVE</code>.</p>
   * @public
   */
  enforcementMode?: EnforcementMode | undefined;

  /**
   * <p>The identifier of the policy engine which contains this policy. Policy engines group related policies and provide the execution context for policy evaluation.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure the idempotency of the request. The Amazon Web Services SDK automatically generates this token, so you don't need to provide it in most cases. If you retry a request with the same client token, the service returns the same response without creating a duplicate policy.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreatePolicyResponse {
  /**
   * <p>The unique identifier for the created policy. This is a system-generated identifier consisting of the user name plus a 10-character generated suffix, used for all subsequent policy operations.</p>
   * @public
   */
  policyId: string | undefined;

  /**
   * <p>The customer-assigned name of the created policy. This matches the name provided in the request and serves as the human-readable identifier for the policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The identifier of the policy engine that manages this policy. This confirms the policy engine assignment and is used for policy evaluation routing.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The timestamp when the policy was created. This is automatically set by the service and used for auditing and lifecycle management.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy was last updated. For newly created policies, this matches the createdAt timestamp.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the created policy. This globally unique identifier can be used for cross-service references and IAM policy statements.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The current status of the policy. A status of <code>ACTIVE</code> indicates the policy is ready for use.</p>
   * @public
   */
  status: PolicyStatus | undefined;

  /**
   * <p>The enforcement mode of the created policy.</p>
   * @public
   */
  enforcementMode?: EnforcementMode | undefined;

  /**
   * <p>The Cedar or Dogwood policy statement that was created. This is the validated policy definition that will be used for agent behavior control and access decisions.</p>
   * @public
   */
  definition: PolicyDefinition | undefined;

  /**
   * <p>The human-readable description of the policy's purpose and functionality. This helps administrators understand and manage the policy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Additional information about the policy status. This provides details about any failures or the current state of the policy creation process.</p>
   * @public
   */
  statusReasons: string[] | undefined;
}

/**
 * @public
 */
export interface DeletePolicyRequest {
  /**
   * <p>The identifier of the policy engine that manages the policy to be deleted. This ensures the policy is deleted from the correct policy engine context.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The unique identifier of the policy to be deleted. This must be a valid policy ID that exists within the specified policy engine.</p>
   * @public
   */
  policyId: string | undefined;
}

/**
 * @public
 */
export interface DeletePolicyResponse {
  /**
   * <p>The unique identifier of the policy being deleted. This confirms which policy the deletion operation targets.</p>
   * @public
   */
  policyId: string | undefined;

  /**
   * <p>The customer-assigned name of the deleted policy. This confirms which policy was successfully removed from the system and matches the name that was originally assigned during policy creation.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The identifier of the policy engine from which the policy was deleted. This confirms the policy engine context for the deletion operation.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The timestamp when the deleted policy was originally created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the deleted policy was last modified before deletion. This tracks the final state of the policy before it was removed from the system.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the deleted policy. This globally unique identifier confirms which policy resource was successfully removed.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The status of the policy deletion operation. This provides information about any issues that occurred during the deletion process.</p>
   * @public
   */
  status: PolicyStatus | undefined;

  /**
   * <p>The enforcement mode of the deleted policy.</p>
   * @public
   */
  enforcementMode?: EnforcementMode | undefined;

  /**
   * <p>Represents the definition structure for policies within the AgentCore Policy system. This structure encapsulates different policy formats and languages that can be used to define access control rules.</p>
   * @public
   */
  definition: PolicyDefinition | undefined;

  /**
   * <p>The human-readable description of the deleted policy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Additional information about the deletion status. This provides details about the deletion process or any issues that may have occurred.</p>
   * @public
   */
  statusReasons: string[] | undefined;
}

/**
 * @public
 */
export interface GetPolicyRequest {
  /**
   * <p>The identifier of the policy engine that manages the policy to be retrieved.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The unique identifier of the policy to be retrieved. This must be a valid policy ID that exists within the specified policy engine.</p>
   * @public
   */
  policyId: string | undefined;
}

/**
 * @public
 */
export interface GetPolicyResponse {
  /**
   * <p>The unique identifier of the retrieved policy. This matches the policy ID provided in the request and serves as the system identifier for the policy.</p>
   * @public
   */
  policyId: string | undefined;

  /**
   * <p>The customer-assigned name of the policy. This is the human-readable identifier that was specified when the policy was created.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The identifier of the policy engine that manages this policy. This confirms the policy engine context for the retrieved policy.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The timestamp when the policy was originally created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy was last modified. This tracks the most recent changes to the policy configuration.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the policy. This globally unique identifier can be used for cross-service references and IAM policy statements.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The current status of the policy.</p>
   * @public
   */
  status: PolicyStatus | undefined;

  /**
   * <p>The current enforcement mode of the policy.</p>
   * @public
   */
  enforcementMode?: EnforcementMode | undefined;

  /**
   * <p>The Cedar or Dogwood policy statement that defines the access control rules. This contains the actual policy logic used for agent behavior control and access decisions.</p>
   * @public
   */
  definition: PolicyDefinition | undefined;

  /**
   * <p>The human-readable description of the policy's purpose and functionality. This helps administrators understand and manage the policy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Additional information about the policy status. This provides details about any failures or the current state of the policy.</p>
   * @public
   */
  statusReasons: string[] | undefined;
}

/**
 * @public
 */
export interface GetPolicySummaryRequest {
  /**
   * <p>The identifier of the policy engine that manages the policy to retrieve the summary for.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The unique identifier of the policy to retrieve the summary for. This must be a valid policy ID that exists within the specified policy engine.</p>
   * @public
   */
  policyId: string | undefined;
}

/**
 * @public
 */
export interface GetPolicySummaryResponse {
  /**
   * <p>The unique identifier of the policy.</p>
   * @public
   */
  policyId: string | undefined;

  /**
   * <p>The customer-assigned name of the policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The identifier of the policy engine that manages this policy.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The timestamp when the policy was originally created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy was last modified.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the policy.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The current status of the policy.</p>
   * @public
   */
  status: PolicyStatus | undefined;

  /**
   * <p>The current enforcement mode of the policy.</p>
   * @public
   */
  enforcementMode?: EnforcementMode | undefined;
}

/**
 * @public
 */
export interface ListPoliciesRequest {
  /**
   * <p>A pagination token returned from a previous <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicies.html">ListPolicies</a> call. Use this token to retrieve the next page of results when the response is paginated.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of policies to return in a single response. If not specified, the default is 10 policies per page, with a maximum of 100 per page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The identifier of the policy engine whose policies to retrieve.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>Optional filter to list policies that apply to a specific resource scope or resource type. This helps narrow down policy results to those relevant for particular Amazon Web Services resources, agent tools, or operational contexts within the policy engine ecosystem.</p>
   * @public
   */
  targetResourceScope?: string | undefined;
}

/**
 * <p>Represents a complete policy resource within the AgentCore Policy system. Policies are ARN-able resources that contain Cedar or Dogwood policy statements and associated metadata for controlling agent behavior and access decisions. Each policy belongs to a policy engine and defines fine-grained authorization rules that are evaluated in real-time as agents interact with tools through Gateway. Policies use Cedar or Dogwood to specify who (principals based on OAuth claims like username, role, or scope) can perform what actions (tool calls) on which resources (Gateways), with optional conditions for attribute-based access control. Multiple policies can apply to a single request, with forbid-wins semantics ensuring that security restrictions are never accidentally overridden.</p>
 * @public
 */
export interface Policy {
  /**
   * <p>The unique identifier for the policy. This system-generated identifier consists of the user name plus a 10-character generated suffix and serves as the primary key for policy operations.</p>
   * @public
   */
  policyId: string | undefined;

  /**
   * <p>The customer-assigned immutable name for the policy. This human-readable identifier must be unique within the account and cannot exceed 48 characters.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The identifier of the policy engine that manages this policy. This establishes the policy engine context for policy evaluation and management.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The timestamp when the policy was originally created. This is automatically set by the service and used for auditing and lifecycle management.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy was last modified. This tracks the most recent changes to the policy configuration or metadata.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the policy. This globally unique identifier can be used for cross-service references and IAM policy statements.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The current status of the policy.</p>
   * @public
   */
  status: PolicyStatus | undefined;

  /**
   * <p>The current enforcement mode of the policy.</p>
   * @public
   */
  enforcementMode?: EnforcementMode | undefined;

  /**
   * <p>The Cedar or Dogwood policy statement that defines the access control rules. This contains the actual policy logic used for agent behavior control and access decisions.</p>
   * @public
   */
  definition: PolicyDefinition | undefined;

  /**
   * <p>A human-readable description of the policy's purpose and functionality. Limited to 4,096 characters, this helps administrators understand and manage the policy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Additional information about the policy status. This provides details about any failures or the current state of the policy lifecycle.</p>
   * @public
   */
  statusReasons: string[] | undefined;
}

/**
 * @public
 */
export interface ListPoliciesResponse {
  /**
   * <p>An array of policy objects that match the specified criteria. Each policy object contains the policy metadata, status, and key identifiers for further operations.</p>
   * @public
   */
  policies: Policy[] | undefined;

  /**
   * <p>A pagination token that can be used in subsequent ListPolicies calls to retrieve additional results. This token is only present when there are more results available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPolicySummariesRequest {
  /**
   * <p>A pagination token returned from a previous <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicySummaries.html">ListPolicySummaries</a> call. Use this token to retrieve the next page of results when the response is paginated.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of policy summaries to return in a single response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The identifier of the policy engine whose policy summaries to retrieve.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>Optional filter to list policy summaries that apply to a specific resource scope or resource type. This helps narrow down results to those relevant for particular Amazon Web Services resources, agent tools, or operational contexts within the policy engine ecosystem.</p>
   * @public
   */
  targetResourceScope?: string | undefined;
}

/**
 * <p>Represents a metadata-only summary of a policy resource. This structure contains resource identifiers, status, and timestamps without customer-encrypted fields such as definition, description, or status reasons. Policy summaries are returned by operations that do not require access to the customer's KMS key.</p>
 * @public
 */
export interface PolicySummary {
  /**
   * <p>The unique identifier for the policy.</p>
   * @public
   */
  policyId: string | undefined;

  /**
   * <p>The customer-assigned name of the policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The identifier of the policy engine that manages this policy.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The timestamp when the policy was originally created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy was last modified.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the policy.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The current status of the policy.</p>
   * @public
   */
  status: PolicyStatus | undefined;

  /**
   * <p>The current enforcement mode of the policy.</p>
   * @public
   */
  enforcementMode?: EnforcementMode | undefined;
}

/**
 * @public
 */
export interface ListPolicySummariesResponse {
  /**
   * <p>An array of policy summary objects that match the specified criteria. Each summary contains resource identifiers, status, and timestamps without customer-encrypted content.</p>
   * @public
   */
  policies: PolicySummary[] | undefined;

  /**
   * <p>A pagination token that can be used in subsequent <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicySummaries.html">ListPolicySummaries</a> calls to retrieve additional results. This token is only present when there are more results available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePolicyRequest {
  /**
   * <p>The identifier of the policy engine that manages the policy to be updated. This ensures the policy is updated within the correct policy engine context.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The unique identifier of the policy to be updated. This must be a valid policy ID that exists within the specified policy engine.</p>
   * @public
   */
  policyId: string | undefined;

  /**
   * <p>The new human-readable description for the policy. This optional field allows updating the policy's documentation while keeping the same policy logic.</p>
   * @public
   */
  description?: UpdatedDescription | undefined;

  /**
   * <p>The new Cedar or Dogwood policy statement that defines the access control rules. This replaces the existing policy definition with new logic while maintaining the policy's identity.</p>
   * @public
   */
  definition?: PolicyDefinition | undefined;

  /**
   * <p>The validation mode for the policy update. Determines how Cedar analyzer validation results are handled during policy updates. FAIL_ON_ANY_FINDINGS runs the Cedar analyzer and fails the update if validation issues are detected, ensuring the policy conforms to the Cedar schema and tool context. IGNORE_ALL_FINDINGS runs the Cedar analyzer but allows updates despite validation warnings. Use FAIL_ON_ANY_FINDINGS to ensure policy correctness during updates, especially when modifying policy logic or conditions.</p>
   * @public
   */
  validationMode?: PolicyValidationMode | undefined;

  /**
   * <p>The enforcement mode for the policy. Run this policy in <code>LOG_ONLY</code> mode to collect data on how it affects your application. Once you are satisfied with the data gathered, switch the policy to <code>ACTIVE</code>. If you omit this field, the policy's existing enforcement mode is unchanged.</p>
   * @public
   */
  enforcementMode?: EnforcementMode | undefined;
}

/**
 * @public
 */
export interface UpdatePolicyResponse {
  /**
   * <p>The unique identifier of the updated policy.</p>
   * @public
   */
  policyId: string | undefined;

  /**
   * <p>The name of the updated policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The identifier of the policy engine managing the updated policy.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The original creation timestamp of the policy.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The ARN of the updated policy.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The current status of the updated policy.</p>
   * @public
   */
  status: PolicyStatus | undefined;

  /**
   * <p>The current enforcement mode of the updated policy.</p>
   * @public
   */
  enforcementMode?: EnforcementMode | undefined;

  /**
   * <p>The updated Cedar or Dogwood policy statement.</p>
   * @public
   */
  definition: PolicyDefinition | undefined;

  /**
   * <p>The updated description of the policy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Additional information about the update status.</p>
   * @public
   */
  statusReasons: string[] | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource for which to create or update the resource policy.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The resource policy to create or update.</p>
   * @public
   */
  policy: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyResponse {
  /**
   * <p>The resource policy that was created or updated.</p>
   * @public
   */
  policy: string | undefined;
}

/**
 * <p>A custom descriptor for a registry record. Use this for resources such as APIs, Lambda functions, or servers that do not conform to a standard protocol like MCP or A2A.</p>
 * @public
 */
export interface CustomDescriptor {
  /**
   * <p>The custom descriptor content as a valid JSON document. You can define any custom schema that describes your resource.</p>
   * @public
   */
  inlineContent?: string | undefined;
}

/**
 * <p>The server definition for an MCP descriptor. Contains the schema version and inline content for the MCP server configuration.</p>
 * @public
 */
export interface ServerDefinition {
  /**
   * <p>The schema version of the server definition based on the MCP protocol specification. If not specified, the version is auto-detected from the content.</p>
   * @public
   */
  schemaVersion?: string | undefined;

  /**
   * <p>The JSON content containing the MCP server definition, conforming to the MCP protocol specification.</p>
   * @public
   */
  inlineContent?: string | undefined;
}

/**
 * <p>The tools definition for an MCP descriptor. Contains the protocol version and inline content describing the available tools.</p>
 * @public
 */
export interface ToolsDefinition {
  /**
   * <p>The protocol version of the tools definition based on the MCP protocol specification. If not specified, the version is auto-detected from the content.</p>
   * @public
   */
  protocolVersion?: string | undefined;

  /**
   * <p>The JSON content containing the MCP tools definition, conforming to the MCP protocol specification.</p>
   * @public
   */
  inlineContent?: string | undefined;
}

/**
 * <p>The Model Context Protocol (MCP) descriptor for a registry record. Contains the server definition and tools definition for an MCP-compatible server. The schema is validated against the MCP protocol specification.</p>
 * @public
 */
export interface McpDescriptor {
  /**
   * <p>The MCP server definition, containing the server configuration and schema as defined by the MCP protocol specification.</p>
   * @public
   */
  server?: ServerDefinition | undefined;

  /**
   * <p>The MCP tools definition, containing the tools available on the MCP server as defined by the MCP protocol specification.</p>
   * @public
   */
  tools?: ToolsDefinition | undefined;
}

/**
 * <p>Contains descriptor-type-specific configurations for a registry record. Only the descriptor matching the record's <code>descriptorType</code> should be populated.</p>
 * @public
 */
export interface Descriptors {
  /**
   * <p>The Model Context Protocol (MCP) descriptor configuration. Use this when the <code>descriptorType</code> is <code>MCP</code>.</p>
   * @public
   */
  mcp?: McpDescriptor | undefined;

  /**
   * <p>The Agent-to-Agent (A2A) protocol descriptor configuration. Use this when the <code>descriptorType</code> is <code>A2A</code>.</p>
   * @public
   */
  a2a?: A2aDescriptor | undefined;

  /**
   * <p>The custom descriptor configuration. Use this when the <code>descriptorType</code> is <code>CUSTOM</code>.</p>
   * @public
   */
  custom?: CustomDescriptor | undefined;

  /**
   * <p>The agent skills descriptor configuration. Use this when the <code>descriptorType</code> is <code>AGENT_SKILLS</code>.</p>
   * @public
   */
  agentSkills?: AgentSkillsDescriptor | undefined;
}

/**
 * <p>IAM credential provider configuration for authenticating with an external source using SigV4 signing during synchronization.</p>
 * @public
 */
export interface RegistryRecordIamCredentialProvider {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role to assume for SigV4 signing.</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>The SigV4 signing service name (for example, <code>execute-api</code> or <code>bedrock-agentcore</code>).</p>
   * @public
   */
  service?: string | undefined;

  /**
   * <p>The Amazon Web Services region for SigV4 signing (for example, <code>us-west-2</code>). If not specified, the region is extracted from the MCP server URL hostname, with fallback to the service's own region.</p>
   * @public
   */
  region?: string | undefined;
}

/**
 * <p>OAuth credential provider configuration for authenticating with an external source during synchronization.</p>
 * @public
 */
export interface RegistryRecordOAuthCredentialProvider {
  /**
   * <p>The Amazon Resource Name (ARN) of the OAuth credential provider resource.</p>
   * @public
   */
  providerArn: string | undefined;

  /**
   * <p>The OAuth grant type. Currently only <code>CLIENT_CREDENTIALS</code> is supported.</p>
   * @public
   */
  grantType?: RegistryRecordOAuthGrantType | undefined;

  /**
   * <p>The OAuth scopes to request during authentication.</p>
   * @public
   */
  scopes?: string[] | undefined;

  /**
   * <p>Additional custom parameters for the OAuth flow.</p>
   * @public
   */
  customParameters?: Record<string, string> | undefined;
}

/**
 * <p>Union of supported credential provider types for registry record synchronization.</p>
 * @public
 */
export type RegistryRecordCredentialProviderUnion =
  | RegistryRecordCredentialProviderUnion.IamCredentialProviderMember
  | RegistryRecordCredentialProviderUnion.OauthCredentialProviderMember
  | RegistryRecordCredentialProviderUnion.$UnknownMember;

/**
 * @public
 */
export namespace RegistryRecordCredentialProviderUnion {
  /**
   * <p>The OAuth credential provider configuration for authenticating with the external source.</p>
   * @public
   */
  export interface OauthCredentialProviderMember {
    oauthCredentialProvider: RegistryRecordOAuthCredentialProvider;
    iamCredentialProvider?: never;
    $unknown?: never;
  }

  /**
   * <p>The IAM credential provider configuration for authenticating with the external source using SigV4 signing.</p>
   * @public
   */
  export interface IamCredentialProviderMember {
    oauthCredentialProvider?: never;
    iamCredentialProvider: RegistryRecordIamCredentialProvider;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    oauthCredentialProvider?: never;
    iamCredentialProvider?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    oauthCredentialProvider: (value: RegistryRecordOAuthCredentialProvider) => T;
    iamCredentialProvider: (value: RegistryRecordIamCredentialProvider) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A pairing of a credential provider type with its corresponding provider details for authenticating with external sources.</p>
 * @public
 */
export interface RegistryRecordCredentialProviderConfiguration {
  /**
   * <p>The type of credential provider.</p> <ul> <li> <p> <code>OAUTH</code> - OAuth-based authentication.</p> </li> <li> <p> <code>IAM</code> - Amazon Web Services IAM-based authentication using SigV4 signing.</p> </li> </ul>
   * @public
   */
  credentialProviderType: RegistryRecordCredentialProviderType | undefined;

  /**
   * <p>The credential provider configuration details. The structure depends on the <code>credentialProviderType</code>.</p>
   * @public
   */
  credentialProvider: RegistryRecordCredentialProviderUnion | undefined;
}

/**
 * <p>Configuration for synchronizing from a URL-based MCP server.</p>
 * @public
 */
export interface FromUrlSynchronizationConfiguration {
  /**
   * <p>The HTTPS URL of the MCP server to synchronize from.</p>
   * @public
   */
  url: string | undefined;

  /**
   * <p>Optional list of credential provider configurations for authenticating with the MCP server. At most one credential provider configuration can be specified.</p>
   * @public
   */
  credentialProviderConfigurations?: RegistryRecordCredentialProviderConfiguration[] | undefined;
}

/**
 * <p>Configuration for synchronizing registry record metadata from an external source.</p>
 * @public
 */
export interface SynchronizationConfiguration {
  /**
   * <p>Configuration for synchronizing from a URL-based source.</p>
   * @public
   */
  fromUrl?: FromUrlSynchronizationConfiguration | undefined;
}

/**
 * @public
 */
export interface CreateRegistryRecordRequest {
  /**
   * <p>The identifier of the registry where the record will be created. You can specify either the Amazon Resource Name (ARN) or the ID of the registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The name of the registry record.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of the registry record.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The descriptor type of the registry record.</p> <ul> <li> <p> <code>MCP</code> - Model Context Protocol descriptor for MCP-compatible servers and tools.</p> </li> <li> <p> <code>A2A</code> - Agent-to-Agent protocol descriptor.</p> </li> <li> <p> <code>CUSTOM</code> - Custom descriptor type for resources such as APIs, Lambda functions, or servers not conforming to a standard protocol.</p> </li> <li> <p> <code>AGENT_SKILLS</code> - Agent skills descriptor for defining agent skill definitions.</p> </li> </ul>
   * @public
   */
  descriptorType: DescriptorType | undefined;

  /**
   * <p>The descriptor-type-specific configuration containing the resource schema and metadata. The structure of this field depends on the <code>descriptorType</code> you specify.</p>
   * @public
   */
  descriptors?: Descriptors | undefined;

  /**
   * <p>The version of the registry record. Use this to track different versions of the record's content.</p>
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * <p>The type of synchronization to use for keeping the record metadata up to date from an external source. Possible values include <code>FROM_URL</code> and <code>NONE</code>.</p>
   * @public
   */
  synchronizationType?: SynchronizationType | undefined;

  /**
   * <p>The configuration for synchronizing registry record metadata from an external source, such as a URL-based MCP server.</p>
   * @public
   */
  synchronizationConfiguration?: SynchronizationConfiguration | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateRegistryRecordResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the created registry record.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The status of the registry record. Set to <code>CREATING</code> while the asynchronous workflow is in progress.</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;
}

/**
 * @public
 */
export interface DeleteRegistryRecordRequest {
  /**
   * <p>The identifier of the registry containing the record. You can specify either the Amazon Resource Name (ARN) or the ID of the registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record to delete. You can specify either the Amazon Resource Name (ARN) or the ID of the record.</p>
   * @public
   */
  recordId: string | undefined;
}

/**
 * @public
 */
export interface DeleteRegistryRecordResponse {}

/**
 * @public
 */
export interface GetRegistryRecordRequest {
  /**
   * <p>The identifier of the registry containing the record. You can specify either the Amazon Resource Name (ARN) or the ID of the registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record to retrieve. You can specify either the Amazon Resource Name (ARN) or the ID of the record.</p>
   * @public
   */
  recordId: string | undefined;
}

/**
 * @public
 */
export interface GetRegistryRecordResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the registry that contains the record.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the registry record.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The unique identifier of the registry record.</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The name of the registry record.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the registry record.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The descriptor type of the registry record. Possible values are <code>MCP</code>, <code>A2A</code>, <code>CUSTOM</code>, and <code>AGENT_SKILLS</code>.</p>
   * @public
   */
  descriptorType: DescriptorType | undefined;

  /**
   * <p>The descriptor-type-specific configuration containing the resource schema and metadata. For details, see the <code>Descriptors</code> data type.</p>
   * @public
   */
  descriptors: Descriptors | undefined;

  /**
   * <p>The version of the registry record.</p>
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * <p>The current status of the registry record. Possible values include <code>CREATING</code>, <code>DRAFT</code>, <code>APPROVED</code>, <code>PENDING_APPROVAL</code>, <code>REJECTED</code>, <code>DEPRECATED</code>, <code>UPDATING</code>, <code>CREATE_FAILED</code>, and <code>UPDATE_FAILED</code>. A record transitions from <code>CREATING</code> to <code>DRAFT</code>, then to <code>PENDING_APPROVAL</code> (via <code>SubmitRegistryRecordForApproval</code>), and finally to <code>APPROVED</code> upon approval.</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * <p>The timestamp when the registry record was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the registry record was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The reason for the current status, typically set when the status is a failure state.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The type of synchronization used for this record.</p>
   * @public
   */
  synchronizationType?: SynchronizationType | undefined;

  /**
   * <p>The configuration for synchronizing registry record metadata from an external source.</p>
   * @public
   */
  synchronizationConfiguration?: SynchronizationConfiguration | undefined;
}

/**
 * @public
 */
export interface ListRegistryRecordsRequest {
  /**
   * <p>The identifier of the registry to list records from. You can specify either the Amazon Resource Name (ARN) or the ID of the registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The maximum number of results to return in the response. If the total number of results is greater than this value, use the token returned in the response in the <code>nextToken</code> field when making another request to return the next batch of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, enter the token returned in the <code>nextToken</code> field in the response in this field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Filter registry records by name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Filter registry records by their current status. Possible values include <code>CREATING</code>, <code>DRAFT</code>, <code>APPROVED</code>, <code>PENDING_APPROVAL</code>, <code>REJECTED</code>, <code>DEPRECATED</code>, <code>UPDATING</code>, <code>CREATE_FAILED</code>, and <code>UPDATE_FAILED</code>.</p>
   * @public
   */
  status?: RegistryRecordStatus | undefined;

  /**
   * <p>Filter registry records by their descriptor type. Possible values are <code>MCP</code>, <code>A2A</code>, <code>CUSTOM</code>, and <code>AGENT_SKILLS</code>.</p>
   * @public
   */
  descriptorType?: DescriptorType | undefined;
}

/**
 * <p>Contains summary information about a registry record.</p>
 * @public
 */
export interface RegistryRecordSummary {
  /**
   * <p>The Amazon Resource Name (ARN) of the registry that contains the record.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the registry record.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The unique identifier of the registry record.</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The name of the registry record.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the registry record.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The descriptor type of the registry record. Possible values are <code>MCP</code>, <code>A2A</code>, <code>CUSTOM</code>, and <code>AGENT_SKILLS</code>.</p>
   * @public
   */
  descriptorType: DescriptorType | undefined;

  /**
   * <p>The version of the registry record.</p>
   * @public
   */
  recordVersion: string | undefined;

  /**
   * <p>The current status of the registry record. Possible values include <code>CREATING</code>, <code>DRAFT</code>, <code>APPROVED</code>, <code>PENDING_APPROVAL</code>, <code>REJECTED</code>, <code>DEPRECATED</code>, <code>UPDATING</code>, <code>CREATE_FAILED</code>, and <code>UPDATE_FAILED</code>.</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * <p>The timestamp when the registry record was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the registry record was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListRegistryRecordsResponse {
  /**
   * <p>The list of registry record summaries. For details about the fields in each summary, see the <code>RegistryRecordSummary</code> data type.</p>
   * @public
   */
  registryRecords: RegistryRecordSummary[] | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, use this token when making another request in the <code>nextToken</code> field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface SubmitRegistryRecordForApprovalRequest {
  /**
   * <p>The identifier of the registry containing the record. You can specify either the Amazon Resource Name (ARN) or the ID of the registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record to submit for approval. You can specify either the Amazon Resource Name (ARN) or the ID of the record.</p>
   * @public
   */
  recordId: string | undefined;
}

/**
 * @public
 */
export interface SubmitRegistryRecordForApprovalResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the registry that contains the record.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the registry record.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The unique identifier of the registry record.</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The resulting status of the registry record after submission.</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * <p>The timestamp when the record was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Wrapper for updating an A2A descriptor with PATCH semantics. When present, the A2A descriptor is replaced with the provided value. When absent, the A2A descriptor is left unchanged. To unset, include the wrapper with the value set to null.</p>
 * @public
 */
export interface UpdatedA2aDescriptor {
  /**
   * <p>The updated A2A descriptor value.</p>
   * @public
   */
  optionalValue?: A2aDescriptor | undefined;
}

/**
 * <p>Wrapper for updating a skill definition with PATCH semantics.</p>
 * @public
 */
export interface UpdatedSkillDefinition {
  /**
   * <p>The updated skill definition value.</p>
   * @public
   */
  optionalValue?: SkillDefinition | undefined;
}

/**
 * <p>Wrapper for updating a skill markdown definition with PATCH semantics.</p>
 * @public
 */
export interface UpdatedSkillMdDefinition {
  /**
   * <p>The updated skill markdown definition value.</p>
   * @public
   */
  optionalValue?: SkillMdDefinition | undefined;
}

/**
 * <p>Individual agent skills descriptor fields that can be updated independently.</p>
 * @public
 */
export interface UpdatedAgentSkillsDescriptorFields {
  /**
   * <p>The updated skill markdown definition.</p>
   * @public
   */
  skillMd?: UpdatedSkillMdDefinition | undefined;

  /**
   * <p>The updated skill definition.</p>
   * @public
   */
  skillDefinition?: UpdatedSkillDefinition | undefined;
}

/**
 * <p>Wrapper for updating an agent skills descriptor with PATCH semantics. When present with a value, individual fields can be updated independently. When present with a null value, the entire agent skills descriptor is unset. When absent, the agent skills descriptor is left unchanged.</p>
 * @public
 */
export interface UpdatedAgentSkillsDescriptor {
  /**
   * <p>The updated agent skills descriptor fields.</p>
   * @public
   */
  optionalValue?: UpdatedAgentSkillsDescriptorFields | undefined;
}

/**
 * <p>Wrapper for updating a custom descriptor with PATCH semantics. When present, the custom descriptor is replaced with the provided value. When absent, the custom descriptor is left unchanged. To unset, include the wrapper with the value set to null.</p>
 * @public
 */
export interface UpdatedCustomDescriptor {
  /**
   * <p>The updated custom descriptor value.</p>
   * @public
   */
  optionalValue?: CustomDescriptor | undefined;
}

/**
 * <p>Wrapper for updating a server definition with PATCH semantics. When present, the server definition is replaced with the provided value. When absent, the server definition is left unchanged. To unset, include the wrapper with the value set to null.</p>
 * @public
 */
export interface UpdatedServerDefinition {
  /**
   * <p>The updated server definition value.</p>
   * @public
   */
  optionalValue?: ServerDefinition | undefined;
}

/**
 * <p>Wrapper for updating a tools definition with PATCH semantics. When present, the tools definition is replaced with the provided value. When absent, the tools definition is left unchanged. To unset, include the wrapper with the value set to null.</p>
 * @public
 */
export interface UpdatedToolsDefinition {
  /**
   * <p>The updated tools definition value.</p>
   * @public
   */
  optionalValue?: ToolsDefinition | undefined;
}

/**
 * <p>Individual MCP descriptor fields that can be updated independently.</p>
 * @public
 */
export interface UpdatedMcpDescriptorFields {
  /**
   * <p>The updated server definition for the MCP descriptor.</p>
   * @public
   */
  server?: UpdatedServerDefinition | undefined;

  /**
   * <p>The updated tools definition for the MCP descriptor.</p>
   * @public
   */
  tools?: UpdatedToolsDefinition | undefined;
}

/**
 * <p>Wrapper for updating an MCP descriptor with PATCH semantics. When present with a value, individual MCP fields can be updated independently. When present with a null value, the entire MCP descriptor is unset. When absent, the MCP descriptor is left unchanged.</p>
 * @public
 */
export interface UpdatedMcpDescriptor {
  /**
   * <p>The updated MCP descriptor fields.</p>
   * @public
   */
  optionalValue?: UpdatedMcpDescriptorFields | undefined;
}

/**
 * <p>Contains per-descriptor-type wrappers for updating descriptors. Each descriptor type can be updated independently.</p>
 * @public
 */
export interface UpdatedDescriptorsUnion {
  /**
   * <p>The updated MCP descriptor.</p>
   * @public
   */
  mcp?: UpdatedMcpDescriptor | undefined;

  /**
   * <p>The updated A2A descriptor.</p>
   * @public
   */
  a2a?: UpdatedA2aDescriptor | undefined;

  /**
   * <p>The updated custom descriptor.</p>
   * @public
   */
  custom?: UpdatedCustomDescriptor | undefined;

  /**
   * <p>The updated agent skills descriptor.</p>
   * @public
   */
  agentSkills?: UpdatedAgentSkillsDescriptor | undefined;
}

/**
 * <p>Wrapper for updating an optional descriptors field with PATCH semantics. When present with a value, individual descriptors can be updated. When present with a null value, all descriptors are unset. When absent, descriptors are left unchanged.</p>
 * @public
 */
export interface UpdatedDescriptors {
  /**
   * <p>The updated descriptors value. Contains per-descriptor-type wrappers that are each independently updatable.</p>
   * @public
   */
  optionalValue?: UpdatedDescriptorsUnion | undefined;
}

/**
 * <p>Wrapper for updating the synchronization configuration with PATCH semantics. Must be matched with <code>UpdatedSynchronizationType</code>.</p>
 * @public
 */
export interface UpdatedSynchronizationConfiguration {
  /**
   * <p>The updated synchronization configuration value.</p>
   * @public
   */
  optionalValue?: SynchronizationConfiguration | undefined;
}

/**
 * <p>Wrapper for updating the synchronization type with PATCH semantics. Must be matched with <code>UpdatedSynchronizationConfiguration</code>.</p>
 * @public
 */
export interface UpdatedSynchronizationType {
  /**
   * <p>The updated synchronization type value.</p>
   * @public
   */
  optionalValue?: SynchronizationType | undefined;
}

/**
 * @public
 */
export interface UpdateRegistryRecordRequest {
  /**
   * <p>The identifier of the registry containing the record. You can specify either the Amazon Resource Name (ARN) or the ID of the registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record to update. You can specify either the Amazon Resource Name (ARN) or the ID of the record.</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The updated name for the registry record.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The updated description for the registry record. To clear the description, include the <code>UpdatedDescription</code> wrapper with <code>optionalValue</code> not specified.</p>
   * @public
   */
  description?: UpdatedDescription | undefined;

  /**
   * <p>The updated descriptor type for the registry record. Changing the descriptor type may require updating the <code>descriptors</code> field to match the new type's schema requirements.</p>
   * @public
   */
  descriptorType?: DescriptorType | undefined;

  /**
   * <p>The updated descriptor-type-specific configuration containing the resource schema and metadata. Uses PATCH semantics where individual descriptor fields can be updated independently.</p>
   * @public
   */
  descriptors?: UpdatedDescriptors | undefined;

  /**
   * <p>The version of the registry record for optimistic locking. If provided, it must match the current version of the record. The service automatically increments the version after a successful update.</p>
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * <p>The updated synchronization type for the registry record.</p>
   * @public
   */
  synchronizationType?: UpdatedSynchronizationType | undefined;

  /**
   * <p>The updated synchronization configuration for the registry record.</p>
   * @public
   */
  synchronizationConfiguration?: UpdatedSynchronizationConfiguration | undefined;

  /**
   * <p>Whether to trigger synchronization using the stored or provided configuration. When set to <code>true</code>, the service will synchronize the record metadata from the configured external source.</p>
   * @public
   */
  triggerSynchronization?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateRegistryRecordResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the registry that contains the updated record.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the updated registry record.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The unique identifier of the updated registry record.</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The name of the updated registry record.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the updated registry record.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The descriptor type of the updated registry record. Possible values are <code>MCP</code>, <code>A2A</code>, <code>CUSTOM</code>, and <code>AGENT_SKILLS</code>.</p>
   * @public
   */
  descriptorType: DescriptorType | undefined;

  /**
   * <p>The descriptor-type-specific configuration of the updated registry record. For details, see the <code>Descriptors</code> data type.</p>
   * @public
   */
  descriptors: Descriptors | undefined;

  /**
   * <p>The version of the updated registry record.</p>
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * <p>The current status of the updated registry record. Possible values include <code>CREATING</code>, <code>DRAFT</code>, <code>APPROVED</code>, <code>PENDING_APPROVAL</code>, <code>REJECTED</code>, <code>DEPRECATED</code>, <code>UPDATING</code>, <code>CREATE_FAILED</code>, and <code>UPDATE_FAILED</code>.</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * <p>The timestamp when the registry record was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the registry record was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The reason for the current status of the updated registry record.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The synchronization type of the updated registry record.</p>
   * @public
   */
  synchronizationType?: SynchronizationType | undefined;

  /**
   * <p>The synchronization configuration of the updated registry record.</p>
   * @public
   */
  synchronizationConfiguration?: SynchronizationConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateRegistryRecordStatusRequest {
  /**
   * <p>The identifier of the registry containing the record. You can specify either the Amazon Resource Name (ARN) or the ID of the registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record to update the status for. You can specify either the Amazon Resource Name (ARN) or the ID of the record.</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The target status for the registry record.</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * <p>The reason for the status change, such as why the record was approved or rejected.</p>
   * @public
   */
  statusReason: string | undefined;
}

/**
 * @public
 */
export interface UpdateRegistryRecordStatusResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the registry that contains the record.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the registry record.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The unique identifier of the registry record.</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The resulting status of the registry record.</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * <p>The reason for the status change.</p>
   * @public
   */
  statusReason: string | undefined;

  /**
   * <p>The timestamp when the record was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Configuration for the registry record approval workflow. Controls whether records added to the registry require explicit approval before becoming active.</p>
 * @public
 */
export interface ApprovalConfiguration {
  /**
   * <p>Whether registry records are auto-approved. When set to <code>true</code>, records are automatically approved upon creation. When set to <code>false</code> (the default), records require explicit approval for security purposes.</p>
   * @public
   */
  autoApproval?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateRegistryRequest {
  /**
   * <p>The name of the registry. The name must be unique within your account and can contain alphanumeric characters and underscores.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of the registry.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The type of authorizer to use for the registry. This controls the authorization method for the Search and Invoke APIs used by consumers, and does not affect the standard CRUDL APIs for registry and registry record management used by administrators.</p> <ul> <li> <p> <code>CUSTOM_JWT</code> - Authorize with a bearer token.</p> </li> <li> <p> <code>AWS_IAM</code> - Authorize with your Amazon Web Services IAM credentials.</p> </li> </ul>
   * @public
   */
  authorizerType?: RegistryAuthorizerType | undefined;

  /**
   * <p>The authorizer configuration for the registry. Required if <code>authorizerType</code> is <code>CUSTOM_JWT</code>. For details, see the <code>AuthorizerConfiguration</code> data type.</p>
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The approval configuration for registry records. Controls whether records require explicit approval before becoming active. See the <code>ApprovalConfiguration</code> data type for supported configuration options.</p>
   * @public
   */
  approvalConfiguration?: ApprovalConfiguration | undefined;
}

/**
 * @public
 */
export interface CreateRegistryResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the created registry.</p>
   * @public
   */
  registryArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteRegistryRequest {
  /**
   * <p>The identifier of the registry to delete. You can specify either the Amazon Resource Name (ARN) or the ID of the registry.</p>
   * @public
   */
  registryId: string | undefined;
}

/**
 * @public
 */
export interface DeleteRegistryResponse {
  /**
   * <p>The current status of the registry, set to <code>DELETING</code> when deletion is initiated. For a list of all possible registry statuses, see the <code>RegistryStatus</code> data type.</p>
   * @public
   */
  status: RegistryStatus | undefined;
}

/**
 * @public
 */
export interface GetRegistryRequest {
  /**
   * <p>The identifier of the registry to retrieve. You can specify either the Amazon Resource Name (ARN) or the ID of the registry.</p>
   * @public
   */
  registryId: string | undefined;
}

/**
 * @public
 */
export interface GetRegistryResponse {
  /**
   * <p>The name of the registry.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the registry.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The unique identifier of the registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the registry.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The type of authorizer used by the registry. This controls the authorization method for the Search and Invoke APIs used by consumers.</p> <ul> <li> <p> <code>CUSTOM_JWT</code> - Authorize with a bearer token.</p> </li> <li> <p> <code>AWS_IAM</code> - Authorize with your Amazon Web Services IAM credentials.</p> </li> </ul>
   * @public
   */
  authorizerType?: RegistryAuthorizerType | undefined;

  /**
   * <p>The authorizer configuration for the registry. For details, see the <code>AuthorizerConfiguration</code> data type.</p>
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * <p>The approval configuration for registry records. For details, see the <code>ApprovalConfiguration</code> data type.</p>
   * @public
   */
  approvalConfiguration?: ApprovalConfiguration | undefined;

  /**
   * <p>The current status of the registry. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, <code>DELETING</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: RegistryStatus | undefined;

  /**
   * <p>The reason for the current status, typically set when the status is a failure state.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The timestamp when the registry was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the registry was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListRegistriesRequest {
  /**
   * <p>The maximum number of results to return in the response. If the total number of results is greater than this value, use the token returned in the response in the <code>nextToken</code> field when making another request to return the next batch of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, enter the token returned in the <code>nextToken</code> field in the response in this field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Filter registries by their current status. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, <code>DELETING</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status?: RegistryStatus | undefined;

  /**
   * <p>Filter registries by their authorizer type. Possible values are <code>CUSTOM_JWT</code> and <code>AWS_IAM</code>. For more information about authorizer types, see the <code>RegistryAuthorizerType</code> enum.</p>
   * @public
   */
  authorizerType?: RegistryAuthorizerType | undefined;
}

/**
 * <p>Contains summary information about a registry.</p>
 * @public
 */
export interface RegistrySummary {
  /**
   * <p>The name of the registry.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the registry.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The unique identifier of the registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the registry.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The type of authorizer used by the registry. This controls the authorization method for the Search and Invoke APIs used by consumers.</p> <ul> <li> <p> <code>CUSTOM_JWT</code> - Authorize with a bearer token.</p> </li> <li> <p> <code>AWS_IAM</code> - Authorize with your Amazon Web Services IAM credentials.</p> </li> </ul>
   * @public
   */
  authorizerType?: RegistryAuthorizerType | undefined;

  /**
   * <p>The current status of the registry. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, <code>DELETING</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: RegistryStatus | undefined;

  /**
   * <p>The reason for the current status, typically set when the status is a failure state.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The timestamp when the registry was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the registry was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListRegistriesResponse {
  /**
   * <p>The list of registry summaries. For details about the fields in each summary, see the <code>RegistrySummary</code> data type.</p>
   * @public
   */
  registries: RegistrySummary[] | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, use this token when making another request in the <code>nextToken</code> field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Wrapper for updating an optional approval configuration field with PATCH semantics. When present in an update request, the approval configuration is replaced with the provided value. When absent, the approval configuration is left unchanged.</p>
 * @public
 */
export interface UpdatedApprovalConfiguration {
  /**
   * <p>The updated approval configuration value. Set to <code>null</code> to unset the approval configuration.</p>
   * @public
   */
  optionalValue?: ApprovalConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateRegistryRequest {
  /**
   * <p>The identifier of the registry to update. You can specify either the Amazon Resource Name (ARN) or the ID of the registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The updated name of the registry.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The updated description of the registry. To clear the description, include the <code>UpdatedDescription</code> wrapper with <code>optionalValue</code> not specified.</p>
   * @public
   */
  description?: UpdatedDescription | undefined;

  /**
   * <p>The updated authorizer configuration for the registry. Changing the authorizer configuration can break existing consumers of the registry who are using the authorization type prior to the update.</p>
   * @public
   */
  authorizerConfiguration?: UpdatedAuthorizerConfiguration | undefined;

  /**
   * <p>The updated approval configuration for registry records. The updated configuration only affects new records that move to <code>PENDING_APPROVAL</code> status after the change. Existing records already in <code>PENDING_APPROVAL</code> status are not affected.</p>
   * @public
   */
  approvalConfiguration?: UpdatedApprovalConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateRegistryResponse {
  /**
   * <p>The name of the updated registry.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the updated registry.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The unique identifier of the updated registry.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the updated registry.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The type of authorizer used by the updated registry. This controls the authorization method for the Search and Invoke APIs used by consumers.</p> <ul> <li> <p> <code>CUSTOM_JWT</code> - Authorize with a bearer token.</p> </li> <li> <p> <code>AWS_IAM</code> - Authorize with your Amazon Web Services IAM credentials.</p> </li> </ul>
   * @public
   */
  authorizerType?: RegistryAuthorizerType | undefined;

  /**
   * <p>The authorizer configuration for the updated registry. For details, see the <code>AuthorizerConfiguration</code> data type.</p>
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * <p>The approval configuration for the updated registry. For details, see the <code>ApprovalConfiguration</code> data type.</p>
   * @public
   */
  approvalConfiguration?: ApprovalConfiguration | undefined;

  /**
   * <p>The current status of the updated registry. Possible values include <code>CREATING</code>, <code>READY</code>, <code>UPDATING</code>, <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, <code>DELETING</code>, and <code>DELETE_FAILED</code>.</p>
   * @public
   */
  status: RegistryStatus | undefined;

  /**
   * <p>The reason for the current status of the updated registry.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The timestamp when the registry was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the registry was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ResetTokenVaultKeyMaterialRequest {
  /**
   * <p>The unique identifier of the token vault to reset. To reset your account's default token vault, specify <code>default</code>.</p>
   * @public
   */
  tokenVaultId: string | undefined;
}

/**
 * @public
 */
export interface ResetTokenVaultKeyMaterialResponse {
  /**
   * <p>The ID of the token vault.</p>
   * @public
   */
  tokenVaultId: string | undefined;

  /**
   * <p>The KMS configuration for the token vault after the reset. The token vault uses an Amazon Web Services managed key.</p>
   * @public
   */
  kmsConfiguration: KmsConfiguration | undefined;

  /**
   * <p>The timestamp when the token vault was last modified.</p>
   * @public
   */
  lastModifiedDate: Date | undefined;
}

/**
 * @public
 */
export interface SetTokenVaultCMKRequest {
  /**
   * <p>The unique identifier of the token vault to update.</p>
   * @public
   */
  tokenVaultId?: string | undefined;

  /**
   * <p>The KMS configuration for the token vault, including the key type and KMS key ARN.</p>
   * @public
   */
  kmsConfiguration: KmsConfiguration | undefined;
}

/**
 * @public
 */
export interface SetTokenVaultCMKResponse {
  /**
   * <p>The ID of the token vault.</p>
   * @public
   */
  tokenVaultId: string | undefined;

  /**
   * <p>The KMS configuration for the token vault.</p>
   * @public
   */
  kmsConfiguration: KmsConfiguration | undefined;

  /**
   * <p>The timestamp when the token vault was last modified.</p>
   * @public
   */
  lastModifiedDate: Date | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource that you want to tag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tags to add to the resource. A tag is a key-value pair.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource that you want to untag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tag keys of the tags to remove from the resource.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * @public
 */
export interface CreateWorkloadIdentityRequest {
  /**
   * <p>The name of the workload identity. The name must be unique within your account.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The list of allowed OAuth2 return URLs for resources associated with this workload identity.</p>
   * @public
   */
  allowedResourceOauth2ReturnUrls?: string[] | undefined;

  /**
   * <p>A map of tag keys and values to assign to the workload identity. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateWorkloadIdentityResponse {
  /**
   * <p>The name of the workload identity.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity.</p>
   * @public
   */
  workloadIdentityArn: string | undefined;

  /**
   * <p>The list of allowed OAuth2 return URLs for resources associated with this workload identity.</p>
   * @public
   */
  allowedResourceOauth2ReturnUrls?: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteWorkloadIdentityRequest {
  /**
   * <p>The name of the workload identity to delete.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface DeleteWorkloadIdentityResponse {}

/**
 * @public
 */
export interface GetWorkloadIdentityRequest {
  /**
   * <p>The name of the workload identity to retrieve.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetWorkloadIdentityResponse {
  /**
   * <p>The name of the workload identity.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity.</p>
   * @public
   */
  workloadIdentityArn: string | undefined;

  /**
   * <p>The list of allowed OAuth2 return URLs for resources associated with this workload identity.</p>
   * @public
   */
  allowedResourceOauth2ReturnUrls?: string[] | undefined;

  /**
   * <p>The timestamp when the workload identity was created.</p>
   * @public
   */
  createdTime: Date | undefined;

  /**
   * <p>The timestamp when the workload identity was last updated.</p>
   * @public
   */
  lastUpdatedTime: Date | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentitiesRequest {
  /**
   * <p>Pagination token.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Contains information about a workload identity.</p>
 * @public
 */
export interface WorkloadIdentityType {
  /**
   * <p>The name of the workload identity.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity.</p>
   * @public
   */
  workloadIdentityArn: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentitiesResponse {
  /**
   * <p>The list of workload identities.</p>
   * @public
   */
  workloadIdentities: WorkloadIdentityType[] | undefined;

  /**
   * <p>Pagination token for the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateWorkloadIdentityRequest {
  /**
   * <p>The name of the workload identity to update.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The new list of allowed OAuth2 return URLs for resources associated with this workload identity. This list replaces the existing list.</p>
   * @public
   */
  allowedResourceOauth2ReturnUrls?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateWorkloadIdentityResponse {
  /**
   * <p>The name of the workload identity.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity.</p>
   * @public
   */
  workloadIdentityArn: string | undefined;

  /**
   * <p>The list of allowed OAuth2 return URLs for resources associated with this workload identity.</p>
   * @public
   */
  allowedResourceOauth2ReturnUrls?: string[] | undefined;

  /**
   * <p>The timestamp when the workload identity was created.</p>
   * @public
   */
  createdTime: Date | undefined;

  /**
   * <p>The timestamp when the workload identity was last updated.</p>
   * @public
   */
  lastUpdatedTime: Date | undefined;
}

/**
 * <p>Describes the type of an argument or result of a guardrail check or method.</p>
 * @public
 */
export interface PolicyInformationProviderParameterType {
  /**
   * <p>The kind of value. Valid values:</p> <dl> <dt>string</dt> <dd> <p>A string.</p> </dd> <dt>integer</dt> <dd> <p>An integer.</p> </dd> <dt>long</dt> <dd> <p>A long integer.</p> </dd> <dt>bool</dt> <dd> <p>A Boolean value.</p> </dd> <dt>decimal</dt> <dd> <p>A decimal number.</p> </dd> <dt>set</dt> <dd> <p>A set of values of the type in <code>items</code>.</p> </dd> <dt>record</dt> <dd> <p>A record with the fields in <code>fields</code>.</p> </dd> </dl>
   * @public
   */
  parameterType: PolicyInformationProviderParameterTypeName | undefined;

  /**
   * <p>The type of the elements, when <code>parameterType</code> is <code>set</code>.</p>
   * @public
   */
  items?: PolicyInformationProviderParameterType | undefined;

  /**
   * <p>The fields and their types, keyed by field name, when <code>parameterType</code> is <code>record</code>.</p>
   * @public
   */
  fields?: Record<string, PolicyInformationProviderParameterType> | undefined;

  /**
   * <p>The names of the fields that are always present, when <code>parameterType</code> is <code>record</code>.</p>
   * @public
   */
  required?: string[] | undefined;
}

/**
 * <p>A schema definition for a gateway target. This structure defines the structure of the API that the target exposes.</p>
 * @public
 */
export interface SchemaDefinition {
  /**
   * <p>The type of the schema definition. This field specifies the data type of the schema.</p>
   * @public
   */
  type: SchemaType | undefined;

  /**
   * <p>The properties of the schema definition. These properties define the fields in the schema.</p>
   * @public
   */
  properties?: Record<string, SchemaDefinition> | undefined;

  /**
   * <p>The required fields in the schema definition. These fields must be provided when using the schema.</p>
   * @public
   */
  required?: string[] | undefined;

  /**
   * <p>The items in the schema definition. This field is used for array types to define the structure of the array elements.</p>
   * @public
   */
  items?: SchemaDefinition | undefined;

  /**
   * <p>The description of the schema definition. This description provides information about the purpose and usage of the schema.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * <p>A tool definition for a gateway target. This structure defines a tool that the target exposes through the Model Context Protocol.</p>
 * @public
 */
export interface ToolDefinition {
  /**
   * <p>The name of the tool. This name identifies the tool in the Model Context Protocol.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the tool. This description provides information about the purpose and usage of the tool.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>The input schema for the tool. This schema defines the structure of the input that the tool accepts.</p>
   * @public
   */
  inputSchema: SchemaDefinition | undefined;

  /**
   * <p>The output schema for the tool. This schema defines the structure of the output that the tool produces.</p>
   * @public
   */
  outputSchema?: SchemaDefinition | undefined;
}

/**
 * <p>Describes a method that you can call on the result of a guardrail check. Methods include <code>allowed</code>, which reports whether a profile check allows the content, and the aggregations <code>maxConfidenceScore</code>, <code>minConfidenceScore</code>, <code>count</code>, and <code>categories</code>. For more information, see <a href="https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-third-party-guardrails-policies.html#policy-3p-aggregations">Aggregations</a>.</p>
 * @public
 */
export interface PolicyInformationProviderMethod {
  /**
   * <p>The type of the value that the method is called on.</p>
   * @public
   */
  inputType: PolicyInformationProviderParameterType | undefined;

  /**
   * <p>The types of the arguments that the method takes, in order. The list is empty when the method takes no arguments.</p>
   * @public
   */
  argumentTypes: PolicyInformationProviderParameterType[] | undefined;

  /**
   * <p>The type of the value that the method returns.</p>
   * @public
   */
  outputType: PolicyInformationProviderParameterType | undefined;
}

/**
 * <p>A tool schema for a gateway target. This structure defines the schema for a tool that the target exposes through the Model Context Protocol.</p>
 * @public
 */
export type ToolSchema =
  | ToolSchema.InlinePayloadMember
  | ToolSchema.S3Member
  | ToolSchema.$UnknownMember;

/**
 * @public
 */
export namespace ToolSchema {
  /**
   * <p>The Amazon S3 location of the tool schema. This location contains the schema definition file.</p>
   * @public
   */
  export interface S3Member {
    s3: S3Configuration;
    inlinePayload?: never;
    $unknown?: never;
  }

  /**
   * <p>The inline payload of the tool schema. This payload contains the schema definition directly in the request.</p>
   * @public
   */
  export interface InlinePayloadMember {
    s3?: never;
    inlinePayload: ToolDefinition[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3?: never;
    inlinePayload?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3: (value: S3Configuration) => T;
    inlinePayload: (value: ToolDefinition[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The Lambda configuration for a Model Context Protocol target. This structure defines how the gateway uses a Lambda function to communicate with the target.</p>
 * @public
 */
export interface McpLambdaTargetConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the Lambda function. This function is invoked by the gateway to communicate with the target.</p>
   * @public
   */
  lambdaArn: string | undefined;

  /**
   * <p>The tool schema for the Lambda function. This schema defines the structure of the tools that the Lambda function provides.</p>
   * @public
   */
  toolSchema: ToolSchema | undefined;
}

/**
 * <p>The Model Context Protocol (MCP) configuration for a target. This structure defines how the gateway uses MCP to communicate with the target.</p>
 * @public
 */
export type McpTargetConfiguration =
  | McpTargetConfiguration.ApiGatewayMember
  | McpTargetConfiguration.ConnectorMember
  | McpTargetConfiguration.LambdaMember
  | McpTargetConfiguration.McpServerMember
  | McpTargetConfiguration.OpenApiSchemaMember
  | McpTargetConfiguration.SmithyModelMember
  | McpTargetConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace McpTargetConfiguration {
  /**
   * <p>The OpenAPI schema for the Model Context Protocol target. This schema defines the API structure of the target.</p>
   * @public
   */
  export interface OpenApiSchemaMember {
    openApiSchema: ApiSchemaConfiguration;
    smithyModel?: never;
    lambda?: never;
    mcpServer?: never;
    apiGateway?: never;
    connector?: never;
    $unknown?: never;
  }

  /**
   * <p>The Smithy model for the Model Context Protocol target. This model defines the API structure of the target using the Smithy specification.</p>
   * @public
   */
  export interface SmithyModelMember {
    openApiSchema?: never;
    smithyModel: ApiSchemaConfiguration;
    lambda?: never;
    mcpServer?: never;
    apiGateway?: never;
    connector?: never;
    $unknown?: never;
  }

  /**
   * <p>The Lambda configuration for the Model Context Protocol target. This configuration defines how the gateway uses a Lambda function to communicate with the target.</p>
   * @public
   */
  export interface LambdaMember {
    openApiSchema?: never;
    smithyModel?: never;
    lambda: McpLambdaTargetConfiguration;
    mcpServer?: never;
    apiGateway?: never;
    connector?: never;
    $unknown?: never;
  }

  /**
   * <p>The MCP server specified as the gateway target.</p>
   * @public
   */
  export interface McpServerMember {
    openApiSchema?: never;
    smithyModel?: never;
    lambda?: never;
    mcpServer: McpServerTargetConfiguration;
    apiGateway?: never;
    connector?: never;
    $unknown?: never;
  }

  /**
   * <p>The configuration for an Amazon API Gateway target.</p>
   * @public
   */
  export interface ApiGatewayMember {
    openApiSchema?: never;
    smithyModel?: never;
    lambda?: never;
    mcpServer?: never;
    apiGateway: ApiGatewayTargetConfiguration;
    connector?: never;
    $unknown?: never;
  }

  /**
   * <p>The connector integration configuration for the Model Context Protocol target. This configuration defines how the gateway uses a pre-built connector to communicate with the target.</p>
   * @public
   */
  export interface ConnectorMember {
    openApiSchema?: never;
    smithyModel?: never;
    lambda?: never;
    mcpServer?: never;
    apiGateway?: never;
    connector: ConnectorTargetConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    openApiSchema?: never;
    smithyModel?: never;
    lambda?: never;
    mcpServer?: never;
    apiGateway?: never;
    connector?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    openApiSchema: (value: ApiSchemaConfiguration) => T;
    smithyModel: (value: ApiSchemaConfiguration) => T;
    lambda: (value: McpLambdaTargetConfiguration) => T;
    mcpServer: (value: McpServerTargetConfiguration) => T;
    apiGateway: (value: ApiGatewayTargetConfiguration) => T;
    connector: (value: ConnectorTargetConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The configuration for a gateway target. This structure defines how the gateway connects to and interacts with the target endpoint.</p>
 * @public
 */
export type TargetConfiguration =
  | TargetConfiguration.HttpMember
  | TargetConfiguration.InferenceMember
  | TargetConfiguration.McpMember
  | TargetConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace TargetConfiguration {
  /**
   * <p>The Model Context Protocol (MCP) configuration for the target. This configuration defines how the gateway uses MCP to communicate with the target.</p>
   * @public
   */
  export interface McpMember {
    mcp: McpTargetConfiguration;
    http?: never;
    inference?: never;
    $unknown?: never;
  }

  /**
   * <p>The HTTP target configuration. Use this to route gateway requests to an HTTP-based endpoint such as an AgentCore Runtime.</p>
   * @public
   */
  export interface HttpMember {
    mcp?: never;
    http: HttpTargetConfiguration;
    inference?: never;
    $unknown?: never;
  }

  /**
   * <p>The inference configuration for the target. This configuration routes requests to a large language model (LLM) provider.</p>
   * @public
   */
  export interface InferenceMember {
    mcp?: never;
    http?: never;
    inference: InferenceTargetConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    mcp?: never;
    http?: never;
    inference?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    mcp: (value: McpTargetConfiguration) => T;
    http: (value: HttpTargetConfiguration) => T;
    inference: (value: InferenceTargetConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateGatewayTargetRequest {
  /**
   * <p>The identifier of the gateway to create a target for.</p>
   * @public
   */
  gatewayIdentifier: string | undefined;

  /**
   * <p>The name of the gateway target. The name must be unique within the gateway.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The description of the gateway target.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If you don't specify this field, a value is randomly generated for you. If this token matches a previous request, the service ignores the request, but doesn't return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The configuration settings for the target, including endpoint information and schema definitions.</p>
   * @public
   */
  targetConfiguration: TargetConfiguration | undefined;

  /**
   * <p>The credential provider configurations for the target. These configurations specify how the gateway authenticates with the target endpoint.</p>
   * @public
   */
  credentialProviderConfigurations?: CredentialProviderConfiguration[] | undefined;

  /**
   * <p>Optional configuration for HTTP header and query parameter propagation to and from the gateway target.</p>
   * @public
   */
  metadataConfiguration?: MetadataConfiguration | undefined;

  /**
   * <p>The private endpoint configuration for the gateway target. Use this to connect the gateway to private resources in your VPC.</p>
   * @public
   */
  privateEndpoint?: PrivateEndpoint | undefined;

  /**
   * <p>The private certificate authority (CA) configurations for the gateway target. Use this to have the gateway trust a private CA when it establishes TLS connections to the target endpoint. Provide each certificate by reference to an Amazon S3 object or an Amazon Web Services Secrets Manager secret. You can specify only one certificate authority configuration in this list.</p>
   * @public
   */
  certificateConfigurations?: CertificateConfiguration[] | undefined;
}

/**
 * @public
 */
export interface CreateGatewayTargetResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the gateway.</p>
   * @public
   */
  gatewayArn: string | undefined;

  /**
   * <p>The unique identifier of the created target.</p>
   * @public
   */
  targetId: string | undefined;

  /**
   * <p>The timestamp when the target was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the target was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The current status of the target.</p>
   * @public
   */
  status: TargetStatus | undefined;

  /**
   * <p>The reasons for the current status of the target.</p>
   * @public
   */
  statusReasons?: string[] | undefined;

  /**
   * <p>The name of the target.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the target.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The configuration settings for the target.</p>
   * @public
   */
  targetConfiguration: TargetConfiguration | undefined;

  /**
   * <p>The credential provider configurations for the target.</p>
   * @public
   */
  credentialProviderConfigurations: CredentialProviderConfiguration[] | undefined;

  /**
   * <p>The last synchronization of the target.</p>
   * @public
   */
  lastSynchronizedAt?: Date | undefined;

  /**
   * <p>The metadata configuration that was applied to the created gateway target.</p>
   * @public
   */
  metadataConfiguration?: MetadataConfiguration | undefined;

  /**
   * <p>The private endpoint configuration for the gateway target.</p>
   * @public
   */
  privateEndpoint?: PrivateEndpoint | undefined;

  /**
   * <p>The managed resources created by the gateway for private endpoint connectivity.</p>
   * @public
   */
  privateEndpointManagedResources?: ManagedResourceDetails[] | undefined;

  /**
   * <p>OAuth2 authorization data for the created gateway target. This data is returned when a target is configured with a credential provider with authorization code grant type and requires user federation.</p>
   * @public
   */
  authorizationData?: AuthorizationData | undefined;

  /**
   * <p>The protocol type of the created gateway target.</p>
   * @public
   */
  protocolType?: TargetProtocolType | undefined;

  /**
   * <p>The private certificate authority (CA) configurations for the gateway target.</p>
   * @public
   */
  certificateConfigurations?: CertificateConfiguration[] | undefined;
}

/**
 * <p>The gateway target.</p>
 * @public
 */
export interface GatewayTarget {
  /**
   * <p>The Amazon Resource Name (ARN) of the gateway target.</p>
   * @public
   */
  gatewayArn: string | undefined;

  /**
   * <p>The target ID.</p>
   * @public
   */
  targetId: string | undefined;

  /**
   * <p>The date and time at which the target was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time at which the target was updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The status of the gateway target.</p>
   * @public
   */
  status: TargetStatus | undefined;

  /**
   * <p>The status reasons for the target status.</p>
   * @public
   */
  statusReasons?: string[] | undefined;

  /**
   * <p>The name of the gateway target.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description for the gateway target.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The configuration for a gateway target. This structure defines how the gateway connects to and interacts with the target endpoint.</p>
   * @public
   */
  targetConfiguration: TargetConfiguration | undefined;

  /**
   * <p>The provider configurations.</p>
   * @public
   */
  credentialProviderConfigurations: CredentialProviderConfiguration[] | undefined;

  /**
   * <p>The last synchronization time.</p>
   * @public
   */
  lastSynchronizedAt?: Date | undefined;

  /**
   * <p>The metadata configuration for HTTP header and query parameter propagation to and from this gateway target.</p>
   * @public
   */
  metadataConfiguration?: MetadataConfiguration | undefined;

  /**
   * <p>The private endpoint configuration for a gateway target. Defines how the gateway connects to private resources in your VPC.</p>
   * @public
   */
  privateEndpoint?: PrivateEndpoint | undefined;

  /**
   * <p>A list of managed resources created by the gateway for private endpoint connectivity. These resources are created in your account when you use a managed VPC Lattice resource configuration.</p>
   * @public
   */
  privateEndpointManagedResources?: ManagedResourceDetails[] | undefined;

  /**
   * <p>OAuth2 authorization data for the gateway target. This data is returned when a target is configured with a credential provider with authorization code grant type and requires user federation.</p>
   * @public
   */
  authorizationData?: AuthorizationData | undefined;

  /**
   * <p>The protocol type of the gateway target.</p>
   * @public
   */
  protocolType?: TargetProtocolType | undefined;

  /**
   * <p>The private certificate authority (CA) configurations for the gateway target.</p>
   * @public
   */
  certificateConfigurations?: CertificateConfiguration[] | undefined;
}

/**
 * @public
 */
export interface GetGatewayTargetResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the gateway.</p>
   * @public
   */
  gatewayArn: string | undefined;

  /**
   * <p>The unique identifier of the gateway target.</p>
   * @public
   */
  targetId: string | undefined;

  /**
   * <p>The timestamp when the gateway target was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the gateway target was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The current status of the gateway target.</p>
   * @public
   */
  status: TargetStatus | undefined;

  /**
   * <p>The reasons for the current status of the gateway target.</p>
   * @public
   */
  statusReasons?: string[] | undefined;

  /**
   * <p>The name of the gateway target.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the gateway target.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The configuration for a gateway target. This structure defines how the gateway connects to and interacts with the target endpoint.</p>
   * @public
   */
  targetConfiguration: TargetConfiguration | undefined;

  /**
   * <p>The credential provider configurations for the gateway target.</p>
   * @public
   */
  credentialProviderConfigurations: CredentialProviderConfiguration[] | undefined;

  /**
   * <p>The last synchronization of the target.</p>
   * @public
   */
  lastSynchronizedAt?: Date | undefined;

  /**
   * <p>The metadata configuration for HTTP header and query parameter propagation for the retrieved gateway target.</p>
   * @public
   */
  metadataConfiguration?: MetadataConfiguration | undefined;

  /**
   * <p>The private endpoint configuration for the gateway target.</p>
   * @public
   */
  privateEndpoint?: PrivateEndpoint | undefined;

  /**
   * <p>The managed resources created by the gateway for private endpoint connectivity.</p>
   * @public
   */
  privateEndpointManagedResources?: ManagedResourceDetails[] | undefined;

  /**
   * <p>OAuth2 authorization data for the gateway target. This data is returned when a target is configured with a credential provider with authorization code grant type and requires user federation.</p>
   * @public
   */
  authorizationData?: AuthorizationData | undefined;

  /**
   * <p>The protocol type of the gateway target.</p>
   * @public
   */
  protocolType?: TargetProtocolType | undefined;

  /**
   * <p>The private certificate authority (CA) configurations for the gateway target.</p>
   * @public
   */
  certificateConfigurations?: CertificateConfiguration[] | undefined;
}

/**
 * @public
 */
export interface UpdateGatewayTargetRequest {
  /**
   * <p>The unique identifier of the gateway associated with the target.</p>
   * @public
   */
  gatewayIdentifier: string | undefined;

  /**
   * <p>The unique identifier of the gateway target to update.</p>
   * @public
   */
  targetId: string | undefined;

  /**
   * <p>The updated name for the gateway target.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The updated description for the gateway target.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The configuration for a gateway target. This structure defines how the gateway connects to and interacts with the target endpoint.</p>
   * @public
   */
  targetConfiguration: TargetConfiguration | undefined;

  /**
   * <p>The updated credential provider configurations for the gateway target.</p>
   * @public
   */
  credentialProviderConfigurations?: CredentialProviderConfiguration[] | undefined;

  /**
   * <p>Configuration for HTTP header and query parameter propagation to the gateway target.</p>
   * @public
   */
  metadataConfiguration?: MetadataConfiguration | undefined;

  /**
   * <p>The private endpoint configuration for the gateway target. Use this to connect the gateway to private resources in your VPC.</p>
   * @public
   */
  privateEndpoint?: PrivateEndpoint | undefined;

  /**
   * <p>The private certificate authority (CA) configurations for the gateway target. Use this to have the gateway trust a private CA when it establishes TLS connections to the target endpoint. Provide each certificate by reference to an Amazon S3 object or an Amazon Web Services Secrets Manager secret. You can specify only one certificate authority configuration in this list. To remove a previously configured certificate authority, omit this field on update.</p>
   * @public
   */
  certificateConfigurations?: CertificateConfiguration[] | undefined;
}

/**
 * @public
 */
export interface UpdateGatewayTargetResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the gateway.</p>
   * @public
   */
  gatewayArn: string | undefined;

  /**
   * <p>The unique identifier of the updated gateway target.</p>
   * @public
   */
  targetId: string | undefined;

  /**
   * <p>The timestamp when the gateway target was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the gateway target was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The current status of the updated gateway target.</p>
   * @public
   */
  status: TargetStatus | undefined;

  /**
   * <p>The reasons for the current status of the updated gateway target.</p>
   * @public
   */
  statusReasons?: string[] | undefined;

  /**
   * <p>The updated name of the gateway target.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The updated description of the gateway target.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The configuration for a gateway target. This structure defines how the gateway connects to and interacts with the target endpoint.</p>
   * @public
   */
  targetConfiguration: TargetConfiguration | undefined;

  /**
   * <p>The updated credential provider configurations for the gateway target.</p>
   * @public
   */
  credentialProviderConfigurations: CredentialProviderConfiguration[] | undefined;

  /**
   * <p>The date and time at which the targets were last synchronized.</p>
   * @public
   */
  lastSynchronizedAt?: Date | undefined;

  /**
   * <p>The metadata configuration that was applied to the gateway target.</p>
   * @public
   */
  metadataConfiguration?: MetadataConfiguration | undefined;

  /**
   * <p>The private endpoint configuration for the gateway target.</p>
   * @public
   */
  privateEndpoint?: PrivateEndpoint | undefined;

  /**
   * <p>The managed resources created by the gateway for private endpoint connectivity.</p>
   * @public
   */
  privateEndpointManagedResources?: ManagedResourceDetails[] | undefined;

  /**
   * <p>OAuth2 authorization data for the updated gateway target. This data is returned when a target is configured with a credential provider with authorization code grant type and requires user federation.</p>
   * @public
   */
  authorizationData?: AuthorizationData | undefined;

  /**
   * <p>The protocol type of the updated gateway target.</p>
   * @public
   */
  protocolType?: TargetProtocolType | undefined;

  /**
   * <p>The private certificate authority (CA) configurations for the gateway target.</p>
   * @public
   */
  certificateConfigurations?: CertificateConfiguration[] | undefined;
}

/**
 * <p>Describes a check that a guardrail provider offers: the arguments that it takes, the type of its result, and the methods that you can call on the result.</p>
 * @public
 */
export interface PolicyInformationProviderCapability {
  /**
   * <p>The types of the arguments that the check takes, in order. For example, <code>CheckPoint::Custom</code> takes a profile name as a string, followed by the content to assess as a set.</p>
   * @public
   */
  argumentTypes: PolicyInformationProviderParameterType[] | undefined;

  /**
   * <p>The type of the result that the check returns.</p>
   * @public
   */
  outputType: PolicyInformationProviderParameterType | undefined;

  /**
   * <p>The methods that you can call on the result of the check, keyed by method name. For example, <code>CheckPoint::Custom</code> offers <code>allowed</code>, and checks with categories offer aggregations such as <code>maxConfidenceScore</code> and <code>count</code>.</p>
   * @public
   */
  availableMethods?: Record<string, PolicyInformationProviderMethod> | undefined;
}

/**
 * @public
 */
export interface SynchronizeGatewayTargetsResponse {
  /**
   * <p>The gateway targets for synchronization.</p>
   * @public
   */
  targets?: GatewayTarget[] | undefined;
}

/**
 * <p>Describes a guardrail provider registered on a policy engine. It includes the credential provider, the URL through which the policy engine calls the provider, the provider settings, and the checks that the provider offers.</p>
 * @public
 */
export interface PolicyInformationProviderConfiguration {
  /**
   * <p>The credential provider that the policy engine uses to call the provider. It is one of the following:</p> <ul> <li> <p>For a third-party provider, the API key credential provider that stores your provider API key.</p> </li> <li> <p>For the built-in <code>BedrockGuardrails</code> provider, IAM. The policy engine calls Amazon Bedrock Guardrails with Amazon Web Services credentials instead of a credential provider.</p> </li> </ul>
   * @public
   */
  credentialProvider: PolicyInformationProviderCredentialProvider | undefined;

  /**
   * <p>The URL through which the policy engine calls the provider. If you didn't specify a URL, the policy engine uses the provider's default URL.</p>
   * @public
   */
  url: string | undefined;

  /**
   * <p>The provider settings, keyed by setting name, including <code>windowSize</code>. You can't change these settings.</p>
   * @public
   */
  settings: Record<string, __DocumentType> | undefined;

  /**
   * <p>The checks that the provider offers, keyed by check name, such as <code>CheckPoint::PromptAttack</code>. Policies call these checks in a guardrails condition block.</p>
   * @public
   */
  providerCapabilities: Record<string, PolicyInformationProviderCapability> | undefined;
}

/**
 * @public
 */
export interface CreatePolicyEngineResponse {
  /**
   * <p>The unique identifier for the created policy engine. This system-generated identifier consists of the user name plus a 10-character generated suffix and is used for all subsequent policy engine operations.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The customer-assigned name of the created policy engine. This matches the name provided in the request and serves as the human-readable identifier.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The timestamp when the policy engine was created. This is automatically set by the service and used for auditing and lifecycle management.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy engine was last updated. For newly created policy engines, this matches the <code>createdAt</code> timestamp.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the created policy engine. This globally unique identifier can be used for cross-service references and IAM policy statements.</p>
   * @public
   */
  policyEngineArn: string | undefined;

  /**
   * <p>The current status of the policy engine. A status of <code>ACTIVE</code> indicates the policy engine is ready for use.</p>
   * @public
   */
  status: PolicyEngineStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data.</p>
   * @public
   */
  encryptionKeyArn?: string | undefined;

  /**
   * <p>A human-readable description of the policy engine's purpose.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Additional information about the policy engine status. This provides details about any failures or the current state of the policy engine creation process.</p>
   * @public
   */
  statusReasons: string[] | undefined;

  /**
   * <p>The guardrail providers registered on the new policy engine, keyed by provider ID. They include the third-party providers from the request and the built-in <code>BedrockGuardrails</code> provider.</p>
   * @public
   */
  policyInformationProviderConfiguration?: Record<string, PolicyInformationProviderConfiguration> | undefined;
}

/**
 * @public
 */
export interface DeletePolicyEngineResponse {
  /**
   * <p>The unique identifier of the policy engine being deleted. This confirms which policy engine the deletion operation targets.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The customer-assigned name of the deleted policy engine.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The timestamp when the deleted policy engine was originally created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the deleted policy engine was last modified before deletion. This tracks the final state of the policy engine before it was removed from the system.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the deleted policy engine. This globally unique identifier confirms which policy engine resource was successfully removed.</p>
   * @public
   */
  policyEngineArn: string | undefined;

  /**
   * <p>The status of the policy engine deletion operation. This provides status about any issues that occurred during the deletion process.</p>
   * @public
   */
  status: PolicyEngineStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data.</p>
   * @public
   */
  encryptionKeyArn?: string | undefined;

  /**
   * <p>The human-readable description of the deleted policy engine.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Additional information about the deletion status. This provides details about the deletion process or any issues that may have occurred.</p>
   * @public
   */
  statusReasons: string[] | undefined;

  /**
   * <p>The guardrail providers that were registered on the deleted policy engine, keyed by provider ID.</p>
   * @public
   */
  policyInformationProviderConfiguration?: Record<string, PolicyInformationProviderConfiguration> | undefined;
}

/**
 * @public
 */
export interface GetPolicyEngineResponse {
  /**
   * <p>The unique identifier of the retrieved policy engine. This matches the policy engine ID provided in the request and serves as the system identifier.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The customer-assigned name of the policy engine. This is the human-readable identifier that was specified when the policy engine was created.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The timestamp when the policy engine was originally created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy engine was last modified. This tracks the most recent changes to the policy engine configuration.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the policy engine. This globally unique identifier can be used for cross-service references and IAM policy statements.</p>
   * @public
   */
  policyEngineArn: string | undefined;

  /**
   * <p>The current status of the policy engine.</p>
   * @public
   */
  status: PolicyEngineStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data.</p>
   * @public
   */
  encryptionKeyArn?: string | undefined;

  /**
   * <p>The human-readable description of the policy engine's purpose and scope. This helps administrators understand the policy engine's role in governance.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Additional information about the policy engine status. This provides details about any failures or the current state of the policy engine.</p>
   * @public
   */
  statusReasons: string[] | undefined;

  /**
   * <p>The guardrail providers registered on the policy engine, keyed by provider ID, including the built-in <code>BedrockGuardrails</code> provider. For each provider, the entry shows the credential provider, the URL through which the policy engine calls the provider, the provider settings, and the checks that the provider offers.</p>
   * @public
   */
  policyInformationProviderConfiguration?: Record<string, PolicyInformationProviderConfiguration> | undefined;
}

/**
 * <p>Represents a policy engine resource within the AgentCore Policy system. Policy engines serve as containers for grouping related policies and provide the execution context for policy evaluation and management. Each policy engine can be associated with one Gateway (one engine per Gateway), where it intercepts all agent tool calls and evaluates them against the contained policies before allowing tools to execute. The policy engine maintains the Cedar schema generated from the Gateway's tool manifest, ensuring that policies are validated against the actual tools and parameters available. Policy engines support two enforcement modes that can be configured when associating with a Gateway: log-only mode for testing (evaluates decisions without blocking) and enforce mode for production (actively allows or denies based on policy evaluation).</p>
 * @public
 */
export interface PolicyEngine {
  /**
   * <p>The unique identifier for the policy engine. This system-generated identifier consists of the user name plus a 10-character generated suffix and serves as the primary key for policy engine operations.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The customer-assigned immutable name for the policy engine. This human-readable identifier must be unique within the account and cannot exceed 48 characters.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The timestamp when the policy engine was originally created. This is automatically set by the service and used for auditing and lifecycle management.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy engine was last modified. This tracks the most recent changes to the policy engine configuration or metadata.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the policy engine. This globally unique identifier can be used for cross-service references and IAM policy statements.</p>
   * @public
   */
  policyEngineArn: string | undefined;

  /**
   * <p>The current status of the policy engine.</p>
   * @public
   */
  status: PolicyEngineStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data.</p>
   * @public
   */
  encryptionKeyArn?: string | undefined;

  /**
   * <p>A human-readable description of the policy engine's purpose and scope. Limited to 4,096 characters, this helps administrators understand the policy engine's role in the overall governance strategy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Additional information about the policy engine status. This provides details about any failures or the current state of the policy engine lifecycle.</p>
   * @public
   */
  statusReasons: string[] | undefined;

  /**
   * <p>The guardrail providers registered on this policy engine, keyed by provider ID, including the built-in <code>BedrockGuardrails</code> provider.</p>
   * @public
   */
  policyInformationProviderConfiguration?: Record<string, PolicyInformationProviderConfiguration> | undefined;
}

/**
 * @public
 */
export interface UpdatePolicyEngineResponse {
  /**
   * <p>The unique identifier of the updated policy engine.</p>
   * @public
   */
  policyEngineId: string | undefined;

  /**
   * <p>The name of the updated policy engine.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The original creation timestamp of the policy engine.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the policy engine was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The ARN of the updated policy engine.</p>
   * @public
   */
  policyEngineArn: string | undefined;

  /**
   * <p>The current status of the updated policy engine.</p>
   * @public
   */
  status: PolicyEngineStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data.</p>
   * @public
   */
  encryptionKeyArn?: string | undefined;

  /**
   * <p>The updated description of the policy engine.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Additional information about the update status.</p>
   * @public
   */
  statusReasons: string[] | undefined;

  /**
   * <p>The guardrail providers registered on the policy engine after the update, keyed by provider ID, including the built-in <code>BedrockGuardrails</code> provider.</p>
   * @public
   */
  policyInformationProviderConfiguration?: Record<string, PolicyInformationProviderConfiguration> | undefined;
}

/**
 * @public
 */
export interface ListPolicyEnginesResponse {
  /**
   * <p>An array of policy engine objects that exist in the account. Each policy engine object contains the engine metadata, status, and key identifiers for further operations.</p>
   * @public
   */
  policyEngines: PolicyEngine[] | undefined;

  /**
   * <p>A pagination token that can be used in subsequent <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_ListPolicyEngines.html">ListPolicyEngines</a> calls to retrieve additional results. This token is only present when there are more results available. </p>
   * @public
   */
  nextToken?: string | undefined;
}
