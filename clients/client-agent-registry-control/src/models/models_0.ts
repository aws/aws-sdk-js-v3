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
 * <p>The configuration for an IAM role credential provider that signs requests to a registry record's source with Amazon Web Services Signature Version 4 (SigV4). For an Amazon S3 skill source (an <code>s3://</code> URL), Amazon Web Services Agent Registry assumes the role to read the object. The role must be in your Amazon Web Services account.</p>
 * @public
 */
export interface RegistryRecordIamCredentialProvider {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role to assume for request signing.</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>The service name to use for request signing, such as execute-api. For an Amazon S3 skill source, omit it or set it to <code>s3</code>.</p>
   * @public
   */
  service?: string | undefined;

  /**
   * <p>The Amazon Web Services Region to use for request signing. If not specified, the Region is derived from the source URL hostname, falling back to the Region of the registry. For an Amazon S3 skill source, omit it or set it to the Region of the registry.</p>
   * @public
   */
  region?: string | undefined;
}

/**
 * <p>The configuration for an OAuth 2.0 credential provider that authenticates requests to a registry record's source.</p>
 * @public
 */
export interface RegistryRecordOAuthCredentialProvider {
  /**
   * <p>The Amazon Resource Name (ARN) of the OAuth 2.0 credential provider resource in Amazon Bedrock AgentCore Identity.</p>
   * @public
   */
  providerArn: string | undefined;

  /**
   * <p>The OAuth 2.0 grant type used to obtain access tokens. A GitHub skill source requires <code>AUTHORIZATION_CODE</code>. Other sources, such as MCP server and A2A agent card sources, use <code>CLIENT_CREDENTIALS</code>. A GitHub source takes exactly one OAuth credential provider, in the registry's Amazon Web Services account and Region. Only an IAM role or IAM user in the account that owns the registry can set, synchronize, or reauthorize it, and the caller needs <code>bedrock-agentcore:GetWorkloadAccessTokenForUserId</code> and <code>bedrock-agentcore:GetResourceOauth2Token</code> on the registry's workload identity, <code>registry-</code> followed by the registry ID.</p>
   * @public
   */
  grantType?: RegistryRecordOAuthGrantType | undefined;

  /**
   * <p>The OAuth 2.0 scopes to request when obtaining access tokens.</p>
   * @public
   */
  scopes?: string[] | undefined;

  /**
   * <p>Additional parameters to include in the OAuth 2.0 token request.</p>
   * @public
   */
  customParameters?: Record<string, string> | undefined;

  /**
   * <p>The URL that the user's browser returns to after the user approves access on GitHub, for the <code>AUTHORIZATION_CODE</code> grant. There, your application completes the authorization by calling the Amazon Bedrock AgentCore Identity <code>CompleteResourceTokenAuth</code> operation with the <code>userId</code> from <code>authorizationData</code>. If you omit it, the user returns to the Amazon Web Services Agent Registry console, which completes the authorization when the user is signed in as the IAM principal that made the request. A request that joins an authorization already in progress uses the return URL of the request that started it.</p>
   * @public
   */
  returnUrl?: string | undefined;
}

/**
 * <p>The credential provider details for a registry record. Exactly one member is populated, matching the configured credential provider type.</p>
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
   * <p>The OAuth 2.0 credential provider details.</p>
   * @public
   */
  export interface OauthCredentialProviderMember {
    oauthCredentialProvider: RegistryRecordOAuthCredentialProvider;
    iamCredentialProvider?: never;
    $unknown?: never;
  }

  /**
   * <p>The IAM role credential provider details.</p>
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
 * <p>A credential provider configuration that specifies how to authenticate when fetching descriptor content from a registry record's source URL.</p>
 * @public
 */
export interface RegistryRecordCredentialProviderConfiguration {
  /**
   * <p>The type of credential provider.</p>
   * @public
   */
  credentialProviderType: RegistryRecordCredentialProviderType | undefined;

  /**
   * <p>The credential provider details corresponding to the specified credential provider type.</p>
   * @public
   */
  credentialProvider: RegistryRecordCredentialProviderUnion | undefined;
}

/**
 * <p>URL-based descriptor source configuration, with credential provider configurations for authenticated URL retrieval.</p>
 * @public
 */
export interface DescriptorSourceFromUrl {
  /**
   * <p>The URL from which the descriptor content is retrieved. For an agent skill source, specify an <code>s3://</code> URL of an object in a bucket in the same Amazon Web Services Region as the registry. For a GitHub skill source, specify a GitHub folder URL in the form <code>https://host/owner/repo/tree/branch-or-tag/path</code>. Other descriptor sources use <code>https://</code> URLs.</p>
   * @public
   */
  url: string | undefined;

  /**
   * <p>The credential providers used to authenticate when fetching descriptor content from the source URL.</p>
   * @public
   */
  credentialProviderConfigurations?: RegistryRecordCredentialProviderConfiguration[] | undefined;
}

/**
 * <p>The source configuration that defines where descriptor content is retrieved from.</p>
 * @public
 */
export interface DescriptorSource {
  /**
   * <p>URL-based descriptor source, populated when descriptor content is synchronized from a URL.</p>
   * @public
   */
  fromUrl?: DescriptorSourceFromUrl | undefined;
}

/**
 * <p>Descriptor that defines the content of an A2A (Agent-to-Agent) agent card registry record. The content is validated against the A2A protocol schema.</p>
 * @public
 */
export interface A2aAgentCardDescriptor {
  /**
   * <p>The A2A agent card content, serialized as descriptor payload data.</p>
   * @public
   */
  data?: string | undefined;

  /**
   * <p>The schema version of the descriptor payload.</p>
   * @public
   */
  dataSchemaVersion?: string | undefined;

  /**
   * <p>The optional source configuration used to synchronize the A2A agent card descriptor content.</p>
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * <p>The expected value used to match a claim. Exactly one member is set.</p>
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
   * <p>A single string value to match the claim against.</p>
   * @public
   */
  export interface MatchValueStringMember {
    matchValueString: string;
    matchValueStringList?: never;
    $unknown?: never;
  }

  /**
   * <p>A list of string values to match the claim against.</p>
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
 * <p>The value and match operator used to authorize a claim during JWT validation.</p>
 * @public
 */
export interface AuthorizingClaimMatchValueType {
  /**
   * <p>The expected value or values that the claim is compared against.</p>
   * @public
   */
  claimMatchValue: ClaimMatchValueType | undefined;

  /**
   * <p>The operator used to compare the claim value against the expected value.</p>
   * @public
   */
  claimMatchOperator: ClaimMatchOperatorType | undefined;
}

/**
 * <p>A validation rule applied to a single claim of an inbound JWT.</p>
 * @public
 */
export interface CustomClaimValidationType {
  /**
   * <p>The name of the claim in the inbound token to validate.</p>
   * @public
   */
  inboundTokenClaimName: string | undefined;

  /**
   * <p>The value type of the claim in the inbound token, either a string or an array of strings.</p>
   * @public
   */
  inboundTokenClaimValueType: InboundTokenClaimValueType | undefined;

  /**
   * <p>The value and match operator used to authorize the claim.</p>
   * @public
   */
  authorizingClaimMatchValue: AuthorizingClaimMatchValueType | undefined;
}

/**
 * <p>A service-managed private endpoint provisioned within a customer VPC.</p>
 * @public
 */
export interface ManagedVpcResource {
  /**
   * <p>The identifier of the VPC in which the private endpoint is provisioned.</p>
   * @public
   */
  vpcIdentifier: string | undefined;

  /**
   * <p>The identifiers of the subnets in which the private endpoint network interfaces are placed.</p>
   * @public
   */
  subnetIds: string[] | undefined;

  /**
   * <p>The IP address type used by the private endpoint, either IPV4 or IPV6.</p>
   * @public
   */
  endpointIpAddressType: EndpointIpAddressType | undefined;

  /**
   * <p>The identifiers of the security groups associated with the private endpoint network interfaces.</p>
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * <p>The tags applied to the service-managed VPC resource.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The routing domain used to resolve traffic through the private endpoint.</p>
   * @public
   */
  routingDomain?: string | undefined;
}

/**
 * <p>A self-managed private endpoint backed by a VPC Lattice resource configuration. Exactly one member is set.</p>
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
   * <p>The identifier of the VPC Lattice resource configuration, specified as a resource configuration ID or ARN.</p>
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
 * <p>A private network endpoint used to reach a resource over a private path. Exactly one member is set.</p>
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
   * <p>A private endpoint backed by a self-managed VPC Lattice resource configuration.</p>
   * @public
   */
  export interface SelfManagedLatticeResourceMember {
    selfManagedLatticeResource: SelfManagedLatticeResource;
    managedVpcResource?: never;
    $unknown?: never;
  }

  /**
   * <p>A private endpoint backed by a service-managed VPC resource.</p>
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
 * <p>A mapping of a domain to the private endpoint used to reach it.</p>
 * @public
 */
export interface PrivateEndpointOverride {
  /**
   * <p>The domain name to which this private endpoint override applies.</p>
   * @public
   */
  domain: string | undefined;

  /**
   * <p>The private endpoint used to reach the specified domain.</p>
   * @public
   */
  privateEndpoint: PrivateEndpoint | undefined;
}

/**
 * <p>Configuration for a custom JWT authorizer that validates inbound bearer tokens against an OpenID Connect identity provider.</p>
 * @public
 */
export interface CustomJWTAuthorizerConfiguration {
  /**
   * <p>The OpenID Connect discovery or OAuth 2.0 authorization server metadata URL used to retrieve the identity provider's metadata and signing keys.</p>
   * @public
   */
  discoveryUrl: string | undefined;

  /**
   * <p>The audience values accepted during JWT validation. A token is rejected if none of its audience claims match.</p>
   * @public
   */
  allowedAudience?: string[] | undefined;

  /**
   * <p>The client identifiers accepted during JWT validation. A token is rejected if it was not issued to one of these clients.</p>
   * @public
   */
  allowedClients?: string[] | undefined;

  /**
   * <p>The scopes accepted during JWT validation. A token is rejected if it does not carry one of these scopes.</p>
   * @public
   */
  allowedScopes?: string[] | undefined;

  /**
   * <p>Additional custom claim validations applied to the inbound JWT.</p>
   * @public
   */
  customClaims?: CustomClaimValidationType[] | undefined;

  /**
   * <p>The private endpoint used to reach the identity provider's discovery URL over a private network path.</p>
   * @public
   */
  privateEndpoint?: PrivateEndpoint | undefined;

  /**
   * <p>Per-domain private endpoint overrides that route specific identity provider domains through distinct private endpoints.</p>
   * @public
   */
  privateEndpointOverrides?: PrivateEndpointOverride[] | undefined;
}

/**
 * <p>The authorizer configuration for a registry. Exactly one member is set.</p>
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
   * <p>Configuration for a custom JWT authorizer.</p>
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
 * <p>The workload identity details associated with a source resource. Present on the source details of a provenance entry when the upstream resource has a workload identity configured.</p>
 * @public
 */
export interface WorkloadIdentityDetails {
  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity associated with the source resource.</p>
   * @public
   */
  workloadIdentityArn: string | undefined;
}

/**
 * <p>The source details for a registry record that was auto-detected from an Amazon Bedrock AgentCore Gateway resource.</p>
 * @public
 */
export interface AgentCoreGatewaySourceDetails {
  /**
   * <p>The protocol type of the AgentCore Gateway resource that the registry record was detected from, for example <code>MCP</code>.</p>
   * @public
   */
  protocolType?: AgentCoreGatewayProtocolType | undefined;

  /**
   * <p>The type of authorizer configured on the AgentCore Gateway resource that the registry record was detected from.</p>
   * @public
   */
  authorizerType?: string | undefined;

