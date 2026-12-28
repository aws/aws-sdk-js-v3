// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  AgentCoreGatewayProtocolType,
  AgentCoreRuntimeServerProtocol,
  AgentSkillsRepositoryProvider,
  AssociationApprovalStatus,
  AssociationStatus,
  AutoApprovalRule,
  AutoDetectionScope,
  AutoDetectionStatus,
  BotCategory,
  ClaimMatchOperatorType,
  CustomMetadataSchemaComplianceStatus,
  EndpointIpAddressType,
  IdentifierType,
  InboundTokenClaimValueType,
  ProvenanceRelation,
  QuarantineStatus,
  RecordType,
  RecordVisibilityConfigurationChange,
  RegistryAuthorizerType,
  RegistryFilterName,
  RegistryRecordCredentialProviderType,
  RegistryRecordFilterName,
  RegistryRecordOAuthGrantType,
  RegistryRecordStatus,
  RegistryStatus,
  SourceType,
  VerificationStatus,
} from "./enums";

/**
 * The configuration for an IAM role credential provider that signs requests to a registry record's source with Amazon Web Services
 * Signature Version 4 (SigV4). For an Amazon S3 skill source (an `s3://` URL), Amazon Web Services Agent Registry assumes the role to
 * read the object. The role must be in your Amazon Web Services account.
 *
 * @public
 */
export interface RegistryRecordIamCredentialProvider {
  /**
   * The Amazon Resource Name (ARN) of the IAM role to assume for request signing.
   *
   * @public
   */
  roleArn?: string | undefined;

  /**
   * The service name to use for request signing, such as execute-api. For an Amazon S3 skill source, omit it or set it to `s3`.
   *
   * @public
   */
  service?: string | undefined;

  /**
   * The Amazon Web Services Region to use for request signing. If not specified, the Region is derived from the source URL hostname,
   * falling back to the Region of the registry. For an Amazon S3 skill source, omit it or set it to the Region of the registry.
   *
   * @public
   */
  region?: string | undefined;
}

/**
 * The configuration for an OAuth 2.0 credential provider that authenticates requests to a registry record's source.
 *
 * @public
 */
export interface RegistryRecordOAuthCredentialProvider {
  /**
   * The Amazon Resource Name (ARN) of the OAuth 2.0 credential provider resource in Amazon Bedrock AgentCore Identity.
   *
   * @public
   */
  providerArn: string | undefined;

  /**
   * The OAuth 2.0 grant type used to obtain access tokens. A GitHub skill source requires `AUTHORIZATION_CODE`. Other sources, such as MCP
   * server and A2A agent card sources, use `CLIENT_CREDENTIALS`. A GitHub source takes exactly one OAuth credential provider, in the
   * registry's Amazon Web Services account and Region. Only an IAM role or IAM user in the account that owns the registry can set,
   * synchronize, or reauthorize it, and the caller needs `bedrock-agentcore:GetWorkloadAccessTokenForUserId` and
   * `bedrock-agentcore:GetResourceOauth2Token` on the registry's workload identity, `registry-` followed by the registry ID.
   *
   * @public
   */
  grantType?: RegistryRecordOAuthGrantType | undefined;

  /**
   * The OAuth 2.0 scopes to request when obtaining access tokens.
   *
   * @public
   */
  scopes?: string[] | undefined;

  /**
   * Additional parameters to include in the OAuth 2.0 token request.
   *
   * @public
   */
  customParameters?: Record<string, string> | undefined;

  /**
   * The URL that the user's browser returns to after the user approves access on GitHub, for the `AUTHORIZATION_CODE` grant. There, your
   * application completes the authorization by calling the Amazon Bedrock AgentCore Identity `CompleteResourceTokenAuth` operation with the
   * `userId` from `authorizationData`. If you omit it, the user returns to the Amazon Web Services Agent Registry console, which completes
   * the authorization when the user is signed in as the IAM principal that made the request. A request that joins an authorization already
   * in progress uses the return URL of the request that started it.
   *
   * @public
   */
  returnUrl?: string | undefined;
}

/**
 * The credential provider details for a registry record. Exactly one member is populated, matching the configured credential provider
 * type.
 *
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
   * The OAuth 2.0 credential provider details.
   *
   * @public
   */
  export interface OauthCredentialProviderMember {
    oauthCredentialProvider: RegistryRecordOAuthCredentialProvider;
    iamCredentialProvider?: never;
    $unknown?: never;
  }

  /**
   * The IAM role credential provider details.
   *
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
 * A credential provider configuration that specifies how to authenticate when fetching descriptor content from a registry record's source
 * URL.
 *
 * @public
 */
export interface RegistryRecordCredentialProviderConfiguration {
  /**
   * The type of credential provider.
   *
   * @public
   */
  credentialProviderType: RegistryRecordCredentialProviderType | undefined;

  /**
   * The credential provider details corresponding to the specified credential provider type.
   *
   * @public
   */
  credentialProvider: RegistryRecordCredentialProviderUnion | undefined;
}

/**
 * URL-based descriptor source configuration, with credential provider configurations for authenticated URL retrieval.
 *
 * @public
 */
export interface DescriptorSourceFromUrl {
  /**
   * The URL from which the descriptor content is retrieved. For an agent skill source, specify an `s3://` URL of an object in a bucket in
   * the same Amazon Web Services Region as the registry. For a GitHub skill source, specify a GitHub folder URL in the form
   * `https://host/owner/repo/tree/branch-or-tag/path`. Other descriptor sources use `https://` URLs.
   *
   * @public
   */
  url: string | undefined;

  /**
   * The credential providers used to authenticate when fetching descriptor content from the source URL.
   *
   * @public
   */
  credentialProviderConfigurations?: RegistryRecordCredentialProviderConfiguration[] | undefined;
}

/**
 * The source configuration that defines where descriptor content is retrieved from.
 *
 * @public
 */
export interface DescriptorSource {
  /**
   * URL-based descriptor source, populated when descriptor content is synchronized from a URL.
   *
   * @public
   */
  fromUrl?: DescriptorSourceFromUrl | undefined;
}

/**
 * Descriptor that defines the content of an A2A (Agent-to-Agent) agent card registry record. The content is validated against the A2A
 * protocol schema.
 *
 * @public
 */
export interface A2aAgentCardDescriptor {
  /**
   * The A2A agent card content, serialized as descriptor payload data.
   *
   * @public
   */
  data?: string | undefined;

  /**
   * The schema version of the descriptor payload.
   *
   * @public
   */
  dataSchemaVersion?: string | undefined;

  /**
   * The optional source configuration used to synchronize the A2A agent card descriptor content.
   *
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * The expected value used to match a claim. Exactly one member is set.
 *
 * @public
 */
export type ClaimMatchValueType =
  | ClaimMatchValueType.MatchValueStringMember
  | ClaimMatchValueType.MatchValueStringListMember
  | ClaimMatchValueType.$UnknownMember;

/**
 * @public
 */
export namespace ClaimMatchValueType {
  /**
   * A single string value to match the claim against.
   *
   * @public
   */
  export interface MatchValueStringMember {
    matchValueString: string;
    matchValueStringList?: never;
    $unknown?: never;
  }

  /**
   * A list of string values to match the claim against.
   *
   * @public
   */
  export interface MatchValueStringListMember {
    matchValueString?: never;
    matchValueStringList: string[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    matchValueString?: never;
    matchValueStringList?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    matchValueString: (value: string) => T;
    matchValueStringList: (value: string[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The value and match operator used to authorize a claim during JWT validation.
 *
 * @public
 */
export interface AuthorizingClaimMatchValueType {
  /**
   * The expected value or values that the claim is compared against.
   *
   * @public
   */
  claimMatchValue: ClaimMatchValueType | undefined;

  /**
   * The operator used to compare the claim value against the expected value.
   *
   * @public
   */
  claimMatchOperator: ClaimMatchOperatorType | undefined;
}

/**
 * A validation rule applied to a single claim of an inbound JWT.
 *
 * @public
 */
export interface CustomClaimValidationType {
  /**
   * The name of the claim in the inbound token to validate.
   *
   * @public
   */
  inboundTokenClaimName: string | undefined;

  /**
   * The value type of the claim in the inbound token, either a string or an array of strings.
   *
   * @public
   */
  inboundTokenClaimValueType: InboundTokenClaimValueType | undefined;

  /**
   * The value and match operator used to authorize the claim.
   *
   * @public
   */
  authorizingClaimMatchValue: AuthorizingClaimMatchValueType | undefined;
}

/**
 * A service-managed private endpoint provisioned within a customer VPC.
 *
 * @public
 */
export interface ManagedVpcResource {
  /**
   * The identifier of the VPC in which the private endpoint is provisioned.
   *
   * @public
   */
  vpcIdentifier: string | undefined;

  /**
   * The identifiers of the subnets in which the private endpoint network interfaces are placed.
   *
   * @public
   */
  subnetIds: string[] | undefined;

  /**
   * The IP address type used by the private endpoint, either IPV4 or IPV6.
   *
   * @public
   */
  endpointIpAddressType: EndpointIpAddressType | undefined;

  /**
   * The identifiers of the security groups associated with the private endpoint network interfaces.
   *
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * The tags applied to the service-managed VPC resource.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The routing domain used to resolve traffic through the private endpoint.
   *
   * @public
   */
  routingDomain?: string | undefined;
}

/**
 * A self-managed private endpoint backed by a VPC Lattice resource configuration. Exactly one member is set.
 *
 * @public
 */
export type SelfManagedLatticeResource =
  | SelfManagedLatticeResource.ResourceConfigurationIdentifierMember
  | SelfManagedLatticeResource.$UnknownMember;

/**
 * @public
 */
export namespace SelfManagedLatticeResource {
  /**
   * The identifier of the VPC Lattice resource configuration, specified as a resource configuration ID or ARN.
   *
   * @public
   */
  export interface ResourceConfigurationIdentifierMember {
    resourceConfigurationIdentifier: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    resourceConfigurationIdentifier?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    resourceConfigurationIdentifier: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A private network endpoint used to reach a resource over a private path. Exactly one member is set.
 *
 * @public
 */
export type PrivateEndpoint =
  | PrivateEndpoint.ManagedVpcResourceMember
  | PrivateEndpoint.SelfManagedLatticeResourceMember
  | PrivateEndpoint.$UnknownMember;

/**
 * @public
 */
export namespace PrivateEndpoint {
  /**
   * A private endpoint backed by a self-managed VPC Lattice resource configuration.
   *
   * @public
   */
  export interface SelfManagedLatticeResourceMember {
    selfManagedLatticeResource: SelfManagedLatticeResource;
    managedVpcResource?: never;
    $unknown?: never;
  }

  /**
   * A private endpoint backed by a service-managed VPC resource.
   *
   * @public
   */
  export interface ManagedVpcResourceMember {
    selfManagedLatticeResource?: never;
    managedVpcResource: ManagedVpcResource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    selfManagedLatticeResource?: never;
    managedVpcResource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    selfManagedLatticeResource: (value: SelfManagedLatticeResource) => T;
    managedVpcResource: (value: ManagedVpcResource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A mapping of a domain to the private endpoint used to reach it.
 *
 * @public
 */
export interface PrivateEndpointOverride {
  /**
   * The domain name to which this private endpoint override applies.
   *
   * @public
   */
  domain: string | undefined;

  /**
   * The private endpoint used to reach the specified domain.
   *
   * @public
   */
  privateEndpoint: PrivateEndpoint | undefined;
}

/**
 * Configuration for a custom JWT authorizer that validates inbound bearer tokens against an OpenID Connect identity provider.
 *
 * @public
 */
export interface CustomJWTAuthorizerConfiguration {
  /**
   * The OpenID Connect discovery or OAuth 2.0 authorization server metadata URL used to retrieve the identity provider's metadata and
   * signing keys.
   *
   * @public
   */
  discoveryUrl: string | undefined;

  /**
   * The audience values accepted during JWT validation. A token is rejected if none of its audience claims match.
   *
   * @public
   */
  allowedAudience?: string[] | undefined;

  /**
   * The client identifiers accepted during JWT validation. A token is rejected if it was not issued to one of these clients.
   *
   * @public
   */
  allowedClients?: string[] | undefined;

  /**
   * The scopes accepted during JWT validation. A token is rejected if it does not carry one of these scopes.
   *
   * @public
   */
  allowedScopes?: string[] | undefined;

  /**
   * Additional custom claim validations applied to the inbound JWT.
   *
   * @public
   */
  customClaims?: CustomClaimValidationType[] | undefined;

  /**
   * The private endpoint used to reach the identity provider's discovery URL over a private network path.
   *
   * @public
   */
  privateEndpoint?: PrivateEndpoint | undefined;

  /**
   * Per-domain private endpoint overrides that route specific identity provider domains through distinct private endpoints.
   *
   * @public
   */
  privateEndpointOverrides?: PrivateEndpointOverride[] | undefined;
}

/**
 * The authorizer configuration for a registry. Exactly one member is set.
 *
 * @public
 */
export type AuthorizerConfiguration =
  | AuthorizerConfiguration.CustomJWTAuthorizerMember
  | AuthorizerConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace AuthorizerConfiguration {
  /**
   * Configuration for a custom JWT authorizer.
   *
   * @public
   */
  export interface CustomJWTAuthorizerMember {
    customJWTAuthorizer: CustomJWTAuthorizerConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    customJWTAuthorizer?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    customJWTAuthorizer: (value: CustomJWTAuthorizerConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The workload identity details associated with a source resource. Present on the source details of a provenance entry when the upstream
 * resource has a workload identity configured.
 *
 * @public
 */
export interface WorkloadIdentityDetails {
  /**
   * The Amazon Resource Name (ARN) of the workload identity associated with the source resource.
   *
   * @public
   */
  workloadIdentityArn: string | undefined;
}

/**
 * The source details for a registry record that was auto-detected from an Amazon Bedrock AgentCore Gateway resource.
 *
 * @public
 */
export interface AgentCoreGatewaySourceDetails {
  /**
   * The protocol type of the AgentCore Gateway resource that the registry record was detected from, for example `MCP`.
   *
   * @public
   */
  protocolType?: AgentCoreGatewayProtocolType | undefined;

  /**
   * The type of authorizer configured on the AgentCore Gateway resource that the registry record was detected from.
   *
   * @public
   */
  authorizerType?: string | undefined;

  /**
   * The authorizer configuration for a registry. Exactly one member is set.
   *
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * The workload identity details for the AgentCore Gateway resource. Present when the gateway has a workload identity configured.
   *
   * @public
   */
  workloadIdentityDetails?: WorkloadIdentityDetails | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM workload identity template associated with the AgentCore Gateway resource. Present when the
   * gateway has a workload identity template configured. Otherwise, this field is absent.
   *
   * @public
   */
  workloadIdentityTemplateArn?: string | undefined;
}

/**
 * The protocol configuration of an AgentCore Runtime resource that a registry record was auto-detected from.
 *
 * @public
 */
export interface AgentCoreRuntimeProtocolConfiguration {
  /**
   * The server protocol used by the AgentCore Runtime, such as `MCP`, `HTTP`, `A2A`, or `AGUI`.
   *
   * @public
   */
  serverProtocol?: AgentCoreRuntimeServerProtocol | undefined;
}

/**
 * The source details for a registry record that was auto-detected from an Amazon Bedrock AgentCore Runtime resource.
 *
 * @public
 */
export interface AgentCoreRuntimeSourceDetails {
  /**
   * The protocol configuration of the AgentCore Runtime resource that the registry record was detected from.
   *
   * @public
   */
  protocolConfiguration?: AgentCoreRuntimeProtocolConfiguration | undefined;

  /**
   * The authorizer configuration for a registry. Exactly one member is set.
   *
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * The workload identity details for the AgentCore Runtime resource. Present when the runtime has a workload identity configured.
   *
   * @public
   */
  workloadIdentityDetails?: WorkloadIdentityDetails | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM workload identity template associated with the AgentCore Runtime resource. Present when the
   * runtime has a workload identity template configured. Otherwise, this field is absent.
   *
   * @public
   */
  workloadIdentityTemplateArn?: string | undefined;
}

/**
 * @public
 */
export interface AssociatePublisherRequest {
  /**
   * The Amazon Resource Name (ARN) of the registry record to associate with the publisher. The registry record must be `APPROVED`.
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the publisher to associate the registry record with. The publisher must be `ACTIVE`.
   *
   * @public
   */
  publisherArn: string | undefined;

  /**
   * An optional Domain Name System (DNS) label to place in front of the publisher's domain in the public identifier. For example, `agents`
   * with the domain `example.com` produces the authority `agents.example.com`. If you omit it, the public identifier uses the publisher's
   * domain. The label can contain letters, digits, and hyphens, can't start or end with a hyphen, and can be up to 63 characters long.
   *
   * @public
   */
  subdomain?: string | undefined;

  /**
   * An optional ordered list of categories to include in the public identifier, after the domain. You can specify up to 8 categories. Each
   * category can be up to 64 characters long and can contain lowercase letters, digits, periods (.), underscores (_), and hyphens (-).
   *
   * @public
   */
  categories?: string[] | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same client token, the service returns the original association instead of creating a new one.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The association between the registry record and the publisher, including the record's public identifier. A retry with the original
 * `clientToken` returns the original association.
 *
 * @public
 */
export interface AssociatePublisherResponse {
  /**
   * The Amazon Resource Name (ARN) of the associated registry record.
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The public identifier assigned to the registry record. It has the form `urn:air:authority:[category/...]name[:kind]`:
   *
   * - `authority` - The publisher's domain, prefixed by the subdomain if you specified one, in lowercase.
   * - `category` - The categories that you specified, in order, each followed by `/`. Absent if you specified none.
   * - `name` - The registry record's name.
   * - `kind` - A suffix derived from the record type: `mcp` for `MCP`, `agent` for `AGENT` and `CUSTOM`, `skill` for `SKILL`, and `webbot`
   *   for `WEB_BOT`. Gateway records have no suffix.
   *
   * For example, `urn:air:example.com:finance-agent`, `urn:air:agents.example.com:financial/money/finance-agent`, and
   * `urn:air:example.com:weather:mcp`.
   *
   * @public
   */
  publicIdentifier: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the publisher that the registry record is associated with.
   *
   * @public
   */
  publisher: string | undefined;

  /**
   * The status of the association. A newly created association is `PENDING_APPROVAL`. A retry with the original `clientToken` returns the
   * association's current status, which is one of the following:
   *
   * - `PENDING_APPROVAL` - The association is waiting for a curator to approve or reject it.
   * - `APPROVED` - A curator approved the association.
   * - `REJECTED` - A curator rejected the association.
   * - `SUSPENDED` - The association was approved but is suspended, for example because the publisher's domain could no longer be verified.
   *   `statusReason`, when present, describes why.
   *
   * @public
   */
  status: AssociationStatus | undefined;

  /**
   * The reason for the association's current status. Present only when a reason is available.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * Describes a single input field that failed validation.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The name of the field that failed validation.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A description of why the field failed validation.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface DisassociatePublisherRequest {
  /**
   * The Amazon Resource Name (ARN) of the registry record to disassociate from its publisher.
   *
   * @public
   */
  recordArn: string | undefined;
}

/**
 * @public
 */
export interface ListPublisherAssociationsRequest {
  /**
   * The Amazon Resource Name (ARN) of a publisher. If you specify it, only the associations for this publisher are returned.
   *
   * @public
   */
  publisherArn?: string | undefined;

  /**
   * The maximum number of results to return in a single call.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results. Use the value returned in the previous response.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * An association between a registry record and a publisher, including the public identifier assigned to the registry record.
 *
 * @public
 */
export interface PublisherAssociation {
  /**
   * The Amazon Resource Name (ARN) of the associated registry record.
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The public identifier assigned to the registry record. It has the form `urn:air:authority:[category/...]name[:kind]`:
   *
   * - `authority` - The publisher's domain, prefixed by the subdomain if you specified one, in lowercase.
   * - `category` - The categories that you specified, in order, each followed by `/`. Absent if you specified none.
   * - `name` - The registry record's name.
   * - `kind` - A suffix derived from the record type: `mcp` for `MCP`, `agent` for `AGENT` and `CUSTOM`, `skill` for `SKILL`, and `webbot`
   *   for `WEB_BOT`. Gateway records have no suffix.
   *
   * For example, `urn:air:example.com:finance-agent`, `urn:air:agents.example.com:financial/money/finance-agent`, and
   * `urn:air:example.com:weather:mcp`.
   *
   * @public
   */
  publicIdentifier: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the publisher that the registry record is associated with.
   *
   * @public
   */
  publisher: string | undefined;

  /**
   * The status of the association is one of the following:
   *
   * - `PENDING_APPROVAL` - The association is waiting for a curator to approve or reject it.
   * - `APPROVED` - A curator approved the association.
   * - `REJECTED` - A curator rejected the association.
   * - `SUSPENDED` - The association was approved but is suspended, for example because the publisher's domain could no longer be verified.
   *   `statusReason`, when present, describes why.
   *
   * @public
   */
  status: AssociationStatus | undefined;

  /**
   * The reason for the association's current status, such as why it is suspended. Present only when a reason is available.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * @public
 */
export interface ListPublisherAssociationsResponse {
  /**
   * The publisher associations on this page of results.
   *
   * @public
   */
  items: PublisherAssociation[] | undefined;

  /**
   * The token to use to get the next page of results. Absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePublisherAssociationApprovalStatusRequest {
  /**
   * The Amazon Resource Name (ARN) of the registry record whose publisher association you're deciding on.
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The decision on the association: `APPROVED` or `REJECTED`.
   *
   * @public
   */
  approvalStatus: AssociationApprovalStatus | undefined;

  /**
   * The reason for the decision. Can be an empty string, and can be up to 255 characters long.
   *
   * @public
   */
  approvalStatusReason: string | undefined;
}

/**
 * @public
 */
export interface UpdatePublisherAssociationApprovalStatusResponse {}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource to list tags for. Supported resources include registries and registry records.
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * The tags currently associated with the resource, as a map of tag keys to tag values.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Identifies a publisher by one of the supported identifier types. A domain name is the only supported type.
 *
 * @public
 */
export type Identifier =
  | Identifier.DomainMember
  | Identifier.$UnknownMember;

/**
 * @public
 */
export namespace Identifier {
  /**
   * The fully qualified domain name of the publisher, such as `example.com`. The name must have at least two labels and can be up to 253
   * characters long. Domain names aren't case sensitive.
   *
   * @public
   */
  export interface DomainMember {
    domain: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    domain?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    domain: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreatePublisherRequest {
  /**
   * The domain that the publisher represents.
   *
   * @public
   */
  value: Identifier | undefined;

  /**
   * The tags to attach to the publisher. Each tag is a key-value pair. You can attach up to 50 tags.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same client token, the service returns the existing publisher instead of creating a new one.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The Domain Name System (DNS) TXT record that you create to prove that you control a publisher's domain.
 *
 * @public
 */
export interface DomainChallenge {
  /**
   * The name of the DNS TXT record to create, such as `_acme-challenge.example.com`.
   *
   * @public
   */
  recordName: string | undefined;

  /**
   * The value to publish in the DNS TXT record. A new value is issued each time verification restarts, and earlier values no longer verify
   * the domain.
   *
   * @public
   */
  recordValue: string | undefined;
}

/**
 * The new publisher, in `ACTION_REQUIRED`, with the `domainChallenge` to publish as a DNS TXT record. A retry with the original
 * `clientToken` returns the existing publisher.
 *
 * @public
 */
export interface CreatePublisherResponse {
  /**
   * The domain that the publisher represents.
   *
   * @public
   */
  value: Identifier | undefined;

  /**
   * The type of the publisher's identifier. `DOMAIN` is the only supported value.
   *
   * @public
   */
  identifierType?: IdentifierType | undefined;

  /**
   * The domain verification status of the publisher. A newly created publisher is `ACTION_REQUIRED`. A retry with the original
   * `clientToken` returns the publisher's current status.
   *
   * @public
   */
  status: VerificationStatus | undefined;

  /**
   * The reason for the publisher's current status. Present only when a reason is available.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The Domain Name System (DNS) TXT record to create to prove that you control the publisher's domain. While the publisher is
   * `ACTION_REQUIRED`, create a TXT record with this `recordName` and `recordValue`. After the registry finds the record, the publisher
   * becomes `ACTIVE`. You can then associate registry records with it by calling `AssociatePublisher`.
   *
   * @public
   */
  domainChallenge?: DomainChallenge | undefined;

  /**
   * The tags attached to the publisher.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The date and time that the publisher was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time that the publisher was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the publisher.
   *
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * @public
 */
export interface DeletePublisherRequest {
  /**
   * The Amazon Resource Name (ARN) of the publisher to delete.
   *
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * @public
 */
export interface GetPublisherRequest {
  /**
   * The Amazon Resource Name (ARN) of the publisher to get.
   *
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * A publisher, including its verification status and the DNS challenge for its domain.
 *
 * @public
 */
export interface Publisher {
  /**
   * The domain that the publisher represents.
   *
   * @public
   */
  value: Identifier | undefined;

  /**
   * The type of the publisher's identifier. `DOMAIN` is the only supported value.
   *
   * @public
   */
  identifierType?: IdentifierType | undefined;

  /**
   * The domain verification status of the publisher:
   *
   * - `ACTION_REQUIRED` - The registry is waiting to find the DNS TXT record described by `domainChallenge`.
   * - `ACTIVE` - The domain is verified. You can associate registry records with the publisher.
   * - `SUSPENDED` - The domain was verified, but a later check found the TXT record missing or changed. The publisher returns to `ACTIVE`
   *   when the record is found again, and becomes `FAILED` if the record stays missing. If you can't restore the record, call
   *   `ValidatePublisher` to restart verification with a new challenge.
   * - `FAILED` - Verification didn't succeed, for example because the TXT record wasn't found in time or another account verified the
   *   domain first. Call `ValidatePublisher` to try again.
   * - `DELETING` - A delete is in progress. You can't associate registry records with the publisher.
   *
   * @public
   */
  status: VerificationStatus | undefined;

  /**
   * The reason for the publisher's current status, such as why verification failed. Present only when a reason is available.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The DNS TXT record to create to verify that you control the publisher's domain.
   *
   * @public
   */
  domainChallenge?: DomainChallenge | undefined;

  /**
   * The tags attached to the publisher.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The date and time that the publisher was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time that the publisher was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the publisher.
   *
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * @public
 */
export interface ListPublishersRequest {
  /**
   * The maximum number of results to return in a single call.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results. Use the value returned in the previous response.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary information about a publisher.
 *
 * @public
 */
export interface PublisherSummary {
  /**
   * The domain that the publisher represents.
   *
   * @public
   */
  value: Identifier | undefined;

  /**
   * The type of the publisher's identifier. `DOMAIN` is the only supported value.
   *
   * @public
   */
  identifierType?: IdentifierType | undefined;

  /**
   * The domain verification status of the publisher. Only an `ACTIVE` publisher accepts new registry record associations. The status is one
   * of the following:
   *
   * - `ACTION_REQUIRED` - The registry is waiting to find the Domain Name System (DNS) TXT record described by the publisher's
   *   `domainChallenge`, which `GetPublisher` returns.
   * - `ACTIVE` - The domain is verified. You can associate registry records with the publisher.
   * - `SUSPENDED` - The domain was verified, but a later check found the TXT record missing or changed. The publisher returns to `ACTIVE`
   *   when the record is found again, and becomes `FAILED` if the record stays missing. If you can't restore the record, call
   *   `ValidatePublisher` to restart verification with a new challenge.
   * - `FAILED` - Verification didn't succeed, for example because the TXT record wasn't found in time or another account verified the
   *   domain first. Call `ValidatePublisher` to try again.
   * - `DELETING` - A delete is in progress. You can't associate registry records with the publisher.
   *
   * @public
   */
  status: VerificationStatus | undefined;

  /**
   * The date and time that the publisher was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the publisher.
   *
   * @public
   */
  publisherArn: string | undefined;

  /**
   * The number of registry records associated with the publisher, in any association status. Absent when the count isn't available.
   *
   * @public
   */
  associationCount?: number | undefined;

  /**
   * The number of the publisher's associations that are `PENDING_APPROVAL`. Absent when the count isn't available.
   *
   * @public
   */
  pendingAssociationApprovalCount?: number | undefined;
}

/**
 * @public
 */
export interface ListPublishersResponse {
  /**
   * Summaries of the publishers on this page of results.
   *
   * @public
   */
  items: PublisherSummary[] | undefined;

  /**
   * The token to use to get the next page of results. Absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ValidatePublisherRequest {
  /**
   * The Amazon Resource Name (ARN) of the publisher to verify again.
   *
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * The publisher after verification restarts, in `ACTION_REQUIRED` with a new `domainChallenge`.
 *
 * @public
 */
export interface ValidatePublisherResponse {
  /**
   * The domain that the publisher represents.
   *
   * @public
   */
  value: Identifier | undefined;

  /**
   * The type of the publisher's identifier. `DOMAIN` is the only supported value.
   *
   * @public
   */
  identifierType?: IdentifierType | undefined;

  /**
   * The domain verification status of the publisher. After verification restarts, the status is `ACTION_REQUIRED`.
   *
   * @public
   */
  status: VerificationStatus | undefined;

  /**
   * The reason for the publisher's current status. Present only when a reason is available.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The new DNS TXT record to create to verify that you control the publisher's domain.
   *
   * @public
   */
  domainChallenge?: DomainChallenge | undefined;

  /**
   * The tags attached to the publisher.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The date and time that the publisher was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time that the publisher was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the publisher.
   *
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * A skill package to upload with a registry record: a ZIP archive of a skill that follows the Agent Skills specification. The registry
 * validates the package asynchronously, stores it, and sets `skillMd.data` from the package's SKILL.md.
 *
 * @public
 */
export interface RegistryRecordArtifactUpload {
  /**
   * The ZIP archive of the skill package, up to 5 MiB (5,242,880 bytes). In a JSON request, the content is base64-encoded. The Amazon Web
   * Services SDKs encode it for you.
   *
   * @public
   */
  content: Uint8Array | undefined;

  /**
   * The optional SHA-256 checksum of the ZIP archive, as 64 lowercase hexadecimal characters, computed over the archive's bytes rather than
   * its base64 text. If it doesn't match the content, the request fails with a `ValidationException`.
   *
   * @public
   */
  sha256?: string | undefined;
}

/**
 * Markdown-format descriptor containing an agent skills document.
 *
 * @public
 */
export interface AgentSkillsMdDescriptor {
  /**
   * The agent skills markdown content, serialized as descriptor payload data.
   *
   * @public
   */
  data?: string | undefined;

  /**
   * The schema version of the descriptor payload.
   *
   * @public
   */
  dataSchemaVersion?: string | undefined;

  /**
   * The optional source of the skill's SKILL.md only. The registry synchronizes the SKILL.md from this source into `data`. Specify an
   * `s3://` URL of a SKILL.md object, or a GitHub folder URL together with `repositoryProvider` set to `GITHUB`. The registry rejects a new
   * `https://` URL without `repositoryProvider`, and you can't set both this source and `skillPackage.source`.
   *
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * Descriptor that names the source that the registry synchronizes a full skill package from. It holds only the source. The record's
 * `artifact` member returns the package that the registry reads from this source.
 *
 * @public
 */
export interface AgentSkillsPackageDescriptor {
  /**
   * The source of the skill package. Specify an `s3://` URL of a ZIP object, or a GitHub folder URL together with `repositoryProvider` set
   * to `GITHUB`. For a GitHub folder, the registry builds the package from every file in the folder.
   *
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * The settings of a source that the registry reads from Amazon S3.
 *
 * @public
 */
export interface S3SourceConfiguration {
  /**
   * The ID of the Amazon Web Services account that owns the source bucket. The registry checks that the bucket belongs to this account each
   * time it reads the source. If you omit it for a source that uses an IAM role, the registry expects the bucket to be in the role's
   * account. If you omit it for a source that has no credential provider, which the registry reads as a public object, the request fails
   * with a `ValidationException`.
   *
   * @public
   */
  bucketOwnerAccountId?: string | undefined;
}

/**
 * The provider-specific settings of a skill source. Specify the member that matches the source's provider, such as `s3` for an Amazon S3
 * source.
 *
 * @public
 */
export type AgentSkillsSourceConfiguration =
  | AgentSkillsSourceConfiguration.S3Member
  | AgentSkillsSourceConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace AgentSkillsSourceConfiguration {
  /**
   * The settings of an Amazon S3 source.
   *
   * @public
   */
  export interface S3Member {
    s3: S3SourceConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3: (value: S3SourceConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Additional data associated with an agent skills definition descriptor: the skill's SKILL.md and the source that the registry
 * synchronizes the skill from. A record synchronizes from one source at most, either `skillMd.source` for SKILL.md only or
 * `skillPackage.source` for the full skill package. When the record has a skill package or a synchronized source, the registry sets
 * `skillMd.data` from the SKILL.md in that package or source.
 *
 * @public
 */
export interface AgentSkillsAdditionalData {
  /**
   * The markdown skill content associated with an agent skills definition.
   *
   * @public
   */
  skillMd?: AgentSkillsMdDescriptor | undefined;

  /**
   * The source that the registry synchronizes the full skill package from. The registry validates and stores the package, sets
   * `skillMd.data` from its SKILL.md, and returns the package in the `artifact` member of `GetRegistryRecord`. You can't set both this
   * source and `skillMd.source`.
   *
   * @public
   */
  skillPackage?: AgentSkillsPackageDescriptor | undefined;

  /**
   * The repository provider of the record's skill source. Set it to `GITHUB` when `skillMd.source` or `skillPackage.source` is a GitHub
   * folder URL. The registry treats an `https://` source as a GitHub source only when this member is set. Don't set it for an Amazon S3
   * source.
   *
   * @public
   */
  repositoryProvider?: AgentSkillsRepositoryProvider | undefined;

  /**
   * The provider-specific settings of the record's skill source. For an Amazon S3 source, `s3.bucketOwnerAccountId` specifies the account
   * that owns the source bucket.
   *
   * @public
   */
  sourceConfiguration?: AgentSkillsSourceConfiguration | undefined;
}

/**
 * Descriptor that defines an agent skills registry record and its associated content.
 *
 * @public
 */
export interface AgentSkillsDefinitionDescriptor {
  /**
   * The agent skills definition content, serialized as descriptor payload data.
   *
   * @public
   */
  data?: string | undefined;

  /**
   * The schema version of the descriptor payload.
   *
   * @public
   */
  dataSchemaVersion?: string | undefined;

  /**
   * Additional data associated with the agent skills definition descriptor.
   *
   * @public
   */
  additionalData?: AgentSkillsAdditionalData | undefined;
}

/**
 * A registry record descriptor for the AG-UI (Agent-User Interaction) protocol.
 *
 * @public
 */
export interface AgUiDescriptor {
  /**
   * The source configuration that defines where descriptor content is retrieved from.
   *
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * Custom descriptor for user-defined content
 *
 * @public
 */
export interface CustomDescriptor {
  /**
   * The custom descriptor content, serialized as descriptor payload data.
   *
   * @public
   */
  data?: string | undefined;
}

/**
 * A registry record descriptor for the HTTP protocol. This descriptor is source-only: its content is synchronized from the configured
 * source URL rather than supplied inline.
 *
 * @public
 */
export interface HttpDescriptor {
  /**
   * The source configuration that defines where descriptor content is retrieved from.
   *
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * MCP tools descriptor containing tool definitions
 *
 * @public
 */
export interface McpToolsDescriptor {
  /**
   * The MCP tools descriptor content, serialized as descriptor payload data.
   *
   * @public
   */
  data?: string | undefined;

  /**
   * The schema version of the descriptor payload.
   *
   * @public
   */
  dataSchemaVersion?: string | undefined;
}

/**
 * Additional data for an MCP server descriptor
 *
 * @public
 */
export interface McpServerAdditionalData {
  /**
   * The MCP tools descriptor that defines the tools exposed by the MCP server.
   *
   * @public
   */
  tools?: McpToolsDescriptor | undefined;
}

/**
 * Descriptor that defines the content of an MCP (Model Context Protocol) server registry record, including the server definition and its
 * tool definitions. The content is validated against the MCP protocol schema.
 *
 * @public
 */
export interface McpServerDescriptor {
  /**
   * The MCP server descriptor content, serialized as descriptor payload data.
   *
   * @public
   */
  data?: string | undefined;

  /**
   * The schema version of the descriptor payload.
   *
   * @public
   */
  dataSchemaVersion?: string | undefined;

  /**
   * Additional data associated with the MCP server descriptor, such as tool definitions.
   *
   * @public
   */
  additionalData?: McpServerAdditionalData | undefined;

  /**
   * The optional source configuration used to synchronize the MCP server descriptor content.
   *
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * The additional data for a signature agent card descriptor, such as the bot category of the web bot.
 *
 * @public
 */
export interface SignatureAgentCardAdditionalData {
  /**
   * The bot category that describes the purpose of the web bot identified by the signature agent card descriptor.
   *
   * @public
   */
  category?: BotCategory | undefined;
}

/**
 * Descriptor that defines the content of a signature agent card, which identifies a web bot and references the JSON Web Key Set used to
 * verify its HTTP message signatures.
 *
 * @public
 */
export interface SignatureAgentCardDescriptor {
  /**
   * The signature agent card content, serialized as descriptor payload data.
   *
   * @public
   */
  data?: string | undefined;

  /**
   * The schema version of the descriptor payload.
   *
   * @public
   */
  dataSchemaVersion?: string | undefined;

  /**
   * The optional source configuration used to synchronize the signature agent card descriptor content.
   *
   * @public
   */
  source?: DescriptorSource | undefined;

  /**
   * Additional data associated with the signature agent card descriptor, such as the bot category.
   *
   * @public
   */
  additionalData?: SignatureAgentCardAdditionalData | undefined;
}

/**
 * The typed set of descriptors for a registry record. Exactly one descriptor field is populated based on the record type.
 *
 * @public
 */
export interface Descriptors {
  /**
   * The MCP server descriptor, populated when the record type is MCP.
   *
   * @public
   */
  mcpServer?: McpServerDescriptor | undefined;

  /**
   * The A2A agent card descriptor, populated when the record type is AGENT.
   *
   * @public
   */
  a2aAgentCard?: A2aAgentCardDescriptor | undefined;

  /**
   * The agent skills definition descriptor, populated when the record type is SKILL.
   *
   * @public
   */
  agentSkillsDefinition?: AgentSkillsDefinitionDescriptor | undefined;

  /**
   * The custom descriptor, populated when the record type is CUSTOM.
   *
   * @public
   */
  custom?: CustomDescriptor | undefined;

  /**
   * The HTTP descriptor, populated for records detected from an HTTP protocol source.
   *
   * @public
   */
  http?: HttpDescriptor | undefined;

  /**
   * The AG-UI descriptor, populated for records detected from an AG-UI protocol source.
   *
   * @public
   */
  agui?: AgUiDescriptor | undefined;

  /**
   * The signature agent card descriptor, populated when the record type is WEB_BOT.
   *
   * @public
   */
  signatureAgentCard?: SignatureAgentCardDescriptor | undefined;
}

/**
 * The source details for a registry record that was auto-detected from an Amazon Web Services DevOps Agent agent space.
 *
 * @public
 */
export interface DevOpsAgentAgentSpaceSourceDetails {
  /**
   * The timestamp when you created the agent space in Amazon Web Services DevOps Agent. This differs from the creation time of the registry
   * record.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The timestamp when you last updated the agent space in Amazon Web Services DevOps Agent. This differs from the last update time of the
   * registry record.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * The source details for a registry record that was auto-detected from an Amazon Elastic Kubernetes Service (Amazon EKS) Deployment.
 *
 * @public
 */
export interface EksDeploymentSourceDetails {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Elastic Kubernetes Service (Amazon EKS) cluster that runs the Deployment.
   *
   * @public
   */
  clusterArn: string | undefined;

  /**
   * The Kubernetes namespace of the Deployment.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the Kubernetes Deployment.
   *
   * @public
   */
  deploymentName: string | undefined;

  /**
   * The Kubernetes service account that the Deployment's pods run as. Absent when the pod template does not set one, in which case the pods
   * run as the namespace's default service account.
   *
   * @public
   */
  serviceAccountName?: string | undefined;

  /**
   * The value of the `agent-registry.amazonaws.com/workload-type` label on the Deployment. The registry record type is derived from this
   * value.
   *
   * @public
   */
  workloadType: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM workload identity template of the Amazon EKS Pod Identity association for the Deployment's
   * service account. Absent when the service account has no association, the association has no template, or its workload identity is
   * disabled.
   *
   * @public
   */
  workloadIdentityTemplateArn?: string | undefined;
}

/**
 * The source details for a registry record that was auto-detected from an Amazon Quick agent.
 *
 * @public
 */
export interface QuickAgentSourceDetails {
  /**
   * The timestamp when you created the agent in Amazon Quick. This differs from the creation time of the registry record.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The timestamp when you last updated the agent in Amazon Quick. This differs from the last update time of the registry record.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * The details about the upstream source from which a registry record was detected. Exactly one member is populated, corresponding to the
 * source type.
 *
 * @public
 */
export type SourceDetails =
  | SourceDetails.AgentcoreGatewayMember
  | SourceDetails.AgentcoreRuntimeMember
  | SourceDetails.DevopsAgentAgentSpaceMember
  | SourceDetails.EksDeploymentMember
  | SourceDetails.QuickAgentMember
  | SourceDetails.$UnknownMember;

/**
 * @public
 */
export namespace SourceDetails {
  /**
   * The source details for a registry record that was auto-detected from an Amazon Bedrock AgentCore Runtime resource. Populated when the
   * source type is `AWS::BedrockAgentCore::Runtime`.
   *
   * @public
   */
  export interface AgentcoreRuntimeMember {
    agentcoreRuntime: AgentCoreRuntimeSourceDetails;
    agentcoreGateway?: never;
    quickAgent?: never;
    devopsAgentAgentSpace?: never;
    eksDeployment?: never;
    $unknown?: never;
  }

  /**
   * The source details for a registry record that was auto-detected from an Amazon Bedrock AgentCore Gateway resource. Populated when the
   * source type is `AWS::BedrockAgentCore::Gateway`.
   *
   * @public
   */
  export interface AgentcoreGatewayMember {
    agentcoreRuntime?: never;
    agentcoreGateway: AgentCoreGatewaySourceDetails;
    quickAgent?: never;
    devopsAgentAgentSpace?: never;
    eksDeployment?: never;
    $unknown?: never;
  }

  /**
   * The source details for a registry record that was auto-detected from an Amazon Quick agent. Populated when the source type is
   * `AWS::QuickSight::Agent`.
   *
   * @public
   */
  export interface QuickAgentMember {
    agentcoreRuntime?: never;
    agentcoreGateway?: never;
    quickAgent: QuickAgentSourceDetails;
    devopsAgentAgentSpace?: never;
    eksDeployment?: never;
    $unknown?: never;
  }

  /**
   * The source details for a registry record that was auto-detected from an Amazon Web Services DevOps Agent agent space. Populated when
   * the source type is `AWS::DevOpsAgent::AgentSpace`.
   *
   * @public
   */
  export interface DevopsAgentAgentSpaceMember {
    agentcoreRuntime?: never;
    agentcoreGateway?: never;
    quickAgent?: never;
    devopsAgentAgentSpace: DevOpsAgentAgentSpaceSourceDetails;
    eksDeployment?: never;
    $unknown?: never;
  }

  /**
   * The source details for a registry record that was auto-detected from an Amazon Elastic Kubernetes Service (Amazon EKS) Deployment.
   * Populated when the source type is `AWS::EKS::Deployment`.
   *
   * @public
   */
  export interface EksDeploymentMember {
    agentcoreRuntime?: never;
    agentcoreGateway?: never;
    quickAgent?: never;
    devopsAgentAgentSpace?: never;
    eksDeployment: EksDeploymentSourceDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    agentcoreRuntime?: never;
    agentcoreGateway?: never;
    quickAgent?: never;
    devopsAgentAgentSpace?: never;
    eksDeployment?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    agentcoreRuntime: (value: AgentCoreRuntimeSourceDetails) => T;
    agentcoreGateway: (value: AgentCoreGatewaySourceDetails) => T;
    quickAgent: (value: QuickAgentSourceDetails) => T;
    devopsAgentAgentSpace: (value: DevOpsAgentAgentSpaceSourceDetails) => T;
    eksDeployment: (value: EksDeploymentSourceDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A provenance entry that describes the lineage of a registry record. Records that were auto-detected by Amazon Web Services Agent
 * Registry carry a provenance entry that links the record back to its upstream source.
 *
 * @public
 */
export interface Provenance {
  /**
   * The relationship between the registry record and its upstream source. `DETECTED_FROM` indicates that the record was auto-detected from
   * the source resource.
   *
   * @public
   */
  relation: ProvenanceRelation | undefined;

  /**
   * The identifier of the upstream source that the registry record was detected from.
   *
   * @public
   */
  sourceId: string | undefined;

  /**
   * The type of the upstream source that the registry record was detected from.
   *
   * @public
   */
  sourceType?: SourceType | undefined;

  /**
   * Additional details about the upstream source that the registry record was detected from, such as the AgentCore Gateway or Runtime
   * configuration. The populated member corresponds to the source type.
   *
   * @public
   */
  sourceDetails?: SourceDetails | undefined;
}

/**
 * @public
 */
export interface CreateRegistryRecordRequest {
  /**
   * The identifier of the registry in which to create the record (ARN or ID)
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The name of the registry record
   *
   * @public
   */
  name: string | undefined;

  /**
   * The human-readable display name of the registry record
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * The description of the registry record
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The type of the registry record, which determines the descriptor format
   *
   * @public
   */
  recordType: RecordType | undefined;

  /**
   * The typed descriptor content for the registry record
   *
   * @public
   */
  descriptors?: Descriptors | undefined;

  /**
   * The skill package to store with the record, for a record of type `SKILL` with an `agentSkillsDefinition` descriptor. The registry
   * validates the package after the operation returns and sets `skillMd.data` from the package's SKILL.md. A request that uploads a package
   * can't also set a skill source or send new `skillMd.data`.
   *
   * @public
   */
  artifact?: RegistryRecordArtifactUpload | undefined;

  /**
   * The version of the registry record
   *
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. The Amazon Web
   * Services SDKs and the Amazon Web Services CLI generate one for you. If you call the API directly, you must provide one. If you retry a
   * request with the same client token and the same parameters, the service returns the original record instead of creating a new one.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The provenance lineage entries for the registry record. This field is reserved for the Amazon Web Services Agent Registry
   * auto-detection service principal. Requests that include this field from other callers are rejected.
   *
   * @public
   */
  provenance?: Provenance[] | undefined;

  /**
   * The custom metadata for the record. Values are strings or JSON booleans.
   *
   * @public
   */
  customMetadata?: __DocumentType | undefined;

  /**
   * Tags to associate with the registry record
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * An OAuth 2.0 authorization that waits for a user's approval. The user opens `authorizationUrl` and approves access on GitHub. Amazon
 * Bedrock AgentCore Identity then redirects the browser to the source's `returnUrl`. There, your application completes the authorization
 * by calling the AgentCore Identity `CompleteResourceTokenAuth` operation with `userId`. If the source has no `returnUrl`, the user
 * returns to the Amazon Web Services Agent Registry console, which completes the authorization. After the authorization completes, the
 * registry synchronizes the record without another request. If the user doesn't approve access before `expiresAt`, the record moves to
 * `CREATE_FAILED` or `UPDATE_FAILED`. To start again, call `UpdateRegistryRecord` with `triggerSynchronization`.
 *
 * @public
 */
export interface OAuth2AuthorizationData {
  /**
   * The URL that the user opens to approve access. The link is valid for up to 10 minutes. Treat it as sensitive and give it only to the
   * user who approves access.
   *
   * @public
   */
  authorizationUrl: string | undefined;

  /**
   * The AgentCore Identity user ID that the authorization is for. Store it with your signed-in user and pass it as `userIdentifier.userId`
   * when your application calls `CompleteResourceTokenAuth`.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The identifier of this authorization attempt.
   *
   * @public
   */
  authorizationAttemptId?: string | undefined;

  /**
   * The timestamp when the authorization link expires, 10 minutes after the authorization started. A request that joins an authorization in
   * progress gets less time, and the link might stop working shortly before this time.
   *
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * The authorization that a user must complete before a registry record can synchronize from its source. Only `CreateRegistryRecord` and
 * `UpdateRegistryRecord` return it. `GetRegistryRecord` and `ListRegistryRecords` never do.
 *
 * @public
 */
export type AuthorizationData =
  | AuthorizationData.Oauth2Member
  | AuthorizationData.$UnknownMember;

/**
 * @public
 */
export namespace AuthorizationData {
  /**
   * The OAuth 2.0 authorization that a GitHub user must approve.
   *
   * @public
   */
  export interface Oauth2Member {
    oauth2: OAuth2AuthorizationData;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    oauth2?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    oauth2: (value: OAuth2AuthorizationData) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Response structure for creating a registry record
 *
 * @public
 */
export interface CreateRegistryRecordResponse {
  /**
   * The ARN of the created registry record
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The status of the registry record. `CREATING` means that the asynchronous workflow is in progress. `CREATE_PENDING_AUTH` means that the
   * record waits for a GitHub user to authorize access before it synchronizes from its GitHub source. For the authorization link, see
   * `authorizationData`.
   *
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * The authorization that a GitHub user must complete before the record's synchronization starts. Present only in this response, and only
   * while the status is `CREATE_PENDING_AUTH`. If the status is `CREATE_PENDING_AUTH` but this member is absent, call
   * `UpdateRegistryRecord` with `triggerSynchronization` to get a new authorization link.
   *
   * @public
   */
  authorizationData?: AuthorizationData | undefined;
}

/**
 * @public
 */
export interface DeleteRegistryRecordRequest {
  /**
   * The identifier of the registry containing the record (ARN or ID)
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The identifier of the registry record to delete (ARN or ID)
   *
   * @public
   */
  recordId: string | undefined;
}

/**
 * Response structure for deleting a registry record
 *
 * @public
 */
export interface DeleteRegistryRecordResponse {}

/**
 * @public
 */
export interface GetRegistryRecordRequest {
  /**
   * The identifier of the registry containing the record (ARN or ID)
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The identifier of the registry record to retrieve (ARN or ID)
   *
   * @public
   */
  recordId: string | undefined;
}

/**
 * The skill package of a registry record, as a short-lived download URL and the package's SHA-256 checksum. Responses never include the
 * package bytes.
 *
 * @public
 */
export interface RegistryRecordArtifactDownload {
  /**
   * The SHA-256 checksum of the package, as 64 lowercase hexadecimal characters. The download response carries no signature that you can
   * check, so compare the checksum of the file that you download with this value before you use the package.
   *
   * @public
   */
  sha256?: string | undefined;

  /**
   * A presigned Amazon S3 URL that downloads the package. The URL is valid for up to 5 minutes, and the response doesn't include its expiry
   * time. To get a new URL, call the operation again. Anyone who has the URL can download the package until it expires, so don't log,
   * store, or share it.
   *
   * @public
   */
  downloadUrl?: string | undefined;
}

/**
 * The association between a registry record and a publisher.
 *
 * @public
 */
export interface RegistryRecordPublisherAssociation {
  /**
   * The public identifier assigned to the registry record. It has the form `urn:air:authority:[category/...]name[:kind]`:
   *
   * - `authority` - The publisher's domain, prefixed by the subdomain if you specified one, in lowercase.
   * - `category` - The categories that you specified, in order, each followed by `/`. Absent if you specified none.
   * - `name` - The registry record's name.
   * - `kind` - A suffix derived from the record type: `mcp` for `MCP`, `agent` for `AGENT` and `CUSTOM`, `skill` for `SKILL`, and `webbot`
   *   for `WEB_BOT`. Gateway records have no suffix.
   *
   * For example, `urn:air:example.com:finance-agent`, `urn:air:agents.example.com:financial/money/finance-agent`, and
   * `urn:air:example.com:weather:mcp`.
   *
   * @public
   */
  publicIdentifier: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the publisher that the registry record is associated with.
   *
   * @public
   */
  publisherArn: string | undefined;

  /**
   * The status of the association.
   *
   * @public
   */
  status: AssociationStatus | undefined;

  /**
   * The reason for the association's current status, such as why it is suspended. Present only when a reason is available.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * A GitHub source that a skill record's content was synchronized from, and the commit that the registry read.
 *
 * @public
 */
export interface GitHubSynchronizedSource {
  /**
   * The source URL that the registry read.
   *
   * @public
   */
  url: string | undefined;

  /**
   * The timestamp when the registry read the source.
   *
   * @public
   */
  synchronizedAt: Date | undefined;

  /**
   * The commit that the source's branch or tag pointed to when the registry read it.
   *
   * @public
   */
  commitId: string | undefined;
}

/**
 * An Amazon S3 source that a skill record's content was synchronized from, and the object version that the registry read. At most one of
 * `versionId` and `eTag` is set.
 *
 * @public
 */
export interface S3SynchronizedSource {
  /**
   * The source URL that the registry read.
   *
   * @public
   */
  url: string | undefined;

  /**
   * The timestamp when the registry read the source.
   *
   * @public
   */
  synchronizedAt: Date | undefined;

  /**
   * The version ID of the object that the registry read. Absent when the bucket isn't versioned.
   *
   * @public
   */
  versionId?: string | undefined;

  /**
   * The entity tag (ETag) of the object that the registry read, without quotes, when the object has no version ID. Not recorded for a
   * SKILL.md source on a registry that is encrypted with a customer managed key.
   *
   * @public
   */
  eTag?: string | undefined;
}

/**
 * The source that a skill record's content was last synchronized from. Exactly one member is set, for the source's provider.
 *
 * @public
 */
export type RegistryRecordSynchronizedSource =
  | RegistryRecordSynchronizedSource.GitHubMember
  | RegistryRecordSynchronizedSource.S3Member
  | RegistryRecordSynchronizedSource.$UnknownMember;

/**
 * @public
 */
export namespace RegistryRecordSynchronizedSource {
  /**
   * The Amazon S3 source that the registry read.
   *
   * @public
   */
  export interface S3Member {
    s3: S3SynchronizedSource;
    gitHub?: never;
    $unknown?: never;
  }

  /**
   * The GitHub source that the registry read.
   *
   * @public
   */
  export interface GitHubMember {
    s3?: never;
    gitHub: GitHubSynchronizedSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3?: never;
    gitHub?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3: (value: S3SynchronizedSource) => T;
    gitHub: (value: GitHubSynchronizedSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Response structure for retrieving a registry record
 *
 * @public
 */
export interface GetRegistryRecordResponse {
  /**
   * The Amazon Resource Name (ARN) of the parent registry that owns the record.
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the registry record.
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The unique identifier of the registry record.
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The name of the registry record. Names are unique within a registry.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The human-readable display name of the registry record.
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * A description of the registry record.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The type of the registry record, such as MCP, AGENT, SKILL, or CUSTOM.
   *
   * @public
   */
  recordType: RecordType | undefined;

  /**
   * The typed descriptors that define the content of the registry record. For a skill record with a skill package or a synchronized source,
   * `skillMd.data` contains the SKILL.md that the registry took from the package or the source.
   *
   * @public
   */
  descriptors?: Descriptors | undefined;

  /**
   * The version identifier of the registry record.
   *
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * The lifecycle status of the registry record.
   *
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * The timestamp when the registry record was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the registry record was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The reason for the current status. Typically populated when the status indicates a failure state.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The provenance lineage entries for the registry record. Populated for records created by auto-detection; each entry identifies the
   * upstream source that the record was detected from.
   *
   * @public
   */
  provenance?: Provenance[] | undefined;

  /**
   * Specifies whether the registry record was created by auto-detection. `true` indicates the record was automatically created by the
   * service based on the registry's auto-detection configuration; `false` indicates the record was created through a control-plane API
   * call.
   *
   * @public
   */
  createdByAutoDetection?: boolean | undefined;

  /**
   * The ID of the Amazon Web Services account that created the registry record.
   *
   * @public
   */
  createdBy?: string | undefined;

  /**
   * The custom metadata attached to this registry record. Values are strings (maximum 128 characters) or booleans.
   *
   * @public
   */
  customMetadata?: __DocumentType | undefined;

  /**
   * Indicates whether this record's custom metadata conforms to the registry's current schema. This status is computed at read time against
   * the latest schema.
   *
   * @public
   */
  customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus | undefined;

  /**
   * The quarantine status of the workload that the record describes. Absent when the workload is not quarantined.
   *
   * @public
   */
  quarantineStatus?: QuarantineStatus | undefined;

  /**
   * The Amazon Web Services account ID that quarantined the workload.
   *
   * @public
   */
  quarantinedBy?: string | undefined;

  /**
   * The timestamp when the workload was quarantined.
   *
   * @public
   */
  quarantinedAt?: Date | undefined;

  /**
   * The reason that the account in `quarantinedBy` gave for the quarantine.
   *
   * @public
   */
  quarantineReason?: string | undefined;

  /**
   * The association between the registry record and a publisher. Present only when the registry record is associated with a publisher.
   *
   * @public
   */
  publisherAssociation?: RegistryRecordPublisherAssociation | undefined;

  /**
   * The skill package of the record's latest revision, including a revision in `DRAFT` or `PENDING_APPROVAL` status, as a download URL and
   * a SHA-256 checksum. While an update of the record is in progress or after it fails, this is the last package that passed validation,
   * unless the update switches between an uploaded package and a synchronized one: then it is absent until the update succeeds. Absent
   * while the record is being created or after its creation fails, and when the record has no package, for example when its content is
   * inline or it synchronizes only SKILL.md.
   *
   * @public
   */
  artifact?: RegistryRecordArtifactDownload | undefined;

  /**
   * The source that the registry last synchronized the record's skill content from, including when the registry read the source and which
   * version it read. Absent until the first successful synchronization, and after an update replaces the synchronized content, for example
   * with an uploaded package. A failed synchronization leaves this member unchanged. After you change the source, this member shows the
   * previous source until the registry successfully synchronizes from the new source.
   *
   * @public
   */
  synchronizedSource?: RegistryRecordSynchronizedSource | undefined;
}

/**
 * A single filter applied to a ListRegistryRecords request.
 *
 * @public
 */
export interface RegistryRecordFilter {
  /**
   * The attribute to filter on
   *
   * @public
   */
  name: RegistryRecordFilterName | undefined;

  /**
   * The values to match for the attribute
   *
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListRegistryRecordsRequest {
  /**
   * The identifier of the registry to list records from (ARN or ID)
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * Maximum number of records to return
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Token for pagination
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Filters to apply to the registry record list
   *
   * @public
   */
  filters?: RegistryRecordFilter[] | undefined;
}

/**
 * A condensed provenance entry surfaced in list results. Contains the source identity of a lineage entry without the source details
 * returned by `GetRegistryRecord`.
 *
 * @public
 */
export interface ProvenanceSummary {
  /**
   * The relationship between the registry record and its upstream source. `DETECTED_FROM` indicates that the record was auto-detected from
   * the source resource.
   *
   * @public
   */
  relation: ProvenanceRelation | undefined;

  /**
   * The identifier of the upstream source that the registry record was detected from.
   *
   * @public
   */
  sourceId: string | undefined;

  /**
   * The type of the upstream source that the registry record was detected from.
   *
   * @public
   */
  sourceType?: SourceType | undefined;
}

/**
 * A summary of a registry record returned by list operations. Contains identifying and lifecycle fields but omits descriptor content.
 *
 * @public
 */
export interface RegistryRecordSummary {
  /**
   * The Amazon Resource Name (ARN) of the parent registry that owns the record.
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the registry record.
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The unique identifier of the registry record.
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The name of the registry record. Names are unique within a registry.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The human-readable display name of the registry record.
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * A description of the registry record.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The type of the registry record, such as MCP, AGENT, SKILL, or CUSTOM.
   *
   * @public
   */
  recordType: RecordType | undefined;

  /**
   * The version identifier of the registry record.
   *
   * @public
   */
  recordVersion: string | undefined;

  /**
   * The lifecycle status of the registry record.
   *
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * The timestamp when the registry record was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the registry record was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * Specifies whether the registry record was created by auto-detection. `true` indicates the record was automatically created by the
   * service based on the registry's auto-detection configuration; `false` indicates the record was created through a control-plane API
   * call.
   *
   * @public
   */
  createdByAutoDetection?: boolean | undefined;

  /**
   * The ID of the Amazon Web Services account that created the registry record.
   *
   * @public
   */
  createdBy?: string | undefined;

  /**
   * The condensed provenance lineage for the registry record. Each entry contains the source relation, source identifier, and source type
   * of an auto-detection lineage entry. Populated for records created by auto-detection.
   *
   * @public
   */
  provenanceSummaryList?: ProvenanceSummary[] | undefined;

  /**
   * The association between the registry record and a publisher. Present only when the registry record is associated with a publisher.
   *
   * @public
   */
  publisherAssociation?: RegistryRecordPublisherAssociation | undefined;

  /**
   * Indicates whether this record's custom metadata conforms to the registry's current schema.
   *
   * @public
   */
  customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus | undefined;

  /**
   * The quarantine status of the workload that the record describes. Absent when the workload is not quarantined.
   *
   * @public
   */
  quarantineStatus?: QuarantineStatus | undefined;
}

/**
 * Response structure for listing registry records
 *
 * @public
 */
export interface ListRegistryRecordsResponse {
  /**
   * List of registry record summaries
   *
   * @public
   */
  registryRecords: RegistryRecordSummary[] | undefined;

  /**
   * Token for next page of results
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface QuarantineRegisteredWorkloadRequest {
  /**
   * The identifier of the registry. You can specify:
   *
   * - The registry ARN.
   * - The registry ID.
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The identifier of the registry record. You can specify:
   *
   * - The registry record ARN.
   * - The registry record ID.
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The reason for quarantining the workload.
   *
   * @public
   */
  reason: string | undefined;
}

/**
 * @public
 */
export interface QuarantineRegisteredWorkloadResponse {
  /**
   * The ARN of the registry.
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * The ARN of the registry record.
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The ID of the registry record.
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The quarantine status of the record. Because the operation is asynchronous, this is `QUARANTINING`.
   *
   * @public
   */
  quarantineStatus: QuarantineStatus | undefined;

  /**
   * The reason you provided for the quarantine.
   *
   * @public
   */
  reason: string | undefined;

  /**
   * The timestamp when you requested the quarantine.
   *
   * @public
   */
  quarantineRequestedAt: Date | undefined;
}

/**
 * @public
 */
export interface SubmitRegistryRecordForApprovalRequest {
  /**
   * The identifier of the registry containing the record (ARN or ID)
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The identifier of the registry record to submit for approval (ARN or ID)
   *
   * @public
   */
  recordId: string | undefined;
}

/**
 * Response structure for submitting a registry record for approval
 *
 * @public
 */
export interface SubmitRegistryRecordForApprovalResponse {
  /**
   * The ARN of the registry
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * The ARN of the registry record
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The ID of the registry record
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The resulting status of the registry record
   *
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * The timestamp when the record was last updated
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface UnquarantineRegisteredWorkloadRequest {
  /**
   * The identifier of the registry. You can specify:
   *
   * - The registry ARN.
   * - The registry ID.
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The identifier of the registry record. You can specify:
   *
   * - The registry record ARN.
   * - The registry record ID.
   *
   * @public
   */
  recordId: string | undefined;
}

/**
 * @public
 */
export interface UnquarantineRegisteredWorkloadResponse {
  /**
   * The ARN of the registry.
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * The ARN of the registry record.
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The ID of the registry record.
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The quarantine status of the record. Because the operation is asynchronous, this is `UNQUARANTINING`.
   *
   * @public
   */
  quarantineStatus: QuarantineStatus | undefined;
}

/**
 * The skill package patch wrapper. Omit to leave the package unchanged; supply an empty object to remove an uploaded package; supply
 * optionalValue to upload a new package.
 *
 * @public
 */
export interface UpdatedRegistryRecordArtifact {
  /**
   * The skill package to upload. It replaces the record's current package or its synchronized content.
   *
   * @public
   */
  optionalValue?: RegistryRecordArtifactUpload | undefined;
}

/**
 * The custom metadata patch wrapper. Omit to leave the existing metadata unchanged; supply with a null value to clear all metadata;
 * supply with key-value pairs to replace the existing metadata.
 *
 * @public
 */
export interface UpdatedCustomMetadataMap {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: __DocumentType | undefined;
}

/**
 * Wrapper for updating an optional Description field with PATCH semantics
 *
 * @public
 */
export interface UpdatedDescription {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: string | undefined;
}

/**
 * Leaf patch wrapper for descriptor data. Omit to leave unchanged; supply an empty object to unset; supply optionalValue to set.
 *
 * @public
 */
export interface UpdatedDescriptorData {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: string | undefined;
}

/**
 * Leaf patch wrapper for a descriptor's data schema version. Omit to leave unchanged; supply an empty object to unset; supply
 * optionalValue to set.
 *
 * @public
 */
export interface UpdatedDataSchemaVersion {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: string | undefined;
}

/**
 * Leaf patch wrapper for a descriptor's source configuration. Omit to leave unchanged; supply an empty object to unset; supply
 * optionalValue to set.
 *
 * @public
 */
export interface UpdatedDescriptorSource {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: DescriptorSource | undefined;
}

/**
 * The set of A2A agent card descriptor fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedA2aAgentCardDescriptorFields {
  /**
   * The patch for the descriptor's data field.
   *
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * The patch for the descriptor's data schema version field.
   *
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;

  /**
   * The patch for the descriptor's source field.
   *
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;
}

/**
 * The A2A agent card descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply
 * optionalValue to patch its fields.
 *
 * @public
 */
export interface UpdatedA2aAgentCardDescriptor {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedA2aAgentCardDescriptorFields | undefined;
}

/**
 * The repository provider patch wrapper. Omit to leave the repository provider unchanged; supply an empty object to remove it; supply
 * optionalValue to set it. When you remove it, also remove or replace the GitHub source in the same request.
 *
 * @public
 */
export interface UpdatedAgentSkillsRepositoryProvider {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: AgentSkillsRepositoryProvider | undefined;
}

/**
 * The set of agent skills markdown descriptor fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedAgentSkillsMdDescriptorFields {
  /**
   * The patch for the descriptor's data field.
   *
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * The patch for the descriptor's data schema version field.
   *
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;

  /**
   * The patch for the descriptor's source field.
   *
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;
}

/**
 * The agent skills markdown descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply
 * optionalValue to patch its fields.
 *
 * @public
 */
export interface UpdatedAgentSkillsMdDescriptor {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedAgentSkillsMdDescriptorFields | undefined;
}

/**
 * The skill package source patch wrapper. Omit to leave the source unchanged; supply an empty object to remove it and stop synchronizing
 * the package; supply optionalValue to replace it.
 *
 * @public
 */
export interface UpdatedAgentSkillsPackageDescriptor {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: AgentSkillsPackageDescriptor | undefined;
}

/**
 * The source configuration patch wrapper. Omit to leave the configuration unchanged; supply an empty object to remove it; supply
 * optionalValue to replace it. When you move an Amazon S3 source to another bucket, the record keeps its configuration. In the same
 * request, specify the new bucket's owner, or specify an empty object so that the registry expects the bucket in the role's account.
 *
 * @public
 */
export interface UpdatedAgentSkillsSourceConfiguration {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: AgentSkillsSourceConfiguration | undefined;
}

/**
 * The set of agent skills additional-data fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedAgentSkillsAdditionalDataFields {
  /**
   * The patch for the agent skills markdown descriptor field.
   *
   * @public
   */
  skillMd?: UpdatedAgentSkillsMdDescriptor | undefined;

  /**
   * The patch for the skill package source field.
   *
   * @public
   */
  skillPackage?: UpdatedAgentSkillsPackageDescriptor | undefined;

  /**
   * The patch for the repository provider field.
   *
   * @public
   */
  repositoryProvider?: UpdatedAgentSkillsRepositoryProvider | undefined;

  /**
   * The patch for the source configuration field.
   *
   * @public
   */
  sourceConfiguration?: UpdatedAgentSkillsSourceConfiguration | undefined;
}

/**
 * The agent skills additional-data patch wrapper. Omit to leave the additional data unchanged; supply an empty object to remove it;
 * supply optionalValue to patch its fields.
 *
 * @public
 */
export interface UpdatedAgentSkillsAdditionalData {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedAgentSkillsAdditionalDataFields | undefined;
}

/**
 * The set of agent skills definition descriptor fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedAgentSkillsDefinitionDescriptorFields {
  /**
   * The patch for the descriptor's data field.
   *
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * The patch for the descriptor's data schema version field.
   *
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;

  /**
   * The patch for the descriptor's additional data field.
   *
   * @public
   */
  additionalData?: UpdatedAgentSkillsAdditionalData | undefined;
}

/**
 * The agent skills definition descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it;
 * supply optionalValue to patch its fields.
 *
 * @public
 */
export interface UpdatedAgentSkillsDefinitionDescriptor {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedAgentSkillsDefinitionDescriptorFields | undefined;
}

/**
 * The set of AG-UI descriptor fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedAgUiDescriptorFields {
  /**
   * The patch for the descriptor's source field.
   *
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;
}

/**
 * The AG-UI descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue
 * to patch its fields.
 *
 * @public
 */
export interface UpdatedAgUiDescriptor {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedAgUiDescriptorFields | undefined;
}

/**
 * The set of custom descriptor fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedCustomDescriptorFields {
  /**
   * The patch for the descriptor's data field.
   *
   * @public
   */
  data?: UpdatedDescriptorData | undefined;
}

/**
 * The custom descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue
 * to patch its fields.
 *
 * @public
 */
export interface UpdatedCustomDescriptor {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedCustomDescriptorFields | undefined;
}

/**
 * The set of HTTP descriptor fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedHttpDescriptorFields {
  /**
   * The patch for the descriptor's source field.
   *
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;
}

/**
 * The HTTP descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue to
 * patch its fields.
 *
 * @public
 */
export interface UpdatedHttpDescriptor {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedHttpDescriptorFields | undefined;
}

/**
 * The set of MCP tools descriptor fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedMcpToolsDescriptorFields {
  /**
   * The patch for the descriptor's data field.
   *
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * The patch for the descriptor's data schema version field.
   *
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;
}

/**
 * The MCP tools descriptor patch wrapper. Omit to leave the tools descriptor unchanged; supply an empty object to remove it; supply
 * optionalValue to patch its fields.
 *
 * @public
 */
export interface UpdatedMcpToolsDescriptor {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedMcpToolsDescriptorFields | undefined;
}

/**
 * The set of MCP server additional-data fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedMcpServerAdditionalDataFields {
  /**
   * The patch for the MCP tools descriptor field.
   *
   * @public
   */
  tools?: UpdatedMcpToolsDescriptor | undefined;
}

/**
 * The MCP server additional-data patch wrapper. Omit to leave the additional data unchanged; supply an empty object to remove it; supply
 * optionalValue to patch its fields.
 *
 * @public
 */
export interface UpdatedMcpServerAdditionalData {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedMcpServerAdditionalDataFields | undefined;
}

/**
 * The set of MCP server descriptor fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedMcpServerDescriptorFields {
  /**
   * The patch for the descriptor's data field.
   *
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * The patch for the descriptor's data schema version field.
   *
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;

  /**
   * The patch for the descriptor's source field.
   *
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;

  /**
   * The patch for the descriptor's additional data field.
   *
   * @public
   */
  additionalData?: UpdatedMcpServerAdditionalData | undefined;
}

/**
 * The MCP server descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply
 * optionalValue to patch its fields.
 *
 * @public
 */
export interface UpdatedMcpServerDescriptor {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedMcpServerDescriptorFields | undefined;
}

/**
 * Leaf patch wrapper for a bot category. Omit to leave unchanged; supply an empty object to unset; supply optionalValue to set.
 *
 * @public
 */
export interface UpdatedBotCategory {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: BotCategory | undefined;
}

/**
 * The set of signature agent card additional-data fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedSignatureAgentCardAdditionalDataFields {
  /**
   * The patch for the bot category field.
   *
   * @public
   */
  category?: UpdatedBotCategory | undefined;
}

/**
 * The signature agent card additional-data patch wrapper. Omit to leave the additional data unchanged; supply an empty object to remove
 * it; supply optionalValue to patch its fields.
 *
 * @public
 */
export interface UpdatedSignatureAgentCardAdditionalData {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedSignatureAgentCardAdditionalDataFields | undefined;
}

/**
 * The set of signature agent card descriptor fields that can be individually updated.
 *
 * @public
 */
export interface UpdatedSignatureAgentCardDescriptorFields {
  /**
   * The patch for the descriptor's data field.
   *
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * The patch for the descriptor's data schema version field.
   *
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;

  /**
   * The patch for the descriptor's source field.
   *
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;

  /**
   * The patch for the descriptor's additional data field.
   *
   * @public
   */
  additionalData?: UpdatedSignatureAgentCardAdditionalData | undefined;
}

/**
 * The signature agent card descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply
 * optionalValue to patch its fields.
 *
 * @public
 */
export interface UpdatedSignatureAgentCardDescriptor {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedSignatureAgentCardDescriptorFields | undefined;
}

/**
 * The patchable descriptor fields applied during an UpdateRegistryRecord call. Each field is independently patchable.
 *
 * @public
 */
export interface UpdatedDescriptorsFields {
  /**
   * The patch for the MCP server descriptor.
   *
   * @public
   */
  mcpServer?: UpdatedMcpServerDescriptor | undefined;

  /**
   * The patch for the A2A agent card descriptor.
   *
   * @public
   */
  a2aAgentCard?: UpdatedA2aAgentCardDescriptor | undefined;

  /**
   * The patch for the agent skills definition descriptor.
   *
   * @public
   */
  agentSkillsDefinition?: UpdatedAgentSkillsDefinitionDescriptor | undefined;

  /**
   * The patch for the custom descriptor.
   *
   * @public
   */
  custom?: UpdatedCustomDescriptor | undefined;

  /**
   * The patch for the HTTP descriptor.
   *
   * @public
   */
  http?: UpdatedHttpDescriptor | undefined;

  /**
   * The patch for the AG-UI descriptor.
   *
   * @public
   */
  agui?: UpdatedAgUiDescriptor | undefined;

  /**
   * The patch for the signature agent card descriptor.
   *
   * @public
   */
  signatureAgentCard?: UpdatedSignatureAgentCardDescriptor | undefined;
}

/**
 * The top-level descriptors patch wrapper used in UpdateRegistryRecord. Omit to leave the current descriptors unchanged; supply an empty
 * object to clear them; supply optionalValue to apply a per-field patch.
 *
 * @public
 */
export interface UpdatedDescriptors {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: UpdatedDescriptorsFields | undefined;
}

/**
 * Leaf patch wrapper for a registry record's display name. Omit to leave unchanged; supply an empty object to unset; supply optionalValue
 * to set.
 *
 * @public
 */
export interface UpdatedDisplayName {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: string | undefined;
}

/**
 * @public
 */
export interface UpdateRegistryRecordRequest {
  /**
   * The identifier of the registry containing the record (ARN or ID)
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The identifier of the registry record to update (ARN or ID)
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The updated name of the registry record. Omit to leave the name unchanged.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The updated display name of the registry record. Omit to leave the display name unchanged; provide an empty wrapper to unset it.
   *
   * @public
   */
  displayName?: UpdatedDisplayName | undefined;

  /**
   * The updated description of the registry record. Omit to leave the description unchanged; provide an empty wrapper to unset it.
   *
   * @public
   */
  description?: UpdatedDescription | undefined;

  /**
   * The updated type of the registry record. Omit to leave the record type unchanged.
   *
   * @public
   */
  recordType?: RecordType | undefined;

  /**
   * The updated typed descriptor content for the registry record. Omit to leave the descriptors unchanged.
   *
   * @public
   */
  descriptors?: UpdatedDescriptors | undefined;

  /**
   * The change to the record's uploaded skill package. Omit it to keep the current package, specify an empty object to remove an uploaded
   * package, or specify `optionalValue` to upload a new package. An empty object doesn't remove a package that the record synchronizes from
   * a source. To stop that synchronization, remove `skillPackage`. A request that changes `skillMd.data` replaces the record's package with
   * that text, even if you omit this member.
   *
   * @public
   */
  artifact?: UpdatedRegistryRecordArtifact | undefined;

  /**
   * The updated version of the registry record. Omit to leave the version unchanged.
   *
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * The updated custom metadata for the registry record. Values can be strings (maximum 128 characters) or native JSON booleans (`true` or
   * `false`). Omit to leave the existing metadata unchanged. Supply the wrapper with a full replacement set to update, or with a null value
   * to clear all metadata.
   *
   * @public
   */
  customMetadata?: UpdatedCustomMetadataMap | undefined;

  /**
   * Specifies whether to synchronize the record's descriptor content from its source. For a skill record, the registry reads the stored
   * `skillMd.source` or `skillPackage.source` again, because it doesn't watch the source for changes. For a GitHub source, the operation
   * also returns a new authorization link when one is needed. An update that sets a different skill source starts a synchronization even if
   * you omit this member.
   *
   * @public
   */
  triggerSynchronization?: boolean | undefined;

  /**
   * Specifies whether to ask a GitHub user to authorize access again, even when the current authorization still works, for example to use a
   * different GitHub account. You can use it only together with `triggerSynchronization`, for a GitHub source whose credential provider
   * uses the `AUTHORIZATION_CODE` grant. The new authorization also replaces the one that the same IAM principal's other records in the
   * registry use for the same host, credential provider, scopes, and custom parameters.
   *
   * @public
   */
  forceAuthentication?: boolean | undefined;

  /**
   * The provenance lineage re-assertion for the registry record. This field is reserved for the Amazon Web Services Agent Registry
   * auto-detection service principal. Requests that include this field from other callers are rejected. The source identity of an existing
   * lineage is immutable; a re-assertion may only refresh the source details.
   *
   * @public
   */
  provenance?: Provenance[] | undefined;
}

/**
 * Response structure for updating a registry record
 *
 * @public
 */
export interface UpdateRegistryRecordResponse {
  /**
   * The Amazon Resource Name (ARN) of the parent registry that owns the record.
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the registry record.
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The unique identifier of the registry record.
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The name of the registry record. Names are unique within a registry.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The human-readable display name of the registry record.
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * A description of the registry record.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The type of the registry record, such as MCP, AGENT, SKILL, or CUSTOM.
   *
   * @public
   */
  recordType: RecordType | undefined;

  /**
   * The typed descriptors that define the content of the registry record.
   *
   * @public
   */
  descriptors?: Descriptors | undefined;

  /**
   * The version identifier of the registry record.
   *
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * The lifecycle status of the registry record. `UPDATE_PENDING_AUTH` means that the update waits for a GitHub user to authorize access
   * before the record synchronizes from its GitHub source. For the authorization link, see `authorizationData`.
   *
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * The timestamp when the registry record was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the registry record was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The reason for the current status. Typically populated when the status indicates a failure state.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The provenance lineage entries for the registry record. Populated for records created by auto-detection; each entry identifies the
   * upstream source that the record was detected from.
   *
   * @public
   */
  provenance?: Provenance[] | undefined;

  /**
   * Specifies whether the registry record was created by auto-detection. `true` indicates the record was automatically created by the
   * service based on the registry's auto-detection configuration; `false` indicates the record was created through a control-plane API
   * call.
   *
   * @public
   */
  createdByAutoDetection?: boolean | undefined;

  /**
   * The ID of the Amazon Web Services account that created the registry record.
   *
   * @public
   */
  createdBy?: string | undefined;

  /**
   * The custom metadata attached to this registry record. Values are strings (maximum 128 characters) or booleans.
   *
   * @public
   */
  customMetadata?: __DocumentType | undefined;

  /**
   * Indicates whether this record's custom metadata conforms to the registry's current schema. This status is computed at read time against
   * the latest schema.
   *
   * @public
   */
  customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus | undefined;

  /**
   * The quarantine status of the workload that the record describes. Absent when the workload is not quarantined.
   *
   * @public
   */
  quarantineStatus?: QuarantineStatus | undefined;

  /**
   * The Amazon Web Services account ID that quarantined the workload.
   *
   * @public
   */
  quarantinedBy?: string | undefined;

  /**
   * The timestamp when the workload was quarantined.
   *
   * @public
   */
  quarantinedAt?: Date | undefined;

  /**
   * The reason that the account in `quarantinedBy` gave for the quarantine.
   *
   * @public
   */
  quarantineReason?: string | undefined;

  /**
   * The authorization that a GitHub user must complete before the record's synchronization starts. Present only in this response, and only
   * while the status is `UPDATE_PENDING_AUTH`. If the status is `UPDATE_PENDING_AUTH` but this member is absent, call
   * `UpdateRegistryRecord` again with `triggerSynchronization` to get a new authorization link.
   *
   * @public
   */
  authorizationData?: AuthorizationData | undefined;
}

/**
 * @public
 */
export interface UpdateRegistryRecordStatusRequest {
  /**
   * The identifier of the registry containing the record (ARN or ID)
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The identifier of the registry record to update the status of (ARN or ID)
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The target status for the registry record
   *
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * The reason for the status change, for example why the record was approved, rejected, or deprecated
   *
   * @public
   */
  statusReason: string | undefined;
}

/**
 * Response structure for updating a registry record status
 *
 * @public
 */
export interface UpdateRegistryRecordStatusResponse {
  /**
   * The ARN of the registry
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * The ARN of the registry record
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The ID of the registry record
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The resulting status of the registry record
   *
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * The reason for the status change
   *
   * @public
   */
  statusReason: string | undefined;

  /**
   * The timestamp when the record was last updated
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Configuration for the registry's record approval workflow. Controls whether records submitted for approval require manual review before
 * they become approved and discoverable, or are auto-approved. When no auto-approval rules are configured, submitted records require
 * manual review.
 *
 * @public
 */
export interface ApprovalConfiguration {
  /**
   * The rules that determine which registry records are automatically approved on submission. When omitted or empty, submitted records
   * require manual review.
   *
   * @public
   */
  autoApprovalRules?: AutoApprovalRule[] | undefined;
}

/**
 * The customer-defined auto-detection settings for a registry.
 *
 * @public
 */
export interface AutoDetectionConfiguration {
  /**
   * The registry detects resources from this source. Valid values are:
   *
   * - `ORGANIZATION` – Sources resources from the management account and all member accounts of an Amazon Web Services organization.
   * - `ACCOUNT` – Sources resources from only the Amazon Web Services account that owns the registry, and doesn't require an organization.
   *
   * @public
   */
  scope: AutoDetectionScope | undefined;

  /**
   * Specifies whether auto-detection is requested for the registry. Setting this to `true` is necessary but not sufficient for
   * auto-detection to become active; the preconditions of the configured scope must also be met.
   *
   * @public
   */
  enabled: boolean | undefined;
}

/**
 * The custom metadata fields for one record type, in addition to the common attributes defined in `defaultSchema`.
 *
 * @public
 */
export interface RecordTypeSchemaOverride {
  /**
   * The record type these fields apply to.
   *
   * @public
   */
  recordType: RecordType | undefined;

  /**
   * A JSON Schema with the fields for this record type.
   *
   * @public
   */
  schema: string | undefined;
}

/**
 * The custom metadata fields that records in the registry can carry. `defaultSchema` defines the common attributes for every record type,
 * and `recordTypeSchemaOverrides` adds fields for individual record types.
 *
 * @public
 */
export interface CustomMetadataSchemaConfiguration {
  /**
   * A JSON Schema with the common attributes: fields that records of every record type can carry.
   *
   * @public
   */
  defaultSchema?: string | undefined;

  /**
   * The fields for individual record types. Records of a record type can carry the common attributes defined in `defaultSchema` plus that
   * record type's fields.
   *
   * @public
   */
  recordTypeSchemaOverrides?: RecordTypeSchemaOverride[] | undefined;
}

/**
 * Discovery configuration for the registry. Controls how consumers are authorized to search the registry and invoke its MCP endpoint.
 *
 * @public
 */
export interface DiscoveryConfiguration {
  /**
   * The authorizer configuration for the registry. Required when authorizerType is CUSTOM_JWT.
   *
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * The type of authorizer that controls how consumers access the registry's search and MCP invoke operations.
   *
   * @public
   */
  authorizerType?: RegistryAuthorizerType | undefined;
}

/**
 * The server-side encryption configuration for a registry. Specifies a customer-managed Amazon Web Services KMS key used to encrypt the
 * registry's content.
 *
 * @public
 */
export interface EncryptionConfiguration {
  /**
   * The Amazon Resource Name (ARN) of the customer-managed Amazon Web Services KMS key used to encrypt the registry's content. The key must
   * be a symmetric encryption key in the same Amazon Web Services account and Region as the registry.
   *
   * @public
   */
  kmsKeyArn: string | undefined;
}

/**
 * Request structure for creating a registry
 *
 * @public
 */
export interface CreateRegistryRequest {
  /**
   * The name of the registry
   *
   * @public
   */
  name: string | undefined;

  /**
   * The description of the registry
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The optional server-side encryption configuration for the registry. When you provide this field, the specified customer-managed Amazon
   * Web Services KMS key encrypts the registry's content. Omit this field to use an Amazon Web Services-owned encryption key. You cannot
   * change the encryption configuration after registry creation.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Discovery configuration for the registry
   *
   * @public
   */
  discoveryConfiguration?: DiscoveryConfiguration | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. The Amazon Web
   * Services SDKs and the Amazon Web Services CLI generate one for you. If you call the API directly, you must provide one. If you retry a
   * request with the same client token and the same parameters, the service returns the original registry instead of creating a new one.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Tags to associate with the registry
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Approval configuration for registry records
   *
   * @public
   */
  approvalConfiguration?: ApprovalConfiguration | undefined;

  /**
   * The optional custom metadata schema configuration for the registry. When provided, registry records can carry structured metadata
   * validated against this schema.
   *
   * @public
   */
  customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration | undefined;

  /**
   * The optional auto-detection configuration for the registry. When provided, the registry is automatically populated with resources
   * discovered according to the configuration. Omit this field for registries whose records are managed exclusively through the Agent
   * Registry Control API.
   *
   * @public
   */
  autoDetectionConfiguration?: AutoDetectionConfiguration | undefined;

  /**
   * The registry's record visibility configuration, as a stringified JSON object. It controls which records each caller can discover. To
   * use this field, you must also have the `agent-registry:PutRecordVisibilityConfiguration` permission on `registry/*`.
   *
   * @public
   */
  recordVisibilityConfiguration?: string | undefined;
}

/**
 * Response structure for creating a registry
 *
 * @public
 */
export interface CreateRegistryResponse {
  /**
   * The ARN of the created registry
   *
   * @public
   */
  registryArn: string | undefined;
}

/**
 * Request structure for deleting a registry
 *
 * @public
 */
export interface DeleteRegistryRequest {
  /**
   * The identifier of the registry to delete (ARN or ID)
   *
   * @public
   */
  registryId: string | undefined;
}

/**
 * Response structure for deleting a registry
 *
 * @public
 */
export interface DeleteRegistryResponse {
  /**
   * Current status of the registry, set to DELETING when deletion is initiated
   *
   * @public
   */
  status: RegistryStatus | undefined;
}

/**
 * Request structure for getting a registry
 *
 * @public
 */
export interface GetRegistryRequest {
  /**
   * The identifier of the registry to retrieve (ARN or ID)
   *
   * @public
   */
  registryId: string | undefined;
}

/**
 * The auto-detection properties for a registry, including the requested configuration and the current detection status. When
 * auto-detection is enabled and the scope preconditions are met, the registry is automatically populated with discovered resources.
 *
 * @public
 */
export interface AutoDetection {
  /**
   * The auto-detection settings that control how resources are discovered for the registry.
   *
   * @public
   */
  configuration: AutoDetectionConfiguration | undefined;

  /**
   * The current auto-detection status. `ACTIVE` indicates that the registry is actively being populated with detected resources. `INACTIVE`
   * indicates that the preconditions required at the configured scope are not currently met.
   *
   * @public
   */
  status: AutoDetectionStatus | undefined;

  /**
   * A human-readable explanation of the current auto-detection status. Typically populated when the status requires additional context.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * The record visibility configuration in force for a registry.
 *
 * @public
 */
export interface CurrentRecordVisibilityConfiguration {
  /**
   * The configuration document, as a stringified JSON object.
   *
   * @public
   */
  document: string | undefined;

  /**
   * The revision of the configuration. Pass it as `revision` in a `put` or `delete` to apply the change only if the configuration hasn't
   * changed since you read it.
   *
   * @public
   */
  revision: string | undefined;
}

/**
 * A record visibility configuration change that hasn't taken effect yet.
 *
 * @public
 */
export interface PendingRecordVisibilityConfiguration {
  /**
   * The type of change.
   *
   * @public
   */
  change: RecordVisibilityConfigurationChange | undefined;

  /**
   * The configuration document to apply, as a stringified JSON object. Present only for a `PUT` change.
   *
   * @public
   */
  document?: string | undefined;
}

/**
 * A registry's record visibility configuration: the configuration in force and any change that hasn't taken effect yet.
 *
 * @public
 */
export interface RecordVisibilityConfigurationState {
  /**
   * The configuration in force. Absent when the registry has no configuration.
   *
   * @public
   */
  current?: CurrentRecordVisibilityConfiguration | undefined;

  /**
   * The change that hasn't taken effect yet. While the registry is `UPDATE_FAILED` with this change pending, an `UpdateRegistry` request
   * without `recordVisibilityConfiguration` fails with a `ConflictException`.
   *
   * @public
   */
  pending?: PendingRecordVisibilityConfiguration | undefined;
}

/**
 * Response structure for getting a registry
 *
 * @public
 */
export interface GetRegistryResponse {
  /**
   * The name of the registry
   *
   * @public
   */
  name: string | undefined;

  /**
   * The description of the registry
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The unique identifier of the registry
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The ARN of the registry
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * Discovery configuration for the registry
   *
   * @public
   */
  discoveryConfiguration?: DiscoveryConfiguration | undefined;

  /**
   * The server-side encryption configuration for the registry. Appears only when a customer-managed Amazon Web Services KMS key encrypts
   * the registry.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Approval configuration for registry records
   *
   * @public
   */
  approvalConfiguration?: ApprovalConfiguration | undefined;

  /**
   * The custom metadata schema configuration for this registry, if one has been defined.
   *
   * @public
   */
  customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration | undefined;

  /**
   * Current status of the registry
   *
   * @public
   */
  status: RegistryStatus | undefined;

  /**
   * The reason for the current status. Typically populated when the status indicates a failure state.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The registry's auto-detection properties, including the requested configuration and the current detection status. Present only when
   * auto-detection was configured for the registry.
   *
   * @public
   */
  autoDetection?: AutoDetection | undefined;

  /**
   * The registry's record visibility configuration and any pending change. Only the registry owner's account receives this member. Absent
   * when the registry has no configuration and no pending change.
   *
   * @public
   */
  recordVisibilityConfigurationState?: RecordVisibilityConfigurationState | undefined;

  /**
   * The timestamp when the registry was created
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the registry was last updated
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * A single filter applied to a ListRegistries request.
 *
 * @public
 */
export interface RegistryFilter {
  /**
   * The attribute to filter on
   *
   * @public
   */
  name: RegistryFilterName | undefined;

  /**
   * The values to match for the attribute
   *
   * @public
   */
  values: string[] | undefined;
}

/**
 * Request structure for listing registries
 *
 * @public
 */
export interface ListRegistriesRequest {
  /**
   * Maximum number of results to return
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Token for pagination
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Filters to apply to the registry list
   *
   * @public
   */
  filters?: RegistryFilter[] | undefined;
}

/**
 * Registry summary for list operations
 *
 * @public
 */
export interface RegistrySummary {
  /**
   * Registry name
   *
   * @public
   */
  name: string | undefined;

  /**
   * Registry description
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Unique registry identifier
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * Registry Amazon Resource Name
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * Discovery configuration for the registry
   *
   * @public
   */
  discoveryConfiguration?: DiscoveryConfiguration | undefined;

  /**
   * Current status of the registry
   *
   * @public
   */
  status: RegistryStatus | undefined;

  /**
   * The reason for the current status. Typically populated when the status indicates a failure state.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The registry's auto-detection properties, including the requested configuration and the current detection status. Present only when
   * auto-detection was configured for the registry.
   *
   * @public
   */
  autoDetection?: AutoDetection | undefined;

  /**
   * The timestamp when the registry was created
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the registry was last updated
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Response structure for listing registries
 *
 * @public
 */
export interface ListRegistriesResponse {
  /**
   * List of registry summaries
   *
   * @public
   */
  registries: RegistrySummary[] | undefined;

  /**
   * Token for next page of results
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A wrapper for updating the approval configuration of a registry. Include this wrapper to replace the approval configuration with the
 * specified value; omit it to leave the approval configuration unchanged.
 *
 * @public
 */
export interface UpdatedApprovalConfiguration {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: ApprovalConfiguration | undefined;
}

/**
 * A wrapper for updating the auto-detection configuration of a registry with PATCH semantics. Include this wrapper to replace the
 * auto-detection configuration with the specified value. Omit it to leave the auto-detection configuration unchanged. To clear the
 * configuration, include the wrapper with a null `optionalValue`.
 *
 * @public
 */
export interface UpdatedAutoDetectionConfiguration {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: AutoDetectionConfiguration | undefined;
}

/**
 * The custom metadata schema configuration patch wrapper. Omit to leave the existing schema unchanged.
 *
 * @public
 */
export interface UpdatedCustomMetadataSchemaConfiguration {
  /**
   * The value to set for this field. Omit the wrapper to leave the field unchanged.
   *
   * @public
   */
  optionalValue?: CustomMetadataSchemaConfiguration | undefined;
}

/**
 * Wrapper for updating an optional authorizer configuration with PATCH semantics.
 *
 * @public
 */
export interface UpdatedAuthorizerConfiguration {
  /**
   * The new authorizer configuration to set. Omit to leave the existing configuration unchanged.
   *
   * @public
   */
  optionalValue?: AuthorizerConfiguration | undefined;
}

/**
 * The discovery configuration fields to update on a registry. Omit this structure to leave the discovery configuration unchanged.
 *
 * @public
 */
export interface UpdatedDiscoveryConfiguration {
  /**
   * Authorization configuration for the registry, with PATCH semantics
   *
   * @public
   */
  authorizerConfiguration?: UpdatedAuthorizerConfiguration | undefined;
}

/**
 * Removes a registry's record visibility configuration.
 *
 * @public
 */
export interface RecordVisibilityConfigurationDelete {
  /**
   * The `recordVisibilityConfigurationState.current.revision` value from your last read of the registry. If it doesn't match the
   * configuration in force, the request fails with a `ConflictException`. `NO_CONFIG` on a delete fails with a `ValidationException`. Omit
   * the revision to remove the configuration unconditionally.
   *
   * @public
   */
  revision?: string | undefined;
}

/**
 * Adds a record visibility configuration or replaces the whole existing configuration.
 *
 * @public
 */
export interface RecordVisibilityConfigurationPut {
  /**
   * The configuration document, as a stringified JSON object.
   *
   * @public
   */
  document: string | undefined;

  /**
   * The `recordVisibilityConfigurationState.current.revision` value from your last read of the registry, or `NO_CONFIG` to put the
   * configuration only if the registry has none. If the precondition isn't met, the request fails with a `ConflictException`. Omit the
   * revision to put the configuration unconditionally.
   *
   * @public
   */
  revision?: string | undefined;
}

/**
 * A change to a registry's record visibility configuration. Specify exactly one of the following members:
 *
 * - `put` – Adds a configuration or replaces the whole existing configuration.
 * - `delete` – Removes the configuration.
 *
 * @public
 */
export type RecordVisibilityConfigurationUpdate =
  | RecordVisibilityConfigurationUpdate.DeleteMember
  | RecordVisibilityConfigurationUpdate.PutMember
  | RecordVisibilityConfigurationUpdate.$UnknownMember;

/**
 * @public
 */
export namespace RecordVisibilityConfigurationUpdate {
  /**
   * Adds a record visibility configuration or replaces the whole existing configuration.
   *
   * @public
   */
  export interface PutMember {
    put: RecordVisibilityConfigurationPut;
    delete?: never;
    $unknown?: never;
  }

  /**
   * Removes the record visibility configuration.
   *
   * @public
   */
  export interface DeleteMember {
    put?: never;
    delete: RecordVisibilityConfigurationDelete;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    put?: never;
    delete?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    put: (value: RecordVisibilityConfigurationPut) => T;
    delete: (value: RecordVisibilityConfigurationDelete) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Request structure for updating a registry
 *
 * @public
 */
export interface UpdateRegistryRequest {
  /**
   * The identifier of the registry to update (ARN or ID)
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The updated name of the registry
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The updated description of the registry
   *
   * @public
   */
  description?: UpdatedDescription | undefined;

  /**
   * The updated discovery configuration. Changing the discovery authorization can break existing consumers that rely on the previous
   * authorization type.
   *
   * @public
   */
  discoveryConfiguration?: UpdatedDiscoveryConfiguration | undefined;

  /**
   * The updated approval configuration. The change applies only to records that move to PENDING_APPROVAL after the update; records already
   * in PENDING_APPROVAL are unaffected.
   *
   * @public
   */
  approvalConfiguration?: UpdatedApprovalConfiguration | undefined;

  /**
   * The new custom metadata schema configuration, which replaces the current one. You can add fields and allowed values, but you can't
   * remove a field or an allowed value, or change a field's type.
   *
   * @public
   */
  customMetadataSchemaConfiguration?: UpdatedCustomMetadataSchemaConfiguration | undefined;

  /**
   * The updated auto-detection configuration for the registry, with PATCH semantics. Omit this field to leave the current configuration
   * unchanged. Supply an empty wrapper to unset it. Supply `optionalValue` to replace it.
   *
   * @public
   */
  autoDetectionConfiguration?: UpdatedAutoDetectionConfiguration | undefined;

  /**
   * The change to the registry's record visibility configuration. Omit this field to leave the configuration unchanged, unless a failed
   * update left a `pending` change. To use this field, you must also have the `agent-registry:PutRecordVisibilityConfiguration` permission
   * on the registry.
   *
   * @public
   */
  recordVisibilityConfiguration?: RecordVisibilityConfigurationUpdate | undefined;
}

/**
 * Response structure for updating a registry
 *
 * @public
 */
export interface UpdateRegistryResponse {
  /**
   * The name of the registry
   *
   * @public
   */
  name: string | undefined;

  /**
   * The description of the registry
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The unique identifier of the registry
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The ARN of the registry
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * Discovery configuration for the registry
   *
   * @public
   */
  discoveryConfiguration?: DiscoveryConfiguration | undefined;

  /**
   * The server-side encryption configuration for the registry. Appears only when a customer-managed Amazon Web Services KMS key encrypts
   * the registry.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Approval configuration for registry records
   *
   * @public
   */
  approvalConfiguration?: ApprovalConfiguration | undefined;

  /**
   * The custom metadata schema configuration for this registry, if one has been defined.
   *
   * @public
   */
  customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration | undefined;

  /**
   * Current status of the registry
   *
   * @public
   */
  status: RegistryStatus | undefined;

  /**
   * The reason for the current status. Typically populated when the status indicates a failure state.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The registry's auto-detection properties, including the requested configuration and the current detection status. Present only when
   * auto-detection was configured for the registry.
   *
   * @public
   */
  autoDetection?: AutoDetection | undefined;

  /**
   * The registry's record visibility configuration and any pending change, as this update leaves them. Absent when the registry has no
   * configuration and no pending change.
   *
   * @public
   */
  recordVisibilityConfigurationState?: RecordVisibilityConfigurationState | undefined;

  /**
   * The timestamp when the registry was created
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the registry was last updated
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource to tag. Supported resources include registries and registry records.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags to apply to the resource, as a map of tag keys to tag values. Tag keys must be unique within the request.
   *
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
   * The Amazon Resource Name (ARN) of the resource to remove tags from. Supported resources include registries and registry records.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The keys of the tags to remove from the resource. Tags with keys not included in this list remain on the resource.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