  /**
   * <p>The authorizer configuration for a registry. Exactly one member is set.</p>
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * <p>The workload identity details for the AgentCore Gateway resource. Present when the gateway has a workload identity configured.</p>
   * @public
   */
  workloadIdentityDetails?: WorkloadIdentityDetails | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM workload identity template associated with the AgentCore Gateway resource. Present when the gateway has a workload identity template configured. Otherwise, this field is absent.</p>
   * @public
   */
  workloadIdentityTemplateArn?: string | undefined;
}

/**
 * <p>The protocol configuration of an AgentCore Runtime resource that a registry record was auto-detected from.</p>
 * @public
 */
export interface AgentCoreRuntimeProtocolConfiguration {
  /**
   * <p>The server protocol used by the AgentCore Runtime, such as <code>MCP</code>, <code>HTTP</code>, <code>A2A</code>, or <code>AGUI</code>.</p>
   * @public
   */
  serverProtocol?: AgentCoreRuntimeServerProtocol | undefined;
}

/**
 * <p>The source details for a registry record that was auto-detected from an Amazon Bedrock AgentCore Runtime resource.</p>
 * @public
 */
export interface AgentCoreRuntimeSourceDetails {
  /**
   * <p>The protocol configuration of the AgentCore Runtime resource that the registry record was detected from.</p>
   * @public
   */
  protocolConfiguration?: AgentCoreRuntimeProtocolConfiguration | undefined;

  /**
   * <p>The authorizer configuration for a registry. Exactly one member is set.</p>
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * <p>The workload identity details for the AgentCore Runtime resource. Present when the runtime has a workload identity configured.</p>
   * @public
   */
  workloadIdentityDetails?: WorkloadIdentityDetails | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM workload identity template associated with the AgentCore Runtime resource. Present when the runtime has a workload identity template configured. Otherwise, this field is absent.</p>
   * @public
   */
  workloadIdentityTemplateArn?: string | undefined;
}

/**
 * @public
 */
export interface AssociatePublisherRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the registry record to associate with the publisher. The registry record must be <code>APPROVED</code>.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the publisher to associate the registry record with. The publisher must be <code>ACTIVE</code>.</p>
   * @public
   */
  publisherArn: string | undefined;

  /**
   * <p>An optional Domain Name System (DNS) label to place in front of the publisher's domain in the public identifier. For example, <code>agents</code> with the domain <code>example.com</code> produces the authority <code>agents.example.com</code>. If you omit it, the public identifier uses the publisher's domain. The label can contain letters, digits, and hyphens, can't start or end with a hyphen, and can be up to 63 characters long.</p>
   * @public
   */
  subdomain?: string | undefined;

  /**
   * <p>An optional ordered list of categories to include in the public identifier, after the domain. You can specify up to 8 categories. Each category can be up to 64 characters long and can contain lowercase letters, digits, periods (.), underscores (_), and hyphens (-).</p>
   * @public
   */
  categories?: string[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same client token, the service returns the original association instead of creating a new one.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>The association between the registry record and the publisher, including the record's public identifier. A retry with the original <code>clientToken</code> returns the original association.</p>
 * @public
 */
export interface AssociatePublisherResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the associated registry record.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The public identifier assigned to the registry record. It has the form <code>urn:air:authority:[category/...]name[:kind]</code>:</p> <ul> <li> <p> <code>authority</code> - The publisher's domain, prefixed by the subdomain if you specified one, in lowercase.</p> </li> <li> <p> <code>category</code> - The categories that you specified, in order, each followed by <code>/</code>. Absent if you specified none.</p> </li> <li> <p> <code>name</code> - The registry record's name.</p> </li> <li> <p> <code>kind</code> - A suffix derived from the record type: <code>mcp</code> for <code>MCP</code>, <code>agent</code> for <code>AGENT</code> and <code>CUSTOM</code>, <code>skill</code> for <code>SKILL</code>, and <code>webbot</code> for <code>WEB_BOT</code>. Gateway records have no suffix.</p> </li> </ul> <p>For example, <code>urn:air:example.com:finance-agent</code>, <code>urn:air:agents.example.com:financial/money/finance-agent</code>, and <code>urn:air:example.com:weather:mcp</code>.</p>
   * @public
   */
  publicIdentifier: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the publisher that the registry record is associated with.</p>
   * @public
   */
  publisher: string | undefined;

  /**
   * <p>The status of the association. A newly created association is <code>PENDING_APPROVAL</code>. A retry with the original <code>clientToken</code> returns the association's current status, which is one of the following:</p> <ul> <li> <p> <code>PENDING_APPROVAL</code> - The association is waiting for a curator to approve or reject it.</p> </li> <li> <p> <code>APPROVED</code> - A curator approved the association.</p> </li> <li> <p> <code>REJECTED</code> - A curator rejected the association.</p> </li> <li> <p> <code>SUSPENDED</code> - The association was approved but is suspended, for example because the publisher's domain could no longer be verified. <code>statusReason</code>, when present, describes why.</p> </li> </ul>
   * @public
   */
  status: AssociationStatus | undefined;

  /**
   * <p>The reason for the association's current status. Present only when a reason is available.</p>
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * <p>Describes a single input field that failed validation.</p>
 * @public
 */
export interface ValidationExceptionField {
  /**
   * <p>The name of the field that failed validation.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of why the field failed validation.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface DisassociatePublisherRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the registry record to disassociate from its publisher.</p>
   * @public
   */
  recordArn: string | undefined;
}

/**
 * @public
 */
export interface ListPublisherAssociationsRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of a publisher. If you specify it, only the associations for this publisher are returned.</p>
   * @public
   */
  publisherArn?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single call.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token for the next page of results. Use the value returned in the previous response.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>An association between a registry record and a publisher, including the public identifier assigned to the registry record.</p>
 * @public
 */
export interface PublisherAssociation {
  /**
   * <p>The Amazon Resource Name (ARN) of the associated registry record.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The public identifier assigned to the registry record. It has the form <code>urn:air:authority:[category/...]name[:kind]</code>:</p> <ul> <li> <p> <code>authority</code> - The publisher's domain, prefixed by the subdomain if you specified one, in lowercase.</p> </li> <li> <p> <code>category</code> - The categories that you specified, in order, each followed by <code>/</code>. Absent if you specified none.</p> </li> <li> <p> <code>name</code> - The registry record's name.</p> </li> <li> <p> <code>kind</code> - A suffix derived from the record type: <code>mcp</code> for <code>MCP</code>, <code>agent</code> for <code>AGENT</code> and <code>CUSTOM</code>, <code>skill</code> for <code>SKILL</code>, and <code>webbot</code> for <code>WEB_BOT</code>. Gateway records have no suffix.</p> </li> </ul> <p>For example, <code>urn:air:example.com:finance-agent</code>, <code>urn:air:agents.example.com:financial/money/finance-agent</code>, and <code>urn:air:example.com:weather:mcp</code>.</p>
   * @public
   */
  publicIdentifier: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the publisher that the registry record is associated with.</p>
   * @public
   */
  publisher: string | undefined;

  /**
   * <p>The status of the association is one of the following:</p> <ul> <li> <p> <code>PENDING_APPROVAL</code> - The association is waiting for a curator to approve or reject it.</p> </li> <li> <p> <code>APPROVED</code> - A curator approved the association.</p> </li> <li> <p> <code>REJECTED</code> - A curator rejected the association.</p> </li> <li> <p> <code>SUSPENDED</code> - The association was approved but is suspended, for example because the publisher's domain could no longer be verified. <code>statusReason</code>, when present, describes why.</p> </li> </ul>
   * @public
   */
  status: AssociationStatus | undefined;

  /**
   * <p>The reason for the association's current status, such as why it is suspended. Present only when a reason is available.</p>
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * @public
 */
export interface ListPublisherAssociationsResponse {
  /**
   * <p>The publisher associations on this page of results.</p>
   * @public
   */
  items: PublisherAssociation[] | undefined;

  /**
   * <p>The token to use to get the next page of results. Absent when there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePublisherAssociationApprovalStatusRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the registry record whose publisher association you're deciding on.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The decision on the association: <code>APPROVED</code> or <code>REJECTED</code>.</p>
   * @public
   */
  approvalStatus: AssociationApprovalStatus | undefined;

  /**
   * <p>The reason for the decision. Can be an empty string, and can be up to 255 characters long.</p>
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
   * <p>The Amazon Resource Name (ARN) of the resource to list tags for. Supported resources include registries and registry records.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>The tags currently associated with the resource, as a map of tag keys to tag values.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Identifies a publisher by one of the supported identifier types. A domain name is the only supported type.</p>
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
   * <p>The fully qualified domain name of the publisher, such as <code>example.com</code>. The name must have at least two labels and can be up to 253 characters long. Domain names aren't case sensitive.</p>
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
   * <p>The domain that the publisher represents.</p>
   * @public
   */
  value: Identifier | undefined;

  /**
   * <p>The tags to attach to the publisher. Each tag is a key-value pair. You can attach up to 50 tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same client token, the service returns the existing publisher instead of creating a new one.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>The Domain Name System (DNS) TXT record that you create to prove that you control a publisher's domain.</p>
 * @public
 */
export interface DomainChallenge {
  /**
   * <p>The name of the DNS TXT record to create, such as <code>_acme-challenge.example.com</code>.</p>
   * @public
   */
  recordName: string | undefined;

  /**
   * <p>The value to publish in the DNS TXT record. A new value is issued each time verification restarts, and earlier values no longer verify the domain.</p>
   * @public
   */
  recordValue: string | undefined;
}

/**
 * <p>The new publisher, in <code>ACTION_REQUIRED</code>, with the <code>domainChallenge</code> to publish as a DNS TXT record. A retry with the original <code>clientToken</code> returns the existing publisher.</p>
 * @public
 */
export interface CreatePublisherResponse {
  /**
   * <p>The domain that the publisher represents.</p>
   * @public
   */
  value: Identifier | undefined;

  /**
   * <p>The type of the publisher's identifier. <code>DOMAIN</code> is the only supported value.</p>
   * @public
   */
  identifierType?: IdentifierType | undefined;

  /**
   * <p>The domain verification status of the publisher. A newly created publisher is <code>ACTION_REQUIRED</code>. A retry with the original <code>clientToken</code> returns the publisher's current status.</p>
   * @public
   */
  status: VerificationStatus | undefined;

  /**
   * <p>The reason for the publisher's current status. Present only when a reason is available.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The Domain Name System (DNS) TXT record to create to prove that you control the publisher's domain. While the publisher is <code>ACTION_REQUIRED</code>, create a TXT record with this <code>recordName</code> and <code>recordValue</code>. After the registry finds the record, the publisher becomes <code>ACTIVE</code>. You can then associate registry records with it by calling <code>AssociatePublisher</code>.</p>
   * @public
   */
  domainChallenge?: DomainChallenge | undefined;

  /**
   * <p>The tags attached to the publisher.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The date and time that the publisher was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time that the publisher was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the publisher.</p>
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * @public
 */
export interface DeletePublisherRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the publisher to delete.</p>
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * @public
 */
export interface GetPublisherRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the publisher to get.</p>
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * <p>A publisher, including its verification status and the DNS challenge for its domain.</p>
 * @public
 */
export interface Publisher {
  /**
   * <p>The domain that the publisher represents.</p>
   * @public
   */
  value: Identifier | undefined;

  /**
   * <p>The type of the publisher's identifier. <code>DOMAIN</code> is the only supported value.</p>
   * @public
   */
  identifierType?: IdentifierType | undefined;

  /**
   * <p>The domain verification status of the publisher:</p> <ul> <li> <p> <code>ACTION_REQUIRED</code> - The registry is waiting to find the DNS TXT record described by <code>domainChallenge</code>.</p> </li> <li> <p> <code>ACTIVE</code> - The domain is verified. You can associate registry records with the publisher.</p> </li> <li> <p> <code>SUSPENDED</code> - The domain was verified, but a later check found the TXT record missing or changed. The publisher returns to <code>ACTIVE</code> when the record is found again, and becomes <code>FAILED</code> if the record stays missing. If you can't restore the record, call <code>ValidatePublisher</code> to restart verification with a new challenge.</p> </li> <li> <p> <code>FAILED</code> - Verification didn't succeed, for example because the TXT record wasn't found in time or another account verified the domain first. Call <code>ValidatePublisher</code> to try again.</p> </li> <li> <p> <code>DELETING</code> - A delete is in progress. You can't associate registry records with the publisher.</p> </li> </ul>
   * @public
   */
  status: VerificationStatus | undefined;

  /**
   * <p>The reason for the publisher's current status, such as why verification failed. Present only when a reason is available.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The DNS TXT record to create to verify that you control the publisher's domain.</p>
   * @public
   */
  domainChallenge?: DomainChallenge | undefined;

  /**
   * <p>The tags attached to the publisher.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The date and time that the publisher was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time that the publisher was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the publisher.</p>
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * @public
 */
export interface ListPublishersRequest {
  /**
   * <p>The maximum number of results to return in a single call.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token for the next page of results. Use the value returned in the previous response.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary information about a publisher.</p>
 * @public
 */
export interface PublisherSummary {
  /**
   * <p>The domain that the publisher represents.</p>
   * @public
   */
  value: Identifier | undefined;

  /**
   * <p>The type of the publisher's identifier. <code>DOMAIN</code> is the only supported value.</p>
   * @public
   */
  identifierType?: IdentifierType | undefined;

  /**
   * <p>The domain verification status of the publisher. Only an <code>ACTIVE</code> publisher accepts new registry record associations. The status is one of the following:</p> <ul> <li> <p> <code>ACTION_REQUIRED</code> - The registry is waiting to find the Domain Name System (DNS) TXT record described by the publisher's <code>domainChallenge</code>, which <code>GetPublisher</code> returns.</p> </li> <li> <p> <code>ACTIVE</code> - The domain is verified. You can associate registry records with the publisher.</p> </li> <li> <p> <code>SUSPENDED</code> - The domain was verified, but a later check found the TXT record missing or changed. The publisher returns to <code>ACTIVE</code> when the record is found again, and becomes <code>FAILED</code> if the record stays missing. If you can't restore the record, call <code>ValidatePublisher</code> to restart verification with a new challenge.</p> </li> <li> <p> <code>FAILED</code> - Verification didn't succeed, for example because the TXT record wasn't found in time or another account verified the domain first. Call <code>ValidatePublisher</code> to try again.</p> </li> <li> <p> <code>DELETING</code> - A delete is in progress. You can't associate registry records with the publisher.</p> </li> </ul>
   * @public
   */
  status: VerificationStatus | undefined;

  /**
   * <p>The date and time that the publisher was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the publisher.</p>
   * @public
   */
  publisherArn: string | undefined;

  /**
   * <p>The number of registry records associated with the publisher, in any association status. Absent when the count isn't available.</p>
   * @public
   */
  associationCount?: number | undefined;

  /**
   * <p>The number of the publisher's associations that are <code>PENDING_APPROVAL</code>. Absent when the count isn't available.</p>
   * @public
   */
  pendingAssociationApprovalCount?: number | undefined;
}

/**
 * @public
 */
export interface ListPublishersResponse {
  /**
   * <p>Summaries of the publishers on this page of results.</p>
   * @public
   */
  items: PublisherSummary[] | undefined;

  /**
   * <p>The token to use to get the next page of results. Absent when there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ValidatePublisherRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the publisher to verify again.</p>
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * <p>The publisher after verification restarts, in <code>ACTION_REQUIRED</code> with a new <code>domainChallenge</code>.</p>
 * @public
 */
export interface ValidatePublisherResponse {
  /**
   * <p>The domain that the publisher represents.</p>
   * @public
   */
  value: Identifier | undefined;

  /**
   * <p>The type of the publisher's identifier. <code>DOMAIN</code> is the only supported value.</p>
   * @public
   */
  identifierType?: IdentifierType | undefined;

  /**
   * <p>The domain verification status of the publisher. After verification restarts, the status is <code>ACTION_REQUIRED</code>.</p>
   * @public
   */
  status: VerificationStatus | undefined;

  /**
   * <p>The reason for the publisher's current status. Present only when a reason is available.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The new DNS TXT record to create to verify that you control the publisher's domain.</p>
   * @public
   */
  domainChallenge?: DomainChallenge | undefined;

  /**
   * <p>The tags attached to the publisher.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The date and time that the publisher was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time that the publisher was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the publisher.</p>
   * @public
   */
  publisherArn: string | undefined;
}

/**
 * <p>A skill package to upload with a registry record: a ZIP archive of a skill that follows the Agent Skills specification. The registry validates the package asynchronously, stores it, and sets <code>skillMd.data</code> from the package's SKILL.md.</p>
 * @public
 */
export interface RegistryRecordArtifactUpload {
  /**
   * <p>The ZIP archive of the skill package, up to 5 MiB (5,242,880 bytes). In a JSON request, the content is base64-encoded. The Amazon Web Services SDKs encode it for you.</p>
   * @public
   */
  content: Uint8Array | undefined;

  /**
   * <p>The optional SHA-256 checksum of the ZIP archive, as 64 lowercase hexadecimal characters, computed over the archive's bytes rather than its base64 text. If it doesn't match the content, the request fails with a <code>ValidationException</code>.</p>
   * @public
   */
  sha256?: string | undefined;
}

/**
 * <p>Markdown-format descriptor containing an agent skills document.</p>
 * @public
 */
export interface AgentSkillsMdDescriptor {
  /**
   * <p>The agent skills markdown content, serialized as descriptor payload data.</p>
   * @public
   */
  data?: string | undefined;

  /**
   * <p>The schema version of the descriptor payload.</p>
   * @public
   */
  dataSchemaVersion?: string | undefined;

  /**
   * <p>The optional source of the skill's SKILL.md only. The registry synchronizes the SKILL.md from this source into <code>data</code>. Specify an <code>s3://</code> URL of a SKILL.md object, or a GitHub folder URL together with <code>repositoryProvider</code> set to <code>GITHUB</code>. The registry rejects a new <code>https://</code> URL without <code>repositoryProvider</code>, and you can't set both this source and <code>skillPackage.source</code>.</p>
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * <p>Descriptor that names the source that the registry synchronizes a full skill package from. It holds only the source. The record's <code>artifact</code> member returns the package that the registry reads from this source.</p>
 * @public
 */
export interface AgentSkillsPackageDescriptor {
  /**
   * <p>The source of the skill package. Specify an <code>s3://</code> URL of a ZIP object, or a GitHub folder URL together with <code>repositoryProvider</code> set to <code>GITHUB</code>. For a GitHub folder, the registry builds the package from every file in the folder.</p>
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * <p>The settings of a source that the registry reads from Amazon S3.</p>
 * @public
 */
export interface S3SourceConfiguration {
  /**
   * <p>The ID of the Amazon Web Services account that owns the source bucket. The registry checks that the bucket belongs to this account each time it reads the source. If you omit it for a source that uses an IAM role, the registry expects the bucket to be in the role's account. If you omit it for a source that has no credential provider, which the registry reads as a public object, the request fails with a <code>ValidationException</code>.</p>
   * @public
   */
  bucketOwnerAccountId?: string | undefined;
}

/**
 * <p>The provider-specific settings of a skill source. Specify the member that matches the source's provider, such as <code>s3</code> for an Amazon S3 source.</p>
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
   * <p>The settings of an Amazon S3 source.</p>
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
 * <p>Additional data associated with an agent skills definition descriptor: the skill's SKILL.md and the source that the registry synchronizes the skill from. A record synchronizes from one source at most, either <code>skillMd.source</code> for SKILL.md only or <code>skillPackage.source</code> for the full skill package. When the record has a skill package or a synchronized source, the registry sets <code>skillMd.data</code> from the SKILL.md in that package or source.</p>
 * @public
 */
export interface AgentSkillsAdditionalData {
  /**
   * <p>The markdown skill content associated with an agent skills definition.</p>
   * @public
   */
  skillMd?: AgentSkillsMdDescriptor | undefined;

  /**
   * <p>The source that the registry synchronizes the full skill package from. The registry validates and stores the package, sets <code>skillMd.data</code> from its SKILL.md, and returns the package in the <code>artifact</code> member of <code>GetRegistryRecord</code>. You can't set both this source and <code>skillMd.source</code>.</p>
   * @public
   */
  skillPackage?: AgentSkillsPackageDescriptor | undefined;

  /**
   * <p>The repository provider of the record's skill source. Set it to <code>GITHUB</code> when <code>skillMd.source</code> or <code>skillPackage.source</code> is a GitHub folder URL. The registry treats an <code>https://</code> source as a GitHub source only when this member is set. Don't set it for an Amazon S3 source.</p>
   * @public
   */
  repositoryProvider?: AgentSkillsRepositoryProvider | undefined;

  /**
   * <p>The provider-specific settings of the record's skill source. For an Amazon S3 source, <code>s3.bucketOwnerAccountId</code> specifies the account that owns the source bucket.</p>
   * @public
   */
  sourceConfiguration?: AgentSkillsSourceConfiguration | undefined;
}

/**
 * <p>Descriptor that defines an agent skills registry record and its associated content.</p>
 * @public
 */
export interface AgentSkillsDefinitionDescriptor {
  /**
   * <p>The agent skills definition content, serialized as descriptor payload data.</p>
   * @public
   */
  data?: string | undefined;

  /**
   * <p>The schema version of the descriptor payload.</p>
   * @public
   */
  dataSchemaVersion?: string | undefined;

  /**
   * <p>Additional data associated with the agent skills definition descriptor.</p>
   * @public
   */
  additionalData?: AgentSkillsAdditionalData | undefined;
}

/**
 * <p>A registry record descriptor for the AG-UI (Agent-User Interaction) protocol.</p>
 * @public
 */
export interface AgUiDescriptor {
  /**
   * <p>The source configuration that defines where descriptor content is retrieved from.</p>
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * <p>Custom descriptor for user-defined content</p>
 * @public
 */
export interface CustomDescriptor {
  /**
   * <p>The custom descriptor content, serialized as descriptor payload data.</p>
   * @public
   */
  data?: string | undefined;
}

/**
 * <p>A registry record descriptor for the HTTP protocol. This descriptor is source-only: its content is synchronized from the configured source URL rather than supplied inline.</p>
 * @public
 */
export interface HttpDescriptor {
  /**
   * <p>The source configuration that defines where descriptor content is retrieved from.</p>
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * <p>MCP tools descriptor containing tool definitions</p>
 * @public
 */
export interface McpToolsDescriptor {
  /**
   * <p>The MCP tools descriptor content, serialized as descriptor payload data.</p>
   * @public
   */
  data?: string | undefined;

  /**
   * <p>The schema version of the descriptor payload.</p>
   * @public
   */
  dataSchemaVersion?: string | undefined;
}

/**
 * <p>Additional data for an MCP server descriptor</p>
 * @public
 */
export interface McpServerAdditionalData {
  /**
   * <p>The MCP tools descriptor that defines the tools exposed by the MCP server.</p>
   * @public
   */
  tools?: McpToolsDescriptor | undefined;
}

/**
 * <p>Descriptor that defines the content of an MCP (Model Context Protocol) server registry record, including the server definition and its tool definitions. The content is validated against the MCP protocol schema.</p>
 * @public
 */
export interface McpServerDescriptor {
  /**
   * <p>The MCP server descriptor content, serialized as descriptor payload data.</p>
   * @public
   */
  data?: string | undefined;

  /**
   * <p>The schema version of the descriptor payload.</p>
   * @public
   */
  dataSchemaVersion?: string | undefined;

  /**
   * <p>Additional data associated with the MCP server descriptor, such as tool definitions.</p>
   * @public
   */
  additionalData?: McpServerAdditionalData | undefined;

  /**
   * <p>The optional source configuration used to synchronize the MCP server descriptor content.</p>
   * @public
   */
  source?: DescriptorSource | undefined;
}

/**
 * <p>The additional data for a signature agent card descriptor, such as the bot category of the web bot.</p>
 * @public
 */
export interface SignatureAgentCardAdditionalData {
  /**
   * <p>The bot category that describes the purpose of the web bot identified by the signature agent card descriptor.</p>
   * @public
   */
  category?: BotCategory | undefined;
}

/**
 * <p>Descriptor that defines the content of a signature agent card, which identifies a web bot and references the JSON Web Key Set used to verify its HTTP message signatures.</p>
 * @public
 */
export interface SignatureAgentCardDescriptor {
  /**
   * <p>The signature agent card content, serialized as descriptor payload data.</p>
   * @public
   */
  data?: string | undefined;

  /**
   * <p>The schema version of the descriptor payload.</p>
   * @public
   */
  dataSchemaVersion?: string | undefined;

  /**
   * <p>The optional source configuration used to synchronize the signature agent card descriptor content.</p>
   * @public
   */
  source?: DescriptorSource | undefined;

  /**
   * <p>Additional data associated with the signature agent card descriptor, such as the bot category.</p>
   * @public
   */
  additionalData?: SignatureAgentCardAdditionalData | undefined;
}

/**
 * <p>The typed set of descriptors for a registry record. Exactly one descriptor field is populated based on the record type.</p>
 * @public
 */
export interface Descriptors {
  /**
   * <p>The MCP server descriptor, populated when the record type is MCP.</p>
   * @public
   */
  mcpServer?: McpServerDescriptor | undefined;

  /**
   * <p>The A2A agent card descriptor, populated when the record type is AGENT.</p>
   * @public
   */
  a2aAgentCard?: A2aAgentCardDescriptor | undefined;

  /**
   * <p>The agent skills definition descriptor, populated when the record type is SKILL.</p>
   * @public
   */
  agentSkillsDefinition?: AgentSkillsDefinitionDescriptor | undefined;

  /**
   * <p>The custom descriptor, populated when the record type is CUSTOM.</p>
   * @public
   */
  custom?: CustomDescriptor | undefined;

  /**
   * <p>The HTTP descriptor, populated for records detected from an HTTP protocol source.</p>
   * @public
   */
  http?: HttpDescriptor | undefined;

  /**
   * <p>The AG-UI descriptor, populated for records detected from an AG-UI protocol source.</p>
   * @public
   */
  agui?: AgUiDescriptor | undefined;

  /**
   * <p>The signature agent card descriptor, populated when the record type is WEB_BOT.</p>
   * @public
   */
  signatureAgentCard?: SignatureAgentCardDescriptor | undefined;
}

/**
 * <p>The source details for a registry record that was auto-detected from an Amazon Web Services DevOps Agent agent space.</p>
 * @public
 */
export interface DevOpsAgentAgentSpaceSourceDetails {
  /**
   * <p>The timestamp when you created the agent space in Amazon Web Services DevOps Agent. This differs from the creation time of the registry record.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The timestamp when you last updated the agent space in Amazon Web Services DevOps Agent. This differs from the last update time of the registry record.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>The source details for a registry record that was auto-detected from an Amazon Elastic Kubernetes Service (Amazon EKS) Deployment.</p>
 * @public
 */
export interface EksDeploymentSourceDetails {
  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon Elastic Kubernetes Service (Amazon EKS) cluster that runs the Deployment.</p>
   * @public
   */
  clusterArn: string | undefined;

  /**
   * <p>The Kubernetes namespace of the Deployment.</p>
   * @public
   */
  namespace: string | undefined;

  /**
   * <p>The name of the Kubernetes Deployment.</p>
   * @public
   */
  deploymentName: string | undefined;

  /**
   * <p>The Kubernetes service account that the Deployment's pods run as. Absent when the pod template does not set one, in which case the pods run as the namespace's default service account.</p>
   * @public
   */
  serviceAccountName?: string | undefined;

  /**
   * <p>The value of the <code>agent-registry.amazonaws.com/workload-type</code> label on the Deployment. The registry record type is derived from this value.</p>
   * @public
   */
  workloadType: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM workload identity template of the Amazon EKS Pod Identity association for the Deployment's service account. Absent when the service account has no association, the association has no template, or its workload identity is disabled.</p>
   * @public
   */
  workloadIdentityTemplateArn?: string | undefined;
}

/**
 * <p>The source details for a registry record that was auto-detected from an Amazon Quick agent.</p>
 * @public
 */
export interface QuickAgentSourceDetails {
  /**
   * <p>The timestamp when you created the agent in Amazon Quick. This differs from the creation time of the registry record.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The timestamp when you last updated the agent in Amazon Quick. This differs from the last update time of the registry record.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>The details about the upstream source from which a registry record was detected. Exactly one member is populated, corresponding to the source type.</p>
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
   * <p>The source details for a registry record that was auto-detected from an Amazon Bedrock AgentCore Runtime resource. Populated when the source type is <code>AWS::BedrockAgentCore::Runtime</code>.</p>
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
   * <p>The source details for a registry record that was auto-detected from an Amazon Bedrock AgentCore Gateway resource. Populated when the source type is <code>AWS::BedrockAgentCore::Gateway</code>.</p>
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
   * <p>The source details for a registry record that was auto-detected from an Amazon Quick agent. Populated when the source type is <code>AWS::QuickSight::Agent</code>.</p>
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
   * <p>The source details for a registry record that was auto-detected from an Amazon Web Services DevOps Agent agent space. Populated when the source type is <code>AWS::DevOpsAgent::AgentSpace</code>.</p>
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
   * <p>The source details for a registry record that was auto-detected from an Amazon Elastic Kubernetes Service (Amazon EKS) Deployment. Populated when the source type is <code>AWS::EKS::Deployment</code>.</p>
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
 * <p>A provenance entry that describes the lineage of a registry record. Records that were auto-detected by Amazon Web Services Agent Registry carry a provenance entry that links the record back to its upstream source.</p>
 * @public
 */
export interface Provenance {
  /**
   * <p>The relationship between the registry record and its upstream source. <code>DETECTED_FROM</code> indicates that the record was auto-detected from the source resource.</p>
   * @public
   */
  relation: ProvenanceRelation | undefined;

  /**
   * <p>The identifier of the upstream source that the registry record was detected from.</p>
   * @public
   */
  sourceId: string | undefined;

  /**
   * <p>The type of the upstream source that the registry record was detected from.</p>
   * @public
   */
  sourceType?: SourceType | undefined;

  /**
   * <p>Additional details about the upstream source that the registry record was detected from, such as the AgentCore Gateway or Runtime configuration. The populated member corresponds to the source type.</p>
   * @public
   */
  sourceDetails?: SourceDetails | undefined;
}

/**
 * @public
 */
export interface CreateRegistryRecordRequest {
  /**
   * <p>The identifier of the registry in which to create the record (ARN or ID)</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The name of the registry record</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The human-readable display name of the registry record</p>
   * @public
   */
  displayName?: string | undefined;

  /**
   * <p>The description of the registry record</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The type of the registry record, which determines the descriptor format</p>
   * @public
   */
  recordType: RecordType | undefined;

  /**
   * <p>The typed descriptor content for the registry record</p>
   * @public
   */
  descriptors?: Descriptors | undefined;

  /**
   * <p>The skill package to store with the record, for a record of type <code>SKILL</code> with an <code>agentSkillsDefinition</code> descriptor. The registry validates the package after the operation returns and sets <code>skillMd.data</code> from the package's SKILL.md. A request that uploads a package can't also set a skill source or send new <code>skillMd.data</code>.</p>
   * @public
   */
  artifact?: RegistryRecordArtifactUpload | undefined;

  /**
   * <p>The version of the registry record</p>
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * <p>Client token for idempotency</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The provenance lineage entries for the registry record. This field is reserved for the Amazon Web Services Agent Registry auto-detection service principal. Requests that include this field from other callers are rejected.</p>
   * @public
   */
  provenance?: Provenance[] | undefined;

  /**
   * <p>The custom metadata for the record. Values are strings or JSON booleans.</p>
   * @public
   */
  customMetadata?: __DocumentType | undefined;

  /**
   * <p>Tags to associate with the registry record</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>An OAuth 2.0 authorization that waits for a user's approval. The user opens <code>authorizationUrl</code> and approves access on GitHub. Amazon Bedrock AgentCore Identity then redirects the browser to the source's <code>returnUrl</code>. There, your application completes the authorization by calling the AgentCore Identity <code>CompleteResourceTokenAuth</code> operation with <code>userId</code>. If the source has no <code>returnUrl</code>, the user returns to the Amazon Web Services Agent Registry console, which completes the authorization. After the authorization completes, the registry synchronizes the record without another request. If the user doesn't approve access before <code>expiresAt</code>, the record moves to <code>CREATE_FAILED</code> or <code>UPDATE_FAILED</code>. To start again, call <code>UpdateRegistryRecord</code> with <code>triggerSynchronization</code>.</p>
 * @public
 */
export interface OAuth2AuthorizationData {
  /**
   * <p>The URL that the user opens to approve access. The link is valid for up to 10 minutes. Treat it as sensitive and give it only to the user who approves access.</p>
   * @public
   */
  authorizationUrl: string | undefined;

  /**
   * <p>The AgentCore Identity user ID that the authorization is for. Store it with your signed-in user and pass it as <code>userIdentifier.userId</code> when your application calls <code>CompleteResourceTokenAuth</code>.</p>
   * @public
   */
  userId?: string | undefined;

  /**
   * <p>The identifier of this authorization attempt.</p>
   * @public
   */
  authorizationAttemptId?: string | undefined;

  /**
   * <p>The timestamp when the authorization link expires, 10 minutes after the authorization started. A request that joins an authorization in progress gets less time, and the link might stop working shortly before this time.</p>
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * <p>The authorization that a user must complete before a registry record can synchronize from its source. Only <code>CreateRegistryRecord</code> and <code>UpdateRegistryRecord</code> return it. <code>GetRegistryRecord</code> and <code>ListRegistryRecords</code> never do.</p>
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
   * <p>The OAuth 2.0 authorization that a GitHub user must approve.</p>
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
 * <p>Response structure for creating a registry record</p>
 * @public
 */
export interface CreateRegistryRecordResponse {
  /**
   * <p>The ARN of the created registry record</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The status of the registry record. <code>CREATING</code> means that the asynchronous workflow is in progress. <code>CREATE_PENDING_AUTH</code> means that the record waits for a GitHub user to authorize access before it synchronizes from its GitHub source. For the authorization link, see <code>authorizationData</code>.</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * <p>The authorization that a GitHub user must complete before the record's synchronization starts. Present only in this response, and only while the status is <code>CREATE_PENDING_AUTH</code>. If the status is <code>CREATE_PENDING_AUTH</code> but this member is absent, call <code>UpdateRegistryRecord</code> with <code>triggerSynchronization</code> to get a new authorization link.</p>
   * @public
   */
  authorizationData?: AuthorizationData | undefined;
}

/**
 * @public
 */
export interface DeleteRegistryRecordRequest {
  /**
   * <p>The identifier of the registry containing the record (ARN or ID)</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record to delete (ARN or ID)</p>
   * @public
   */
  recordId: string | undefined;
}

/**
 * <p>Response structure for deleting a registry record</p>
 * @public
 */
export interface DeleteRegistryRecordResponse {}

/**
 * @public
 */
export interface GetRegistryRecordRequest {
  /**
   * <p>The identifier of the registry containing the record (ARN or ID)</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record to retrieve (ARN or ID)</p>
   * @public
   */
  recordId: string | undefined;
}

/**
 * <p>The skill package of a registry record, as a short-lived download URL and the package's SHA-256 checksum. Responses never include the package bytes.</p>
 * @public
 */
export interface RegistryRecordArtifactDownload {
  /**
   * <p>The SHA-256 checksum of the package, as 64 lowercase hexadecimal characters. The download response carries no signature that you can check, so compare the checksum of the file that you download with this value before you use the package.</p>
   * @public
   */
  sha256?: string | undefined;

  /**
   * <p>A presigned Amazon S3 URL that downloads the package. The URL is valid for up to 5 minutes, and the response doesn't include its expiry time. To get a new URL, call the operation again. Anyone who has the URL can download the package until it expires, so don't log, store, or share it.</p>
   * @public
   */
  downloadUrl?: string | undefined;
}

/**
 * <p>The association between a registry record and a publisher.</p>
 * @public
 */
export interface RegistryRecordPublisherAssociation {
  /**
   * <p>The public identifier assigned to the registry record. It has the form <code>urn:air:authority:[category/...]name[:kind]</code>:</p> <ul> <li> <p> <code>authority</code> - The publisher's domain, prefixed by the subdomain if you specified one, in lowercase.</p> </li> <li> <p> <code>category</code> - The categories that you specified, in order, each followed by <code>/</code>. Absent if you specified none.</p> </li> <li> <p> <code>name</code> - The registry record's name.</p> </li> <li> <p> <code>kind</code> - A suffix derived from the record type: <code>mcp</code> for <code>MCP</code>, <code>agent</code> for <code>AGENT</code> and <code>CUSTOM</code>, <code>skill</code> for <code>SKILL</code>, and <code>webbot</code> for <code>WEB_BOT</code>. Gateway records have no suffix.</p> </li> </ul> <p>For example, <code>urn:air:example.com:finance-agent</code>, <code>urn:air:agents.example.com:financial/money/finance-agent</code>, and <code>urn:air:example.com:weather:mcp</code>.</p>
   * @public
   */
  publicIdentifier: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the publisher that the registry record is associated with.</p>
   * @public
   */
  publisherArn: string | undefined;

  /**
   * <p>The status of the association.</p>
   * @public
   */
  status: AssociationStatus | undefined;

  /**
   * <p>The reason for the association's current status, such as why it is suspended. Present only when a reason is available.</p>
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * <p>A GitHub source that a skill record's content was synchronized from, and the commit that the registry read.</p>
 * @public
 */
export interface GitHubSynchronizedSource {
  /**
   * <p>The source URL that the registry read.</p>
   * @public
   */
  url: string | undefined;

  /**
   * <p>The timestamp when the registry read the source.</p>
   * @public
   */
  synchronizedAt: Date | undefined;

  /**
   * <p>The commit that the source's branch or tag pointed to when the registry read it.</p>
   * @public
   */
  commitId: string | undefined;
}

/**
 * <p>An Amazon S3 source that a skill record's content was synchronized from, and the object version that the registry read. At most one of <code>versionId</code> and <code>eTag</code> is set.</p>
 * @public
 */
export interface S3SynchronizedSource {
  /**
   * <p>The source URL that the registry read.</p>
   * @public
   */
  url: string | undefined;

  /**
   * <p>The timestamp when the registry read the source.</p>
   * @public
   */
  synchronizedAt: Date | undefined;

  /**
   * <p>The version ID of the object that the registry read. Absent when the bucket isn't versioned.</p>
   * @public
   */
  versionId?: string | undefined;

  /**
   * <p>The entity tag (ETag) of the object that the registry read, without quotes, when the object has no version ID. Not recorded for a SKILL.md source on a registry that is encrypted with a customer managed key.</p>
   * @public
   */
  eTag?: string | undefined;
}

/**
 * <p>The source that a skill record's content was last synchronized from. Exactly one member is set, for the source's provider.</p>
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
   * <p>The Amazon S3 source that the registry read.</p>
   * @public
   */
  export interface S3Member {
    s3: S3SynchronizedSource;
    gitHub?: never;
    $unknown?: never;
  }

  /**
   * <p>The GitHub source that the registry read.</p>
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
 * <p>Response structure for retrieving a registry record</p>
 * @public
 */
export interface GetRegistryRecordResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the parent registry that owns the record.</p>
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
   * <p>The name of the registry record. Names are unique within a registry.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The human-readable display name of the registry record.</p>
   * @public
   */
  displayName?: string | undefined;

  /**
   * <p>A description of the registry record.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The type of the registry record, such as MCP, AGENT, SKILL, or CUSTOM.</p>
   * @public
   */
  recordType: RecordType | undefined;

  /**
   * <p>The typed descriptors that define the content of the registry record. For a skill record with a skill package or a synchronized source, <code>skillMd.data</code> contains the SKILL.md that the registry took from the package or the source.</p>
   * @public
   */
  descriptors?: Descriptors | undefined;

  /**
   * <p>The version identifier of the registry record.</p>
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * <p>The lifecycle status of the registry record.</p>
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
   * <p>The reason for the current status. Typically populated when the status indicates a failure state.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The provenance lineage entries for the registry record. Populated for records created by auto-detection; each entry identifies the upstream source that the record was detected from.</p>
   * @public
   */
  provenance?: Provenance[] | undefined;

  /**
   * <p>Specifies whether the registry record was created by auto-detection. <code>true</code> indicates the record was automatically created by the service based on the registry's auto-detection configuration; <code>false</code> indicates the record was created through a control-plane API call.</p>
   * @public
   */
  createdByAutoDetection?: boolean | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that created the registry record.</p>
   * @public
   */
  createdBy?: string | undefined;

  /**
   * <p>The custom metadata attached to this registry record. Values are strings (maximum 128 characters) or booleans.</p>
   * @public
   */
  customMetadata?: __DocumentType | undefined;

  /**
   * <p>Indicates whether this record's custom metadata conforms to the registry's current schema. This status is computed at read time against the latest schema.</p>
   * @public
   */
  customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus | undefined;

  /**
   * <p>The quarantine status of the workload that the record describes. Absent when the workload is not quarantined.</p>
   * @public
   */
  quarantineStatus?: QuarantineStatus | undefined;

  /**
   * <p>The Amazon Web Services account ID that quarantined the workload.</p>
   * @public
   */
  quarantinedBy?: string | undefined;

  /**
   * <p>The timestamp when the workload was quarantined.</p>
   * @public
   */
  quarantinedAt?: Date | undefined;

  /**
   * <p>The reason that the account in <code>quarantinedBy</code> gave for the quarantine.</p>
   * @public
   */
  quarantineReason?: string | undefined;

  /**
   * <p>The association between the registry record and a publisher. Present only when the registry record is associated with a publisher.</p>
   * @public
   */
  publisherAssociation?: RegistryRecordPublisherAssociation | undefined;

  /**
   * <p>The skill package of the record's latest revision, including a revision in <code>DRAFT</code> or <code>PENDING_APPROVAL</code> status, as a download URL and a SHA-256 checksum. While an update of the record is in progress or after it fails, this is the last package that passed validation, unless the update switches between an uploaded package and a synchronized one: then it is absent until the update succeeds. Absent while the record is being created or after its creation fails, and when the record has no package, for example when its content is inline or it synchronizes only SKILL.md.</p>
   * @public
   */
  artifact?: RegistryRecordArtifactDownload | undefined;

  /**
   * <p>The source that the registry last synchronized the record's skill content from, including when the registry read the source and which version it read. Absent until the first successful synchronization, and after an update replaces the synchronized content, for example with an uploaded package. A failed synchronization leaves this member unchanged. After you change the source, this member shows the previous source until the registry successfully synchronizes from the new source.</p>
   * @public
   */
  synchronizedSource?: RegistryRecordSynchronizedSource | undefined;
}

/**
 * <p>A single filter applied to a ListRegistryRecords request.</p>
 * @public
 */
export interface RegistryRecordFilter {
  /**
   * <p>The attribute to filter on</p>
   * @public
   */
  name: RegistryRecordFilterName | undefined;

  /**
   * <p>The values to match for the attribute</p>
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListRegistryRecordsRequest {
  /**
   * <p>The identifier of the registry to list records from (ARN or ID)</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>Maximum number of records to return</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Token for pagination</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Filters to apply to the registry record list</p>
   * @public
   */
  filters?: RegistryRecordFilter[] | undefined;
}

/**
 * <p>A condensed provenance entry surfaced in list results. Contains the source identity of a lineage entry without the source details returned by <code>GetRegistryRecord</code>.</p>
 * @public
 */
export interface ProvenanceSummary {
  /**
   * <p>The relationship between the registry record and its upstream source. <code>DETECTED_FROM</code> indicates that the record was auto-detected from the source resource.</p>
   * @public
   */
  relation: ProvenanceRelation | undefined;

  /**
   * <p>The identifier of the upstream source that the registry record was detected from.</p>
   * @public
   */
  sourceId: string | undefined;

  /**
   * <p>The type of the upstream source that the registry record was detected from.</p>
   * @public
   */
  sourceType?: SourceType | undefined;
}

/**
 * <p>A summary of a registry record returned by list operations. Contains identifying and lifecycle fields but omits descriptor content.</p>
 * @public
 */
export interface RegistryRecordSummary {
  /**
   * <p>The Amazon Resource Name (ARN) of the parent registry that owns the record.</p>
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
   * <p>The name of the registry record. Names are unique within a registry.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The human-readable display name of the registry record.</p>
   * @public
   */
  displayName?: string | undefined;

  /**
   * <p>A description of the registry record.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The type of the registry record, such as MCP, AGENT, SKILL, or CUSTOM.</p>
   * @public
   */
  recordType: RecordType | undefined;

  /**
   * <p>The version identifier of the registry record.</p>
   * @public
   */
  recordVersion: string | undefined;

  /**
   * <p>The lifecycle status of the registry record.</p>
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
   * <p>Specifies whether the registry record was created by auto-detection. <code>true</code> indicates the record was automatically created by the service based on the registry's auto-detection configuration; <code>false</code> indicates the record was created through a control-plane API call.</p>
   * @public
   */
  createdByAutoDetection?: boolean | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that created the registry record.</p>
   * @public
   */
  createdBy?: string | undefined;

  /**
   * <p>The condensed provenance lineage for the registry record. Each entry contains the source relation, source identifier, and source type of an auto-detection lineage entry. Populated for records created by auto-detection.</p>
   * @public
   */
  provenanceSummaryList?: ProvenanceSummary[] | undefined;

  /**
   * <p>The association between the registry record and a publisher. Present only when the registry record is associated with a publisher.</p>
   * @public
   */
  publisherAssociation?: RegistryRecordPublisherAssociation | undefined;

  /**
   * <p>Indicates whether this record's custom metadata conforms to the registry's current schema.</p>
   * @public
   */
  customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus | undefined;

  /**
   * <p>The quarantine status of the workload that the record describes. Absent when the workload is not quarantined.</p>
   * @public
   */
  quarantineStatus?: QuarantineStatus | undefined;
}

/**
 * <p>Response structure for listing registry records</p>
 * @public
 */
export interface ListRegistryRecordsResponse {
  /**
   * <p>List of registry record summaries</p>
   * @public
   */
  registryRecords: RegistryRecordSummary[] | undefined;

  /**
   * <p>Token for next page of results</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface QuarantineRegisteredWorkloadRequest {
  /**
   * <p>The identifier of the registry. You can specify:</p> <ul> <li> <p>The registry ARN.</p> </li> <li> <p>The registry ID.</p> </li> </ul>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record. You can specify:</p> <ul> <li> <p>The registry record ARN.</p> </li> <li> <p>The registry record ID.</p> </li> </ul>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The reason for quarantining the workload.</p>
   * @public
   */
  reason: string | undefined;
}

/**
 * @public
 */
export interface QuarantineRegisteredWorkloadResponse {
  /**
   * <p>The ARN of the registry.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The ARN of the registry record.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The ID of the registry record.</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The quarantine status of the record. Because the operation is asynchronous, this is <code>QUARANTINING</code>.</p>
   * @public
   */
  quarantineStatus: QuarantineStatus | undefined;

  /**
   * <p>The reason you provided for the quarantine.</p>
   * @public
   */
  reason: string | undefined;

  /**
   * <p>The timestamp when you requested the quarantine.</p>
   * @public
   */
  quarantineRequestedAt: Date | undefined;
}

/**
 * @public
 */
export interface SubmitRegistryRecordForApprovalRequest {
  /**
   * <p>The identifier of the registry containing the record (ARN or ID)</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record to submit for approval (ARN or ID)</p>
   * @public
   */
  recordId: string | undefined;
}

/**
 * <p>Response structure for submitting a registry record for approval</p>
 * @public
 */
export interface SubmitRegistryRecordForApprovalResponse {
  /**
   * <p>The ARN of the registry</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The ARN of the registry record</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The ID of the registry record</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The resulting status of the registry record</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * <p>The timestamp when the record was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface UnquarantineRegisteredWorkloadRequest {
  /**
   * <p>The identifier of the registry. You can specify:</p> <ul> <li> <p>The registry ARN.</p> </li> <li> <p>The registry ID.</p> </li> </ul>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record. You can specify:</p> <ul> <li> <p>The registry record ARN.</p> </li> <li> <p>The registry record ID.</p> </li> </ul>
   * @public
   */
  recordId: string | undefined;
}

/**
 * @public
 */
export interface UnquarantineRegisteredWorkloadResponse {
  /**
   * <p>The ARN of the registry.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The ARN of the registry record.</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The ID of the registry record.</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The quarantine status of the record. Because the operation is asynchronous, this is <code>UNQUARANTINING</code>.</p>
   * @public
   */
  quarantineStatus: QuarantineStatus | undefined;
}

/**
 * <p>The skill package patch wrapper. Omit to leave the package unchanged; supply an empty object to remove an uploaded package; supply optionalValue to upload a new package.</p>
 * @public
 */
export interface UpdatedRegistryRecordArtifact {
  /**
   * <p>The skill package to upload. It replaces the record's current package or its synchronized content.</p>
   * @public
   */
  optionalValue?: RegistryRecordArtifactUpload | undefined;
}

/**
 * <p>The custom metadata patch wrapper. Omit to leave the existing metadata unchanged; supply with a null value to clear all metadata; supply with key-value pairs to replace the existing metadata.</p>
 * @public
 */
export interface UpdatedCustomMetadataMap {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: __DocumentType | undefined;
}

/**
 * <p>Wrapper for updating an optional Description field with PATCH semantics</p>
 * @public
 */
export interface UpdatedDescription {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: string | undefined;
}

/**
 * <p>Leaf patch wrapper for descriptor data. Omit to leave unchanged; supply an empty object to unset; supply optionalValue to set.</p>
 * @public
 */
export interface UpdatedDescriptorData {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: string | undefined;
}

/**
 * <p>Leaf patch wrapper for a descriptor's data schema version. Omit to leave unchanged; supply an empty object to unset; supply optionalValue to set.</p>
 * @public
 */
export interface UpdatedDataSchemaVersion {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: string | undefined;
}

/**
 * <p>Leaf patch wrapper for a descriptor's source configuration. Omit to leave unchanged; supply an empty object to unset; supply optionalValue to set.</p>
 * @public
 */
export interface UpdatedDescriptorSource {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: DescriptorSource | undefined;
}

/**
 * <p>The set of A2A agent card descriptor fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedA2aAgentCardDescriptorFields {
  /**
   * <p>The patch for the descriptor's data field.</p>
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * <p>The patch for the descriptor's data schema version field.</p>
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;

  /**
   * <p>The patch for the descriptor's source field.</p>
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;
}

/**
 * <p>The A2A agent card descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedA2aAgentCardDescriptor {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedA2aAgentCardDescriptorFields | undefined;
}

/**
 * <p>The repository provider patch wrapper. Omit to leave the repository provider unchanged; supply an empty object to remove it; supply optionalValue to set it. When you remove it, also remove or replace the GitHub source in the same request.</p>
 * @public
 */
export interface UpdatedAgentSkillsRepositoryProvider {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: AgentSkillsRepositoryProvider | undefined;
}

/**
 * <p>The set of agent skills markdown descriptor fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedAgentSkillsMdDescriptorFields {
  /**
   * <p>The patch for the descriptor's data field.</p>
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * <p>The patch for the descriptor's data schema version field.</p>
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;

  /**
   * <p>The patch for the descriptor's source field.</p>
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;
}

/**
 * <p>The agent skills markdown descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedAgentSkillsMdDescriptor {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedAgentSkillsMdDescriptorFields | undefined;
}

/**
 * <p>The skill package source patch wrapper. Omit to leave the source unchanged; supply an empty object to remove it and stop synchronizing the package; supply optionalValue to replace it.</p>
 * @public
 */
export interface UpdatedAgentSkillsPackageDescriptor {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: AgentSkillsPackageDescriptor | undefined;
}

/**
 * <p>The source configuration patch wrapper. Omit to leave the configuration unchanged; supply an empty object to remove it; supply optionalValue to replace it. When you move an Amazon S3 source to another bucket, the record keeps its configuration. In the same request, specify the new bucket's owner, or specify an empty object so that the registry expects the bucket in the role's account.</p>
 * @public
 */
export interface UpdatedAgentSkillsSourceConfiguration {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: AgentSkillsSourceConfiguration | undefined;
}

/**
 * <p>The set of agent skills additional-data fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedAgentSkillsAdditionalDataFields {
  /**
   * <p>The patch for the agent skills markdown descriptor field.</p>
   * @public
   */
  skillMd?: UpdatedAgentSkillsMdDescriptor | undefined;

  /**
   * <p>The patch for the skill package source field.</p>
   * @public
   */
  skillPackage?: UpdatedAgentSkillsPackageDescriptor | undefined;

  /**
   * <p>The patch for the repository provider field.</p>
   * @public
   */
  repositoryProvider?: UpdatedAgentSkillsRepositoryProvider | undefined;

  /**
   * <p>The patch for the source configuration field.</p>
   * @public
   */
  sourceConfiguration?: UpdatedAgentSkillsSourceConfiguration | undefined;
}

/**
 * <p>The agent skills additional-data patch wrapper. Omit to leave the additional data unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedAgentSkillsAdditionalData {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedAgentSkillsAdditionalDataFields | undefined;
}

/**
 * <p>The set of agent skills definition descriptor fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedAgentSkillsDefinitionDescriptorFields {
  /**
   * <p>The patch for the descriptor's data field.</p>
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * <p>The patch for the descriptor's data schema version field.</p>
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;

  /**
   * <p>The patch for the descriptor's additional data field.</p>
   * @public
   */
  additionalData?: UpdatedAgentSkillsAdditionalData | undefined;
}

/**
 * <p>The agent skills definition descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedAgentSkillsDefinitionDescriptor {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedAgentSkillsDefinitionDescriptorFields | undefined;
}

/**
 * <p>The set of AG-UI descriptor fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedAgUiDescriptorFields {
  /**
   * <p>The patch for the descriptor's source field.</p>
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;
}

/**
 * <p>The AG-UI descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedAgUiDescriptor {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedAgUiDescriptorFields | undefined;
}

/**
 * <p>The set of custom descriptor fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedCustomDescriptorFields {
  /**
   * <p>The patch for the descriptor's data field.</p>
   * @public
   */
  data?: UpdatedDescriptorData | undefined;
}

/**
 * <p>The custom descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedCustomDescriptor {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedCustomDescriptorFields | undefined;
}

/**
 * <p>The set of HTTP descriptor fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedHttpDescriptorFields {
  /**
   * <p>The patch for the descriptor's source field.</p>
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;
}

/**
 * <p>The HTTP descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedHttpDescriptor {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedHttpDescriptorFields | undefined;
}

/**
 * <p>The set of MCP tools descriptor fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedMcpToolsDescriptorFields {
  /**
   * <p>The patch for the descriptor's data field.</p>
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * <p>The patch for the descriptor's data schema version field.</p>
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;
}

/**
 * <p>The MCP tools descriptor patch wrapper. Omit to leave the tools descriptor unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedMcpToolsDescriptor {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedMcpToolsDescriptorFields | undefined;
}

/**
 * <p>The set of MCP server additional-data fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedMcpServerAdditionalDataFields {
  /**
   * <p>The patch for the MCP tools descriptor field.</p>
   * @public
   */
  tools?: UpdatedMcpToolsDescriptor | undefined;
}

/**
 * <p>The MCP server additional-data patch wrapper. Omit to leave the additional data unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedMcpServerAdditionalData {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedMcpServerAdditionalDataFields | undefined;
}

/**
 * <p>The set of MCP server descriptor fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedMcpServerDescriptorFields {
  /**
   * <p>The patch for the descriptor's data field.</p>
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * <p>The patch for the descriptor's data schema version field.</p>
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;

  /**
   * <p>The patch for the descriptor's source field.</p>
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;

  /**
   * <p>The patch for the descriptor's additional data field.</p>
   * @public
   */
  additionalData?: UpdatedMcpServerAdditionalData | undefined;
}

/**
 * <p>The MCP server descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedMcpServerDescriptor {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedMcpServerDescriptorFields | undefined;
}

/**
 * <p>Leaf patch wrapper for a bot category. Omit to leave unchanged; supply an empty object to unset; supply optionalValue to set.</p>
 * @public
 */
export interface UpdatedBotCategory {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: BotCategory | undefined;
}

/**
 * <p>The set of signature agent card additional-data fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedSignatureAgentCardAdditionalDataFields {
  /**
   * <p>The patch for the bot category field.</p>
   * @public
   */
  category?: UpdatedBotCategory | undefined;
}

/**
 * <p>The signature agent card additional-data patch wrapper. Omit to leave the additional data unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedSignatureAgentCardAdditionalData {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedSignatureAgentCardAdditionalDataFields | undefined;
}

/**
 * <p>The set of signature agent card descriptor fields that can be individually updated.</p>
 * @public
 */
export interface UpdatedSignatureAgentCardDescriptorFields {
  /**
   * <p>The patch for the descriptor's data field.</p>
   * @public
   */
  data?: UpdatedDescriptorData | undefined;

  /**
   * <p>The patch for the descriptor's data schema version field.</p>
   * @public
   */
  dataSchemaVersion?: UpdatedDataSchemaVersion | undefined;

  /**
   * <p>The patch for the descriptor's source field.</p>
   * @public
   */
  source?: UpdatedDescriptorSource | undefined;

  /**
   * <p>The patch for the descriptor's additional data field.</p>
   * @public
   */
  additionalData?: UpdatedSignatureAgentCardAdditionalData | undefined;
}

/**
 * <p>The signature agent card descriptor patch wrapper. Omit to leave the descriptor unchanged; supply an empty object to remove it; supply optionalValue to patch its fields.</p>
 * @public
 */
export interface UpdatedSignatureAgentCardDescriptor {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedSignatureAgentCardDescriptorFields | undefined;
}

/**
 * <p>The patchable descriptor fields applied during an UpdateRegistryRecord call. Each field is independently patchable.</p>
 * @public
 */
export interface UpdatedDescriptorsFields {
  /**
   * <p>The patch for the MCP server descriptor.</p>
   * @public
   */
  mcpServer?: UpdatedMcpServerDescriptor | undefined;

  /**
   * <p>The patch for the A2A agent card descriptor.</p>
   * @public
   */
  a2aAgentCard?: UpdatedA2aAgentCardDescriptor | undefined;

  /**
   * <p>The patch for the agent skills definition descriptor.</p>
   * @public
   */
  agentSkillsDefinition?: UpdatedAgentSkillsDefinitionDescriptor | undefined;

  /**
   * <p>The patch for the custom descriptor.</p>
   * @public
   */
  custom?: UpdatedCustomDescriptor | undefined;

  /**
   * <p>The patch for the HTTP descriptor.</p>
   * @public
   */
  http?: UpdatedHttpDescriptor | undefined;

  /**
   * <p>The patch for the AG-UI descriptor.</p>
   * @public
   */
  agui?: UpdatedAgUiDescriptor | undefined;

  /**
   * <p>The patch for the signature agent card descriptor.</p>
   * @public
   */
  signatureAgentCard?: UpdatedSignatureAgentCardDescriptor | undefined;
}

/**
 * <p>The top-level descriptors patch wrapper used in UpdateRegistryRecord. Omit to leave the current descriptors unchanged; supply an empty object to clear them; supply optionalValue to apply a per-field patch.</p>
 * @public
 */
export interface UpdatedDescriptors {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: UpdatedDescriptorsFields | undefined;
}

/**
 * <p>Leaf patch wrapper for a registry record's display name. Omit to leave unchanged; supply an empty object to unset; supply optionalValue to set.</p>
 * @public
 */
export interface UpdatedDisplayName {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: string | undefined;
}

/**
 * @public
 */
export interface UpdateRegistryRecordRequest {
  /**
   * <p>The identifier of the registry containing the record (ARN or ID)</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record to update (ARN or ID)</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The updated name of the registry record. Omit to leave the name unchanged.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The updated display name of the registry record. Omit to leave the display name unchanged; provide an empty wrapper to unset it.</p>
   * @public
   */
  displayName?: UpdatedDisplayName | undefined;

  /**
   * <p>The updated description of the registry record. Omit to leave the description unchanged; provide an empty wrapper to unset it.</p>
   * @public
   */
  description?: UpdatedDescription | undefined;

  /**
   * <p>The updated type of the registry record. Omit to leave the record type unchanged.</p>
   * @public
   */
  recordType?: RecordType | undefined;

  /**
   * <p>The updated typed descriptor content for the registry record. Omit to leave the descriptors unchanged.</p>
   * @public
   */
  descriptors?: UpdatedDescriptors | undefined;

  /**
   * <p>The change to the record's uploaded skill package. Omit it to keep the current package, specify an empty object to remove an uploaded package, or specify <code>optionalValue</code> to upload a new package. An empty object doesn't remove a package that the record synchronizes from a source. To stop that synchronization, remove <code>skillPackage</code>. A request that changes <code>skillMd.data</code> replaces the record's package with that text, even if you omit this member.</p>
   * @public
   */
  artifact?: UpdatedRegistryRecordArtifact | undefined;

  /**
   * <p>The updated version of the registry record. Omit to leave the version unchanged.</p>
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * <p>The updated custom metadata for the registry record. Values can be strings (maximum 128 characters) or native JSON booleans (<code>true</code> or <code>false</code>). Omit to leave the existing metadata unchanged. Supply the wrapper with a full replacement set to update, or with a null value to clear all metadata.</p>
   * @public
   */
  customMetadata?: UpdatedCustomMetadataMap | undefined;

  /**
   * <p>Specifies whether to synchronize the record's descriptor content from its source. For a skill record, the registry reads the stored <code>skillMd.source</code> or <code>skillPackage.source</code> again, because it doesn't watch the source for changes. For a GitHub source, the operation also returns a new authorization link when one is needed. An update that sets a different skill source starts a synchronization even if you omit this member.</p>
   * @public
   */
  triggerSynchronization?: boolean | undefined;

  /**
   * <p>Specifies whether to ask a GitHub user to authorize access again, even when the current authorization still works, for example to use a different GitHub account. You can use it only together with <code>triggerSynchronization</code>, for a GitHub source whose credential provider uses the <code>AUTHORIZATION_CODE</code> grant. The new authorization also replaces the one that the same IAM principal's other records in the registry use for the same host, credential provider, scopes, and custom parameters.</p>
   * @public
   */
  forceAuthentication?: boolean | undefined;

  /**
   * <p>The provenance lineage re-assertion for the registry record. This field is reserved for the Amazon Web Services Agent Registry auto-detection service principal. Requests that include this field from other callers are rejected. The source identity of an existing lineage is immutable; a re-assertion may only refresh the source details.</p>
   * @public
   */
  provenance?: Provenance[] | undefined;
}

/**
 * <p>Response structure for updating a registry record</p>
 * @public
 */
export interface UpdateRegistryRecordResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the parent registry that owns the record.</p>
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
   * <p>The name of the registry record. Names are unique within a registry.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The human-readable display name of the registry record.</p>
   * @public
   */
  displayName?: string | undefined;

  /**
   * <p>A description of the registry record.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The type of the registry record, such as MCP, AGENT, SKILL, or CUSTOM.</p>
   * @public
   */
  recordType: RecordType | undefined;

  /**
   * <p>The typed descriptors that define the content of the registry record.</p>
   * @public
   */
  descriptors?: Descriptors | undefined;

  /**
   * <p>The version identifier of the registry record.</p>
   * @public
   */
  recordVersion?: string | undefined;

  /**
   * <p>The lifecycle status of the registry record. <code>UPDATE_PENDING_AUTH</code> means that the update waits for a GitHub user to authorize access before the record synchronizes from its GitHub source. For the authorization link, see <code>authorizationData</code>.</p>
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
   * <p>The reason for the current status. Typically populated when the status indicates a failure state.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The provenance lineage entries for the registry record. Populated for records created by auto-detection; each entry identifies the upstream source that the record was detected from.</p>
   * @public
   */
  provenance?: Provenance[] | undefined;

  /**
   * <p>Specifies whether the registry record was created by auto-detection. <code>true</code> indicates the record was automatically created by the service based on the registry's auto-detection configuration; <code>false</code> indicates the record was created through a control-plane API call.</p>
   * @public
   */
  createdByAutoDetection?: boolean | undefined;

  /**
   * <p>The ID of the Amazon Web Services account that created the registry record.</p>
   * @public
   */
  createdBy?: string | undefined;

  /**
   * <p>The custom metadata attached to this registry record. Values are strings (maximum 128 characters) or booleans.</p>
   * @public
   */
  customMetadata?: __DocumentType | undefined;

  /**
   * <p>Indicates whether this record's custom metadata conforms to the registry's current schema. This status is computed at read time against the latest schema.</p>
   * @public
   */
  customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus | undefined;

  /**
   * <p>The quarantine status of the workload that the record describes. Absent when the workload is not quarantined.</p>
   * @public
   */
  quarantineStatus?: QuarantineStatus | undefined;

  /**
   * <p>The Amazon Web Services account ID that quarantined the workload.</p>
   * @public
   */
  quarantinedBy?: string | undefined;

  /**
   * <p>The timestamp when the workload was quarantined.</p>
   * @public
   */
  quarantinedAt?: Date | undefined;

  /**
   * <p>The reason that the account in <code>quarantinedBy</code> gave for the quarantine.</p>
   * @public
   */
  quarantineReason?: string | undefined;

  /**
   * <p>The authorization that a GitHub user must complete before the record's synchronization starts. Present only in this response, and only while the status is <code>UPDATE_PENDING_AUTH</code>. If the status is <code>UPDATE_PENDING_AUTH</code> but this member is absent, call <code>UpdateRegistryRecord</code> again with <code>triggerSynchronization</code> to get a new authorization link.</p>
   * @public
   */
  authorizationData?: AuthorizationData | undefined;
}

/**
 * @public
 */
export interface UpdateRegistryRecordStatusRequest {
  /**
   * <p>The identifier of the registry containing the record (ARN or ID)</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The identifier of the registry record to update the status of (ARN or ID)</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The target status for the registry record</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * <p>The reason for the status change, for example why the record was approved, rejected, or deprecated</p>
   * @public
   */
  statusReason: string | undefined;
}

/**
 * <p>Response structure for updating a registry record status</p>
 * @public
 */
export interface UpdateRegistryRecordStatusResponse {
  /**
   * <p>The ARN of the registry</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The ARN of the registry record</p>
   * @public
   */
  recordArn: string | undefined;

  /**
   * <p>The ID of the registry record</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The resulting status of the registry record</p>
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * <p>The reason for the status change</p>
   * @public
   */
  statusReason: string | undefined;

  /**
   * <p>The timestamp when the record was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Configuration for the registry's record approval workflow. Controls whether records submitted for approval require manual review before they become approved and discoverable, or are auto-approved. When no auto-approval rules are configured, submitted records require manual review.</p>
 * @public
 */
export interface ApprovalConfiguration {
  /**
   * <p>The rules that determine which registry records are automatically approved on submission. When omitted or empty, submitted records require manual review.</p>
   * @public
   */
  autoApprovalRules?: AutoApprovalRule[] | undefined;
}

/**
 * <p>The customer-defined auto-detection settings for a registry.</p>
 * @public
 */
export interface AutoDetectionConfiguration {
  /**
   * <p>The registry detects resources from this source. Valid values are:</p> <ul> <li> <p> <code>ORGANIZATION</code> – Sources resources from the management account and all member accounts of an Amazon Web Services organization.</p> </li> <li> <p> <code>ACCOUNT</code> – Sources resources from only the Amazon Web Services account that owns the registry, and doesn't require an organization.</p> </li> </ul>
   * @public
   */
  scope: AutoDetectionScope | undefined;

  /**
   * <p>Specifies whether auto-detection is requested for the registry. Setting this to <code>true</code> is necessary but not sufficient for auto-detection to become active; the preconditions of the configured scope must also be met.</p>
   * @public
   */
  enabled: boolean | undefined;
}

/**
 * <p>The custom metadata fields for one record type, in addition to the common attributes defined in <code>defaultSchema</code>.</p>
 * @public
 */
export interface RecordTypeSchemaOverride {
  /**
   * <p>The record type these fields apply to.</p>
   * @public
   */
  recordType: RecordType | undefined;

  /**
   * <p>A JSON Schema with the fields for this record type.</p>
   * @public
   */
  schema: string | undefined;
}

/**
 * <p>The custom metadata fields that records in the registry can carry. <code>defaultSchema</code> defines the common attributes for every record type, and <code>recordTypeSchemaOverrides</code> adds fields for individual record types.</p>
 * @public
 */
export interface CustomMetadataSchemaConfiguration {
  /**
   * <p>A JSON Schema with the common attributes: fields that records of every record type can carry.</p>
   * @public
   */
  defaultSchema?: string | undefined;

  /**
   * <p>The fields for individual record types. Records of a record type can carry the common attributes defined in <code>defaultSchema</code> plus that record type's fields.</p>
   * @public
   */
  recordTypeSchemaOverrides?: RecordTypeSchemaOverride[] | undefined;
}

/**
 * <p>Discovery configuration for the registry. Controls how consumers are authorized to search the registry and invoke its MCP endpoint.</p>
 * @public
 */
export interface DiscoveryConfiguration {
  /**
   * <p>The authorizer configuration for the registry. Required when authorizerType is CUSTOM_JWT.</p>
   * @public
   */
  authorizerConfiguration?: AuthorizerConfiguration | undefined;

  /**
   * <p>The type of authorizer that controls how consumers access the registry's search and MCP invoke operations.</p>
   * @public
   */
  authorizerType?: RegistryAuthorizerType | undefined;
}

/**
 * <p>The server-side encryption configuration for a registry. Specifies a customer-managed Amazon Web Services KMS key used to encrypt the registry's content.</p>
 * @public
 */
export interface EncryptionConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the customer-managed Amazon Web Services KMS key used to encrypt the registry's content. The key must be a symmetric encryption key in the same Amazon Web Services account and Region as the registry.</p>
   * @public
   */
  kmsKeyArn: string | undefined;
}

/**
 * <p>Request structure for creating a registry</p>
 * @public
 */
export interface CreateRegistryRequest {
  /**
   * <p>The name of the registry</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the registry</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The optional server-side encryption configuration for the registry. When you provide this field, the specified customer-managed Amazon Web Services KMS key encrypts the registry's content. Omit this field to use an Amazon Web Services-owned encryption key. You cannot change the encryption configuration after registry creation.</p>
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * <p>Discovery configuration for the registry</p>
   * @public
   */
  discoveryConfiguration?: DiscoveryConfiguration | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous request, the service ignores the request, but does not return an error.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Tags to associate with the registry</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Approval configuration for registry records</p>
   * @public
   */
  approvalConfiguration?: ApprovalConfiguration | undefined;

  /**
   * <p>The optional custom metadata schema configuration for the registry. When provided, registry records can carry structured metadata validated against this schema.</p>
   * @public
   */
  customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration | undefined;

  /**
   * <p>The optional auto-detection configuration for the registry. When provided, the registry is automatically populated with resources discovered according to the configuration. Omit this field for registries whose records are managed exclusively through the Agent Registry Control API.</p>
   * @public
   */
  autoDetectionConfiguration?: AutoDetectionConfiguration | undefined;

  /**
   * <p>The registry's record visibility configuration, as a stringified JSON object. It controls which records each caller can discover. To use this field, you must also have the <code>agent-registry:PutRecordVisibilityConfiguration</code> permission on <code>registry/*</code>.</p>
   * @public
   */
  recordVisibilityConfiguration?: string | undefined;
}

/**
 * <p>Response structure for creating a registry</p>
 * @public
 */
export interface CreateRegistryResponse {
  /**
   * <p>The ARN of the created registry</p>
   * @public
   */
  registryArn: string | undefined;
}

/**
 * <p>Request structure for deleting a registry</p>
 * @public
 */
export interface DeleteRegistryRequest {
  /**
   * <p>The identifier of the registry to delete (ARN or ID)</p>
   * @public
   */
  registryId: string | undefined;
}

/**
 * <p>Response structure for deleting a registry</p>
 * @public
 */
export interface DeleteRegistryResponse {
  /**
   * <p>Current status of the registry, set to DELETING when deletion is initiated</p>
   * @public
   */
  status: RegistryStatus | undefined;
}

/**
 * <p>Request structure for getting a registry</p>
 * @public
 */
export interface GetRegistryRequest {
  /**
   * <p>The identifier of the registry to retrieve (ARN or ID)</p>
   * @public
   */
  registryId: string | undefined;
}

/**
 * <p>The auto-detection properties for a registry, including the requested configuration and the current detection status. When auto-detection is enabled and the scope preconditions are met, the registry is automatically populated with discovered resources.</p>
 * @public
 */
export interface AutoDetection {
  /**
   * <p>The auto-detection settings that control how resources are discovered for the registry.</p>
   * @public
   */
  configuration: AutoDetectionConfiguration | undefined;

  /**
   * <p>The current auto-detection status. <code>ACTIVE</code> indicates that the registry is actively being populated with detected resources. <code>INACTIVE</code> indicates that the preconditions required at the configured scope are not currently met.</p>
   * @public
   */
  status: AutoDetectionStatus | undefined;

  /**
   * <p>A human-readable explanation of the current auto-detection status. Typically populated when the status requires additional context.</p>
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * <p>The record visibility configuration in force for a registry.</p>
 * @public
 */
export interface CurrentRecordVisibilityConfiguration {
  /**
   * <p>The configuration document, as a stringified JSON object.</p>
   * @public
   */
  document: string | undefined;

  /**
   * <p>The revision of the configuration. Pass it as <code>revision</code> in a <code>put</code> or <code>delete</code> to apply the change only if the configuration hasn't changed since you read it.</p>
   * @public
   */
  revision: string | undefined;
}

/**
 * <p>A record visibility configuration change that hasn't taken effect yet.</p>
 * @public
 */
export interface PendingRecordVisibilityConfiguration {
  /**
   * <p>The type of change.</p>
   * @public
   */
  change: RecordVisibilityConfigurationChange | undefined;

  /**
   * <p>The configuration document to apply, as a stringified JSON object. Present only for a <code>PUT</code> change.</p>
   * @public
   */
  document?: string | undefined;
}

/**
 * <p>A registry's record visibility configuration: the configuration in force and any change that hasn't taken effect yet.</p>
 * @public
 */
export interface RecordVisibilityConfigurationState {
  /**
   * <p>The configuration in force. Absent when the registry has no configuration.</p>
   * @public
   */
  current?: CurrentRecordVisibilityConfiguration | undefined;

  /**
   * <p>The change that hasn't taken effect yet. While the registry is <code>UPDATE_FAILED</code> with this change pending, an <code>UpdateRegistry</code> request without <code>recordVisibilityConfiguration</code> fails with a <code>ConflictException</code>.</p>
   * @public
   */
  pending?: PendingRecordVisibilityConfiguration | undefined;
}

/**
 * <p>Response structure for getting a registry</p>
 * @public
 */
export interface GetRegistryResponse {
  /**
   * <p>The name of the registry</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the registry</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The unique identifier of the registry</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The ARN of the registry</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>Discovery configuration for the registry</p>
   * @public
   */
  discoveryConfiguration?: DiscoveryConfiguration | undefined;

  /**
   * <p>The server-side encryption configuration for the registry. Appears only when a customer-managed Amazon Web Services KMS key encrypts the registry.</p>
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * <p>Approval configuration for registry records</p>
   * @public
   */
  approvalConfiguration?: ApprovalConfiguration | undefined;

  /**
   * <p>The custom metadata schema configuration for this registry, if one has been defined.</p>
   * @public
   */
  customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration | undefined;

  /**
   * <p>Current status of the registry</p>
   * @public
   */
  status: RegistryStatus | undefined;

  /**
   * <p>The reason for the current status. Typically populated when the status indicates a failure state.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The registry's auto-detection properties, including the requested configuration and the current detection status. Present only when auto-detection was configured for the registry.</p>
   * @public
   */
  autoDetection?: AutoDetection | undefined;

  /**
   * <p>The registry's record visibility configuration and any pending change. Only the registry owner's account receives this member. Absent when the registry has no configuration and no pending change.</p>
   * @public
   */
  recordVisibilityConfigurationState?: RecordVisibilityConfigurationState | undefined;

  /**
   * <p>The timestamp when the registry was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the registry was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>A single filter applied to a ListRegistries request.</p>
 * @public
 */
export interface RegistryFilter {
  /**
   * <p>The attribute to filter on</p>
   * @public
   */
  name: RegistryFilterName | undefined;

  /**
   * <p>The values to match for the attribute</p>
   * @public
   */
  values: string[] | undefined;
}

/**
 * <p>Request structure for listing registries</p>
 * @public
 */
export interface ListRegistriesRequest {
  /**
   * <p>Maximum number of results to return</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Token for pagination</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Filters to apply to the registry list</p>
   * @public
   */
  filters?: RegistryFilter[] | undefined;
}

/**
 * <p>Registry summary for list operations</p>
 * @public
 */
export interface RegistrySummary {
  /**
   * <p>Registry name</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Registry description</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Unique registry identifier</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>Registry Amazon Resource Name</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>Discovery configuration for the registry</p>
   * @public
   */
  discoveryConfiguration?: DiscoveryConfiguration | undefined;

  /**
   * <p>Current status of the registry</p>
   * @public
   */
  status: RegistryStatus | undefined;

  /**
   * <p>The reason for the current status. Typically populated when the status indicates a failure state.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The registry's auto-detection properties, including the requested configuration and the current detection status. Present only when auto-detection was configured for the registry.</p>
   * @public
   */
  autoDetection?: AutoDetection | undefined;

  /**
   * <p>The timestamp when the registry was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the registry was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Response structure for listing registries</p>
 * @public
 */
export interface ListRegistriesResponse {
  /**
   * <p>List of registry summaries</p>
   * @public
   */
  registries: RegistrySummary[] | undefined;

  /**
   * <p>Token for next page of results</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A wrapper for updating the approval configuration of a registry. Include this wrapper to replace the approval configuration with the specified value; omit it to leave the approval configuration unchanged.</p>
 * @public
 */
export interface UpdatedApprovalConfiguration {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: ApprovalConfiguration | undefined;
}

/**
 * <p>A wrapper for updating the auto-detection configuration of a registry with PATCH semantics. Include this wrapper to replace the auto-detection configuration with the specified value. Omit it to leave the auto-detection configuration unchanged. To clear the configuration, include the wrapper with a null <code>optionalValue</code>.</p>
 * @public
 */
export interface UpdatedAutoDetectionConfiguration {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: AutoDetectionConfiguration | undefined;
}

/**
 * <p>The custom metadata schema configuration patch wrapper. Omit to leave the existing schema unchanged.</p>
 * @public
 */
export interface UpdatedCustomMetadataSchemaConfiguration {
  /**
   * <p>The value to set for this field. Omit the wrapper to leave the field unchanged.</p>
   * @public
   */
  optionalValue?: CustomMetadataSchemaConfiguration | undefined;
}

/**
 * <p>Wrapper for updating an optional authorizer configuration with PATCH semantics.</p>
 * @public
 */
export interface UpdatedAuthorizerConfiguration {
  /**
   * <p>The new authorizer configuration to set. Omit to leave the existing configuration unchanged.</p>
   * @public
   */
  optionalValue?: AuthorizerConfiguration | undefined;
}

/**
 * <p>The discovery configuration fields to update on a registry. Omit this structure to leave the discovery configuration unchanged.</p>
 * @public
 */
export interface UpdatedDiscoveryConfiguration {
  /**
   * <p>Authorization configuration for the registry, with PATCH semantics</p>
   * @public
   */
  authorizerConfiguration?: UpdatedAuthorizerConfiguration | undefined;
}

/**
 * <p>Removes a registry's record visibility configuration.</p>
 * @public
 */
export interface RecordVisibilityConfigurationDelete {
  /**
   * <p>The <code>recordVisibilityConfigurationState.current.revision</code> value from your last read of the registry. If it doesn't match the configuration in force, the request fails with a <code>ConflictException</code>. <code>NO_CONFIG</code> on a delete fails with a <code>ValidationException</code>. Omit the revision to remove the configuration unconditionally.</p>
   * @public
   */
  revision?: string | undefined;
}

/**
 * <p>Adds a record visibility configuration or replaces the whole existing configuration.</p>
 * @public
 */
export interface RecordVisibilityConfigurationPut {
  /**
   * <p>The configuration document, as a stringified JSON object.</p>
   * @public
   */
  document: string | undefined;

  /**
   * <p>The <code>recordVisibilityConfigurationState.current.revision</code> value from your last read of the registry, or <code>NO_CONFIG</code> to put the configuration only if the registry has none. If the precondition isn't met, the request fails with a <code>ConflictException</code>. Omit the revision to put the configuration unconditionally.</p>
   * @public
   */
  revision?: string | undefined;
}

/**
 * <p>A change to a registry's record visibility configuration. Specify exactly one of the following members:</p> <ul> <li> <p> <code>put</code> – Adds a configuration or replaces the whole existing configuration.</p> </li> <li> <p> <code>delete</code> – Removes the configuration.</p> </li> </ul>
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
   * <p>Adds a record visibility configuration or replaces the whole existing configuration.</p>
   * @public
   */
  export interface PutMember {
    put: RecordVisibilityConfigurationPut;
    delete?: never;
    $unknown?: never;
  }

  /**
   * <p>Removes the record visibility configuration.</p>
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
 * <p>Request structure for updating a registry</p>
 * @public
 */
export interface UpdateRegistryRequest {
  /**
   * <p>The identifier of the registry to update (ARN or ID)</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The updated name of the registry</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The updated description of the registry</p>
   * @public
   */
  description?: UpdatedDescription | undefined;

  /**
   * <p>The updated discovery configuration. Changing the discovery authorization can break existing consumers that rely on the previous authorization type.</p>
   * @public
   */
  discoveryConfiguration?: UpdatedDiscoveryConfiguration | undefined;

  /**
   * <p>The updated approval configuration. The change applies only to records that move to PENDING_APPROVAL after the update; records already in PENDING_APPROVAL are unaffected.</p>
   * @public
   */
  approvalConfiguration?: UpdatedApprovalConfiguration | undefined;

  /**
   * <p>The new custom metadata schema configuration, which replaces the current one. You can add fields and allowed values, but you can't remove a field or an allowed value, or change a field's type.</p>
   * @public
   */
  customMetadataSchemaConfiguration?: UpdatedCustomMetadataSchemaConfiguration | undefined;

  /**
   * <p>The updated auto-detection configuration for the registry, with PATCH semantics. Omit this field to leave the current configuration unchanged. Supply an empty wrapper to unset it. Supply <code>optionalValue</code> to replace it.</p>
   * @public
   */
  autoDetectionConfiguration?: UpdatedAutoDetectionConfiguration | undefined;

  /**
   * <p>The change to the registry's record visibility configuration. Omit this field to leave the configuration unchanged, unless a failed update left a <code>pending</code> change. To use this field, you must also have the <code>agent-registry:PutRecordVisibilityConfiguration</code> permission on the registry.</p>
   * @public
   */
  recordVisibilityConfiguration?: RecordVisibilityConfigurationUpdate | undefined;
}

/**
 * <p>Response structure for updating a registry</p>
 * @public
 */
export interface UpdateRegistryResponse {
  /**
   * <p>The name of the registry</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the registry</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The unique identifier of the registry</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The ARN of the registry</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>Discovery configuration for the registry</p>
   * @public
   */
  discoveryConfiguration?: DiscoveryConfiguration | undefined;

  /**
   * <p>The server-side encryption configuration for the registry. Appears only when a customer-managed Amazon Web Services KMS key encrypts the registry.</p>
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * <p>Approval configuration for registry records</p>
   * @public
   */
  approvalConfiguration?: ApprovalConfiguration | undefined;

  /**
   * <p>The custom metadata schema configuration for this registry, if one has been defined.</p>
   * @public
   */
  customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration | undefined;

  /**
   * <p>Current status of the registry</p>
   * @public
   */
  status: RegistryStatus | undefined;

  /**
   * <p>The reason for the current status. Typically populated when the status indicates a failure state.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>The registry's auto-detection properties, including the requested configuration and the current detection status. Present only when auto-detection was configured for the registry.</p>
   * @public
   */
  autoDetection?: AutoDetection | undefined;

  /**
   * <p>The registry's record visibility configuration and any pending change, as this update leaves them. Absent when the registry has no configuration and no pending change.</p>
   * @public
   */
  recordVisibilityConfigurationState?: RecordVisibilityConfigurationState | undefined;

  /**
   * <p>The timestamp when the registry was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the registry was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to tag. Supported resources include registries and registry records.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tags to apply to the resource, as a map of tag keys to tag values. Tag keys must be unique within the request.</p>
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
   * <p>The Amazon Resource Name (ARN) of the resource to remove tags from. Supported resources include registries and registry records.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The keys of the tags to remove from the resource. Tags with keys not included in this list remain on the resource.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
