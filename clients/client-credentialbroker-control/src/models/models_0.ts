// smithy-typescript generated code
import type {
  ActorTokenContent,
  ClientAuthenticationMethod,
  ClientSecretSource,
  EncryptionSource,
  GrantType,
  ProviderStatus,
  ProviderType,
  SecretSource,
  Status,
} from "./enums";

/**
 * <p>A reference to a credential held in a Secrets Manager secret that you own and manage. Use this instead of supplying the credential directly, so the value stays in your own secret.</p>
 * @public
 */
export interface SecretReference {
  /**
   * <p>Name or Amazon Resource Name of a secret in AWS Secrets Manager that you own. The secret must be in the same Region as the resource that references it, and its resource policy must allow this service to read it.</p>
   * @public
   */
  secretId: string | undefined;

  /**
   * <p>Key to read from the secret's JSON payload. The secret value must be a JSON object, and this key must be present in it; the value stored under the key is used as the credential.</p>
   * @public
   */
  jsonKey: string | undefined;
}

/**
 * <p>How the provider's API key is supplied. Set exactly one member: give the key value and let the service store it in a secret it owns, or point at an AWS Secrets Manager secret you already own. Either way, reads return only the ARN of the secret, never the key.</p>
 * @public
 */
export type ApiKeySecretInput =
  | ApiKeySecretInput.ApiKeyMember
  | ApiKeySecretInput.ApiKeySecretReferenceMember
  | ApiKeySecretInput.$UnknownMember;

/**
 * @public
 */
export namespace ApiKeySecretInput {
  /**
   * <p>The API key value. The service stores it in an AWS Secrets Manager secret that the service owns. Write-only: reads return only the ARN of the secret holding it.</p>
   * @public
   */
  export interface ApiKeyMember {
    apiKey: string;
    apiKeySecretReference?: never;
    $unknown?: never;
  }

  /**
   * <p>An AWS Secrets Manager secret you own that holds the API key. The service reads the key from your secret rather than storing a copy of its own.</p>
   * @public
   */
  export interface ApiKeySecretReferenceMember {
    apiKey?: never;
    apiKeySecretReference: SecretReference;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    apiKey?: never;
    apiKeySecretReference?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    apiKey: (value: string) => T;
    apiKeySecretReference: (value: SecretReference) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>API key credential provider input configuration. On create, apiKeySecretInput is required (enforced by the service); on update it is optional and omitting it leaves the stored secret unchanged.</p>
 * @public
 */
export interface ApiKeyCredentialProviderConfigurationInput {
  /**
   * <p>API key material: a raw managed key or an external secret reference.</p>
   * @public
   */
  apiKeySecretInput?: ApiKeySecretInput | undefined;
}

/**
 * <p>Where the provider's API key is stored. Reports the ARN of the AWS Secrets Manager secret holding it and whether that secret is service-owned or yours, never the key itself.</p>
 * @public
 */
export interface ApiKeySecretOutput {
  /**
   * <p>The Amazon Resource Name (ARN) of the AWS Secrets Manager secret holding the API key. Returned instead of the key itself, so reads never expose the value.</p>
   * @public
   */
  apiKeySecretArn: string | undefined;

  /**
   * <p>Whether the secret holding the API key is one the service created and owns (MANAGED), or one you own in AWS Secrets Manager that the service reads (EXTERNAL).</p>
   * @public
   */
  apiKeySecretSource: SecretSource | undefined;

  /**
   * <p>The key read from the secret's JSON payload to obtain the API key. Present only when the secret is one you own and holds a JSON object.</p>
   * @public
   */
  apiKeySecretJsonKey?: string | undefined;
}

/**
 * <p>Redacted API key configuration.</p>
 * @public
 */
export interface ApiKeyCredentialProviderConfigurationOutput {
  /**
   * <p>Secret pointer and source; never the API key value.</p>
   * @public
   */
  apiKeySecretOutput?: ApiKeySecretOutput | undefined;
}

/**
 * <p>How the provider's OAuth client secret is supplied. Set exactly one member: give the secret value and let the service store it, or point at a Secrets Manager secret you already own. Either way, reads return only the ARN of the secret, never the value.</p>
 * @public
 */
export type ClientSecretInput =
  | ClientSecretInput.ClientSecretMember
  | ClientSecretInput.ClientSecretReferenceMember
  | ClientSecretInput.$UnknownMember;

/**
 * @public
 */
export namespace ClientSecretInput {
  /**
   * <p>The client secret value. The service stores it in a Secrets Manager secret that it owns.</p>
   * @public
   */
  export interface ClientSecretMember {
    clientSecret: string;
    clientSecretReference?: never;
    $unknown?: never;
  }

  /**
   * <p>A Secrets Manager secret you own that holds the client secret.</p>
   * @public
   */
  export interface ClientSecretReferenceMember {
    clientSecret?: never;
    clientSecretReference: SecretReference;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    clientSecret?: never;
    clientSecretReference?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    clientSecret: (value: string) => T;
    clientSecretReference: (value: SecretReference) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
 * @public
 */
export interface ClientAuthenticationConfigurationInput {
  /**
   * <p>How the client authenticates to its authorization server. Optional: when omitted, the service defaults to CLIENT_SECRET_BASIC. CLIENT_SECRET_BASIC and CLIENT_SECRET_POST both require a clientSecret; NONE is a public client that sends no secret.</p>
   * @public
   */
  clientAuthenticationMethod?: ClientAuthenticationMethod | undefined;

  /**
   * <p>OAuth client identifier registered with the authorization server.</p>
   * @public
   */
  clientId: string | undefined;

  /**
   * <p>The client secret, supplied either as a value for the service to store or as a reference to a secret you own. Required when clientAuthenticationMethod is CLIENT_SECRET_BASIC or CLIENT_SECRET_POST, and must be omitted when it is NONE.</p>
   * @public
   */
  clientSecret?: ClientSecretInput | undefined;
}

/**
 * <p>Settings for a provider that obtains credentials from Atlassian. Atlassian's OAuth endpoints are known to the service, so only client credentials are required.</p>
 * @public
 */
export interface AtlassianOAuthConfigurationInput {
  /**
   * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;
}

/**
 * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
 * @public
 */
export interface ClientAuthenticationConfigurationOutput {
  /**
   * <p>How a credential provider authenticates itself to its authorization server on token requests. The authorization server decides which methods it accepts, so choose the one it is configured for.</p>
   * @public
   */
  clientAuthenticationMethod?: ClientAuthenticationMethod | undefined;

  /**
   * <p>OAuth client identifier registered with the authorization server.</p>
   * @public
   */
  clientId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the AWS Secrets Manager secret holding the client secret. Present when clientAuthenticationMethod is CLIENT_SECRET_BASIC or CLIENT_SECRET_POST; absent for a public client authenticating with NONE.</p>
   * @public
   */
  clientSecretArn?: string | undefined;

  /**
   * <p>Key to read from the secret's JSON payload. The secret value must be a JSON object, and this key must be present in it; the value stored under the key is used as the credential.</p>
   * @public
   */
  clientSecretJsonKey?: string | undefined;

  /**
   * <p>Whether the client secret is held in a secret the service owns or in one you own.</p>
   * @public
   */
  clientSecretSource?: ClientSecretSource | undefined;
}

/**
 * <p>An authorization server's OAuth endpoints, stated explicitly rather than discovered. Use this when the authorization server publishes no discovery document, or when you want to pin the endpoints instead of resolving them.</p>
 * @public
 */
export interface AuthorizationServerMetadata {
  /**
   * <p>Identifier the authorization server uses for itself, as it appears in the tokens it issues.</p>
   * @public
   */
  issuer: string | undefined;

  /**
   * <p>An HTTPS URL identifying or exposed by an authorization server, its issuer identifier, its authorization endpoint, or its token endpoint.</p>
   * @public
   */
  tokenEndpoint: string | undefined;

  /**
   * <p>Where the end user is sent to grant consent. Required in practice for a provider using AUTHORIZATION_CODE, which has no other source for it; a provider that resolves its endpoints from discoveryUrl instead takes it from the discovery document. Optional so the grants that never redirect a browser need not supply one.</p>
   * @public
   */
  authorizationEndpoint?: string | undefined;
}

/**
 * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
 * @public
 */
export type OAuthDiscovery =
  | OAuthDiscovery.AuthorizationServerMetadataMember
  | OAuthDiscovery.DiscoveryUrlMember
  | OAuthDiscovery.$UnknownMember;

/**
 * @public
 */
export namespace OAuthDiscovery {
  /**
   * <p>URL of the authorization server's discovery document. The service fetches it and resolves the endpoints from it.</p>
   * @public
   */
  export interface DiscoveryUrlMember {
    discoveryUrl: string;
    authorizationServerMetadata?: never;
    $unknown?: never;
  }

  /**
   * <p>The authorization server's endpoints, supplied explicitly instead of discovered.</p>
   * @public
   */
  export interface AuthorizationServerMetadataMember {
    discoveryUrl?: never;
    authorizationServerMetadata: AuthorizationServerMetadata;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    discoveryUrl?: never;
    authorizationServerMetadata?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    discoveryUrl: (value: string) => T;
    authorizationServerMetadata: (value: AuthorizationServerMetadata) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>An Atlassian provider's stored configuration.</p>
 * @public
 */
export interface AtlassianOAuthConfigurationOutput {
  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;
}

/**
 * <p>Encryption with a KMS key that you own and manage, rather than one owned by the service.</p>
 * @public
 */
export interface CustomerManagedEncryption {
  /**
   * <p>Identifier of the customer-managed KMS key used to encrypt cached tokens. Accepts a key ARN (<code>...:key/&lt;id&gt;</code>), an alias ARN (<code>...:alias/&lt;name&gt;</code>), or a bare alias name (<code>alias/&lt;name&gt;</code>). Any alias is dereferenced to its underlying key ARN via <code>kms:DescribeKey</code> at create/update time, and only the resolved key ARN is persisted and returned, a KMS alias is a mutable pointer, so pinning the key ARN keeps the configuration stable. A bare alias name resolves in the caller's own account and Region; to reference a key in a different account (cross-account), supply a full key ARN or alias ARN so the account is explicit.</p>
   * @public
   */
  kmsKeyIdentifier: string | undefined;
}

/**
 * @public
 */
export interface Unit {}

/**
 * <p>How cached tokens are encrypted at rest. Set exactly one member: a customer-managed configuration must name a KMS key, and a service-managed configuration takes no parameters.</p>
 * @public
 */
export type EncryptionConfiguration =
  | EncryptionConfiguration.CustomerManagedMember
  | EncryptionConfiguration.ServiceManagedMember
  | EncryptionConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace EncryptionConfiguration {
  /**
   * <p>Encrypt with a customer managed KMS key that you own.</p>
   * @public
   */
  export interface CustomerManagedMember {
    customerManaged: CustomerManagedEncryption;
    serviceManaged?: never;
    $unknown?: never;
  }

  /**
   * <p>Encrypt with a service-owned, AWS-managed key. Carries no parameters.</p>
   * @public
   */
  export interface ServiceManagedMember {
    customerManaged?: never;
    serviceManaged: Unit;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    customerManaged?: never;
    serviceManaged?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    customerManaged: (value: CustomerManagedEncryption) => T;
    serviceManaged: (value: Unit) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Links a credential provider pool to an IAM Identity Center instance, so that providers in the pool can issue credentials for the identity in the caller's Identity Center session. A pool can be associated with at most one instance. Associating an instance creates an Identity Center application that the pool owns; every provider in the pool reports that same application.</p>
 * @public
 */
export interface IdentityCenterConfiguration {
  /**
   * <p>Amazon Resource Name of the IAM Identity Center instance to associate with a pool. The instance must already exist and be in the same Region as the pool.</p>
   * @public
   */
  idcInstanceArn: string | undefined;
}

/**
 * @public
 */
export interface CreateCredentialProviderPoolRequest {
  /**
   * <p>The name for the credential provider pool. Must be unique among the pools that currently exist in your account. You can change it later with UpdateCredentialProviderPool.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>SDK auto-populates; enables safe retries.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>How cached tokens are encrypted at rest for the providers in this pool. Omit to encrypt with a service-owned key. Each provider in the pool uses this configuration unless it overrides it with a customer managed key of its own.</p>
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * <p>Links a credential provider pool to an IAM Identity Center instance, so that providers in the pool can issue credentials for the identity in the caller's Identity Center session. A pool can be associated with at most one instance. Associating an instance creates an Identity Center application that the pool owns; every provider in the pool reports that same application.</p>
   * @public
   */
  identityCenterConfiguration?: IdentityCenterConfiguration | undefined;

  /**
   * <p>Tags attached to a resource, as key-value pairs. Keys are unique within a resource and are case-sensitive. Use tags to categorize resources and to control access with tag-based IAM policies.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateCredentialProviderPoolResponse {
  /**
   * <p>Amazon Resource Name of a credential provider pool. Service-generated and stable for the life of the pool. Use it in IAM policies and anywhere an operation accepts a pool identifier.</p>
   * @public
   */
  credentialProviderPoolArn: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool.</p>
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * <p>The name of a credential provider pool. Must be unique among the pools that currently exist in your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted pool's name becomes available for reuse.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Lifecycle status of a resource. Create, update, and delete are asynchronous: the operation returns immediately with a transitional status, and the resource reaches <code>READY</code> or <code>FAILED</code> on its own. Poll with the matching <code>Get</code> operation to observe the transition. New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.</p>
   * @public
   */
  status: Status | undefined;

  /**
   * <p>How cached tokens are encrypted at rest for the providers in this pool. Omit to encrypt with a service-owned key. Each provider in the pool uses this configuration unless it overrides it with a customer managed key of its own.</p>
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * <p>Links a credential provider pool to an IAM Identity Center instance, so that providers in the pool can issue credentials for the identity in the caller's Identity Center session. A pool can be associated with at most one instance. Associating an instance creates an Identity Center application that the pool owns; every provider in the pool reports that same application.</p>
   * @public
   */
  identityCenterConfiguration?: IdentityCenterConfiguration | undefined;

  /**
   * <p>Amazon Resource Name of the IAM Identity Center application created for a pool. Service-generated and read-only. It is created when an Identity Center instance is associated with the pool and deleted when the association is removed. Because the application belongs to the pool, every credential provider in that pool reports the same value.</p>
   * @public
   */
  identityCenterApplicationArn?: string | undefined;

  /**
   * <p>When the pool was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>When the pool was last modified. Equal to <code>createdAt</code> until the first successful update.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>How a single credential provider's cached tokens are encrypted at rest. Set exactly one member. A provider either uses its own customer-managed KMS key or inherits whatever the parent pool uses; it cannot independently choose service-managed encryption.</p>
 * @public
 */
export type ProviderEncryptionConfiguration =
  | ProviderEncryptionConfiguration.CustomerManagedMember
  | ProviderEncryptionConfiguration.InheritFromPoolMember
  | ProviderEncryptionConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace ProviderEncryptionConfiguration {
  /**
   * <p>Encrypt this provider's cached tokens with a customer managed key of its own, instead of the key the parent pool uses. Supply it again with a different key to rotate.</p>
   * @public
   */
  export interface CustomerManagedMember {
    customerManaged: CustomerManagedEncryption;
    inheritFromPool?: never;
    $unknown?: never;
  }

  /**
   * <p>Inherit the parent pool's encryption configuration.</p>
   * @public
   */
  export interface InheritFromPoolMember {
    customerManaged?: never;
    inheritFromPool: Unit;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    customerManaged?: never;
    inheritFromPool?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    customerManaged: (value: CustomerManagedEncryption) => T;
    inheritFromPool: (value: Unit) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Selects this provider's own stored end-user token as the exchange subject. Takes no parameters.</p>
 * @public
 */
export interface CredentialBrokerSelfSubjectTokenSource {}

/**
 * <p>Where an on-behalf-of token exchange gets the subject token. The token identifying the user the exchanged token will represent. Set exactly one member.</p>
 * @public
 */
export type SubjectTokenSourceConfiguration =
  | SubjectTokenSourceConfiguration.CredentialProviderMember
  | SubjectTokenSourceConfiguration.CredentialProviderSelfMember
  | SubjectTokenSourceConfiguration.IamIdentityCenterMember
  | SubjectTokenSourceConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace SubjectTokenSourceConfiguration {
  /**
   * <p>Use the identity in the caller's IAM Identity Center session as the subject.</p>
   * @public
   */
  export interface IamIdentityCenterMember {
    iamIdentityCenter: Unit;
    credentialProvider?: never;
    credentialProviderSelf?: never;
    $unknown?: never;
  }

  /**
   * <p>Use an end-user token stored by the credential provider named here as the subject.</p>
   * @public
   */
  export interface CredentialProviderMember {
    iamIdentityCenter?: never;
    credentialProvider: string;
    credentialProviderSelf?: never;
    $unknown?: never;
  }

  /**
   * <p>Use this provider's own stored end-user token as the subject, so that the same provider both obtains the user's token and exchanges it. Requires the provider to allow the <code>AUTHORIZATION_CODE</code> grant.</p>
   * @public
   */
  export interface CredentialProviderSelfMember {
    iamIdentityCenter?: never;
    credentialProvider?: never;
    credentialProviderSelf: CredentialBrokerSelfSubjectTokenSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    iamIdentityCenter?: never;
    credentialProvider?: never;
    credentialProviderSelf?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    iamIdentityCenter: (value: Unit) => T;
    credentialProvider: (value: string) => T;
    credentialProviderSelf: (value: CredentialBrokerSelfSubjectTokenSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The actor presented alongside the subject in a token exchange, the party acting on the user's behalf. Omit to send no actor token.</p>
 * @public
 */
export interface TokenExchangeActorConfigurationInput {
  /**
   * <p>What the actor token in an on-behalf-of exchange asserts. The actor token identifies the party performing the exchange, as distinct from the user it acts for.</p>
   * @public
   */
  actorTokenContent: ActorTokenContent | undefined;

  /**
   * <p>OAuth scopes to request. The authorization server decides which of them it grants, so the issued token may carry fewer.</p>
   * @public
   */
  actorTokenScopes?: string[] | undefined;
}

/**
 * <p>How the provider authenticates to the authorization server when making the token exchange request. Set exactly one member. This is separate from the provider's main client, so an exchange can present a different client than the one used to obtain the subject token.</p>
 * @public
 */
export type TokenExchangeRequesterConfigurationInput =
  | TokenExchangeRequesterConfigurationInput.NoClientMember
  | TokenExchangeRequesterConfigurationInput.RequesterClientAuthenticationConfigurationMember
  | TokenExchangeRequesterConfigurationInput.$UnknownMember;

/**
 * @public
 */
export namespace TokenExchangeRequesterConfigurationInput {
  /**
   * <p>Authenticate the exchange request with these client credentials.</p>
   * @public
   */
  export interface RequesterClientAuthenticationConfigurationMember {
    requesterClientAuthenticationConfiguration: ClientAuthenticationConfigurationInput;
    noClient?: never;
    $unknown?: never;
  }

  /**
   * <p>Send no client credentials on the exchange request. Takes no parameters.</p>
   * @public
   */
  export interface NoClientMember {
    requesterClientAuthenticationConfiguration?: never;
    noClient: Unit;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    requesterClientAuthenticationConfiguration?: never;
    noClient?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    requesterClientAuthenticationConfiguration: (value: ClientAuthenticationConfigurationInput) => T;
    noClient: (value: Unit) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a token scoped to another audience while preserving that user's identity. Supply this to enable the <code>TOKEN_EXCHANGE</code> grant; omit it on update to leave the existing exchange configuration unchanged.</p>
 * @public
 */
export interface OnBehalfOfTokenExchangeConfigurationInput {
  /**
   * <p>Where an on-behalf-of token exchange gets the subject token. The token identifying the user the exchanged token will represent. Set exactly one member.</p>
   * @public
   */
  subjectTokenSource: SubjectTokenSourceConfiguration | undefined;

  /**
   * <p>The actor presented alongside the subject in a token exchange, the party acting on the user's behalf. Omit to send no actor token.</p>
   * @public
   */
  tokenExchangeActorConfiguration?: TokenExchangeActorConfigurationInput | undefined;

  /**
   * <p>How the provider authenticates to the authorization server when making the token exchange request. Set exactly one member. This is separate from the provider's main client, so an exchange can present a different client than the one used to obtain the subject token.</p>
   * @public
   */
  tokenExchangeRequesterConfiguration?: TokenExchangeRequesterConfigurationInput | undefined;
}

/**
 * <p>Settings for a provider that obtains credentials from an Amazon Cognito user pool. The user pool determines the endpoints, so <code>userPoolId</code> is required.</p>
 * @public
 */
export interface CognitoOAuthConfigurationInput {
  /**
   * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;

  /**
   * <p>Identifier of the Amazon Cognito user pool that issues the credentials.</p>
   * @public
   */
  userPoolId: string | undefined;

  /**
   * <p>Defaults to the call region when omitted.</p>
   * @public
   */
  cognitoRegion?: string | undefined;

  /**
   * <p>Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a token scoped to another audience while preserving that user's identity. Supply this to enable the <code>TOKEN_EXCHANGE</code> grant; omit it on update to leave the existing exchange configuration unchanged.</p>
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationInput | undefined;
}

/**
 * <p>Settings for a provider that obtains credentials from an OAuth authorization server the service has no built-in knowledge of. Because nothing can be inferred about the server, <code>oauthDiscovery</code> is required so its endpoints are either discovered or stated.</p>
 * @public
 */
export interface CustomOAuthConfigurationInput {
  /**
   * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;

  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery: OAuthDiscovery | undefined;

  /**
   * <p>Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a token scoped to another audience while preserving that user's identity. Supply this to enable the <code>TOKEN_EXCHANGE</code> grant; omit it on update to leave the existing exchange configuration unchanged.</p>
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationInput | undefined;
}

/**
 * <p>Settings for a provider that obtains credentials from GitHub. GitHub's OAuth endpoints are known to the service, so only client credentials are required.</p>
 * @public
 */
export interface GithubOAuthConfigurationInput {
  /**
   * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;
}

/**
 * <p>Settings for a provider that obtains credentials from Google. Google's OAuth endpoints are known to the service, so only client credentials are required.</p>
 * @public
 */
export interface GoogleOAuthConfigurationInput {
  /**
   * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;
}

/**
 * <p>Settings for a provider that obtains credentials from LinkedIn. LinkedIn's OAuth endpoints are known to the service, so only client credentials are required.</p>
 * @public
 */
export interface LinkedinOAuthConfigurationInput {
  /**
   * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;
}

/**
 * <p>Settings for a provider that obtains credentials from Microsoft Entra ID. Supply <code>tenantId</code> to target a specific tenant's endpoints.</p>
 * @public
 */
export interface MicrosoftOAuthConfigurationInput {
  /**
   * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;

  /**
   * <p>Entra tenant. Resolves into tenant-specific discovery endpoints.</p>
   * @public
   */
  tenantId?: string | undefined;

  /**
   * <p>Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a token scoped to another audience while preserving that user's identity. Supply this to enable the <code>TOKEN_EXCHANGE</code> grant; omit it on update to leave the existing exchange configuration unchanged.</p>
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationInput | undefined;
}

/**
 * <p>Settings for a provider that obtains credentials from Okta. The Okta organization's domain determines its endpoints, so <code>oktaDomain</code> is required.</p>
 * @public
 */
export interface OktaOAuthConfigurationInput {
  /**
   * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;

  /**
   * <p>Okta org domain (e.g. "mycompany.okta.com"). Resolves per-tenant endpoints.</p>
   * @public
   */
  oktaDomain: string | undefined;

  /**
   * <p>Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a token scoped to another audience while preserving that user's identity. Supply this to enable the <code>TOKEN_EXCHANGE</code> grant; omit it on update to leave the existing exchange configuration unchanged.</p>
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationInput | undefined;
}

/**
 * <p>Settings for a provider that obtains credentials from Salesforce. The organization's My Domain host determines its endpoints, so <code>instanceUrl</code> is required.</p>
 * @public
 */
export interface SalesforceOAuthConfigurationInput {
  /**
   * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;

  /**
   * <p>Salesforce My Domain host (e.g. "mycompany.my.salesforce.com").</p>
   * @public
   */
  instanceUrl: string | undefined;

  /**
   * <p>Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a token scoped to another audience while preserving that user's identity. Supply this to enable the <code>TOKEN_EXCHANGE</code> grant; omit it on update to leave the existing exchange configuration unchanged.</p>
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationInput | undefined;
}

/**
 * <p>Settings for a provider that obtains credentials from Slack. Slack's OAuth endpoints are known to the service, so only client credentials are required.</p>
 * @public
 */
export interface SlackOAuthConfigurationInput {
  /**
   * <p>The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;
}

/**
 * <p>Identifies the authorization server a credential provider talks to, and carries the settings that server needs. Set exactly one member; the member you choose fixes the provider's vendor, which cannot be changed afterwards. Well-known vendors resolve their own OAuth endpoints, so you supply only client credentials and any tenant-specific detail. Use <code>customConfiguration</code> for any other OAuth authorization server.</p>
 * @public
 */
export type OAuthVendorConfigurationInput =
  | OAuthVendorConfigurationInput.AtlassianConfigurationMember
  | OAuthVendorConfigurationInput.CognitoConfigurationMember
  | OAuthVendorConfigurationInput.CustomConfigurationMember
  | OAuthVendorConfigurationInput.GithubConfigurationMember
  | OAuthVendorConfigurationInput.GoogleConfigurationMember
  | OAuthVendorConfigurationInput.LinkedinConfigurationMember
  | OAuthVendorConfigurationInput.MicrosoftConfigurationMember
  | OAuthVendorConfigurationInput.OktaConfigurationMember
  | OAuthVendorConfigurationInput.SalesforceConfigurationMember
  | OAuthVendorConfigurationInput.SlackConfigurationMember
  | OAuthVendorConfigurationInput.$UnknownMember;

/**
 * @public
 */
export namespace OAuthVendorConfigurationInput {
  /**
   * <p>Configuration for GitHub.</p>
   * @public
   */
  export interface GithubConfigurationMember {
    githubConfiguration: GithubOAuthConfigurationInput;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for Google.</p>
   * @public
   */
  export interface GoogleConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration: GoogleOAuthConfigurationInput;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for an Amazon Cognito user pool.</p>
   * @public
   */
  export interface CognitoConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration: CognitoOAuthConfigurationInput;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for Microsoft Entra ID.</p>
   * @public
   */
  export interface MicrosoftConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration: MicrosoftOAuthConfigurationInput;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for Atlassian.</p>
   * @public
   */
  export interface AtlassianConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration: AtlassianOAuthConfigurationInput;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for Okta.</p>
   * @public
   */
  export interface OktaConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration: OktaOAuthConfigurationInput;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for Slack.</p>
   * @public
   */
  export interface SlackConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration: SlackOAuthConfigurationInput;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for Salesforce.</p>
   * @public
   */
  export interface SalesforceConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration: SalesforceOAuthConfigurationInput;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for LinkedIn.</p>
   * @public
   */
  export interface LinkedinConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration: LinkedinOAuthConfigurationInput;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for any other OAuth authorization server, whose endpoints you supply.</p>
   * @public
   */
  export interface CustomConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration: CustomOAuthConfigurationInput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    githubConfiguration: (value: GithubOAuthConfigurationInput) => T;
    googleConfiguration: (value: GoogleOAuthConfigurationInput) => T;
    cognitoConfiguration: (value: CognitoOAuthConfigurationInput) => T;
    microsoftConfiguration: (value: MicrosoftOAuthConfigurationInput) => T;
    atlassianConfiguration: (value: AtlassianOAuthConfigurationInput) => T;
    oktaConfiguration: (value: OktaOAuthConfigurationInput) => T;
    slackConfiguration: (value: SlackOAuthConfigurationInput) => T;
    salesforceConfiguration: (value: SalesforceOAuthConfigurationInput) => T;
    linkedinConfiguration: (value: LinkedinOAuthConfigurationInput) => T;
    customConfiguration: (value: CustomOAuthConfigurationInput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>OAuth credential provider input configuration. On create, allowedGrantTypes and vendorConfigurationInput are required (enforced by the service). On update every field is optional; omit a field to leave it unchanged, and the supplied vendor member must match the provider's existing vendor type.</p>
 * @public
 */
export interface OAuthCredentialProviderConfigurationInput {
  /**
   * <p>The grant types this provider is allowed to use. Required on create; omit on update to leave unchanged.</p>
   * @public
   */
  allowedGrantTypes?: GrantType[] | undefined;

  /**
   * <p>Vendor-specific OAuth configuration (GitHub, Google, custom, and others). Required on create; omit on update to leave unchanged.</p>
   * @public
   */
  vendorConfigurationInput?: OAuthVendorConfigurationInput | undefined;

  /**
   * <p>Return URLs this provider accepts at the end of a user consent flow. Required when allowedGrantTypes includes AUTHORIZATION_CODE.</p>
   * @public
   */
  allowedSessionBindingUrls?: string[] | undefined;

  /**
   * <p>Overrides the pool-level customer-managed KMS key. Omit to leave the current encryption configuration unchanged.</p>
   * @public
   */
  providerEncryptionConfiguration?: ProviderEncryptionConfiguration | undefined;
}

/**
 * <p>Credential provider input configuration. Exactly one member is set based on the provider type. The same shape is used for create and update: on create the service requires the type-specific fields (enforced in the business layer); on update every field is optional and an omitted field is left unchanged (partial update).</p>
 * @public
 */
export type CredentialProviderConfigurationInput =
  | CredentialProviderConfigurationInput.ApiKeyConfigurationMember
  | CredentialProviderConfigurationInput.OauthConfigurationMember
  | CredentialProviderConfigurationInput.$UnknownMember;

/**
 * @public
 */
export namespace CredentialProviderConfigurationInput {
  /**
   * <p>OAuth / OIDC configuration.</p>
   * @public
   */
  export interface OauthConfigurationMember {
    oauthConfiguration: OAuthCredentialProviderConfigurationInput;
    apiKeyConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>API key configuration.</p>
   * @public
   */
  export interface ApiKeyConfigurationMember {
    oauthConfiguration?: never;
    apiKeyConfiguration: ApiKeyCredentialProviderConfigurationInput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    oauthConfiguration?: never;
    apiKeyConfiguration?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    oauthConfiguration: (value: OAuthCredentialProviderConfigurationInput) => T;
    apiKeyConfiguration: (value: ApiKeyCredentialProviderConfigurationInput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateCredentialProviderRequest {
  /**
   * <p>Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.</p>
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * <p>The name for the credential provider. Must be unique among the providers that currently exist in the same pool. You can change it later with UpdateCredentialProvider.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>SDK-populated idempotency token for safe retries.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Type-specific input configuration. Exactly one member must be set.</p>
   * @public
   */
  providerConfigurationInput: CredentialProviderConfigurationInput | undefined;

  /**
   * <p>Tags attached to a resource, as key-value pairs. Keys are unique within a resource and are case-sensitive. Use tags to categorize resources and to control access with tag-based IAM policies.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>The actor configuration as stored.</p>
 * @public
 */
export interface TokenExchangeActorConfigurationOutput {
  /**
   * <p>What the actor token in an on-behalf-of exchange asserts. The actor token identifies the party performing the exchange, as distinct from the user it acts for.</p>
   * @public
   */
  actorTokenContent: ActorTokenContent | undefined;

  /**
   * <p>OAuth scopes to request. The authorization server decides which of them it grants, so the issued token may carry fewer.</p>
   * @public
   */
  actorTokenScopes?: string[] | undefined;
}

/**
 * <p>The exchange request's client authentication as stored, with any client secret reported as a Secrets Manager ARN rather than a value.</p>
 * @public
 */
export type TokenExchangeRequesterConfigurationOutput =
  | TokenExchangeRequesterConfigurationOutput.NoClientMember
  | TokenExchangeRequesterConfigurationOutput.RequesterClientAuthenticationConfigurationMember
  | TokenExchangeRequesterConfigurationOutput.$UnknownMember;

/**
 * @public
 */
export namespace TokenExchangeRequesterConfigurationOutput {
  /**
   * <p>The client credentials used to authenticate the exchange request.</p>
   * @public
   */
  export interface RequesterClientAuthenticationConfigurationMember {
    requesterClientAuthenticationConfiguration: ClientAuthenticationConfigurationOutput;
    noClient?: never;
    $unknown?: never;
  }

  /**
   * <p>No client credentials are sent on the exchange request. Takes no parameters.</p>
   * @public
   */
  export interface NoClientMember {
    requesterClientAuthenticationConfiguration?: never;
    noClient: Unit;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    requesterClientAuthenticationConfiguration?: never;
    noClient?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    requesterClientAuthenticationConfiguration: (value: ClientAuthenticationConfigurationOutput) => T;
    noClient: (value: Unit) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than values. Present only when the provider is configured for token exchange.</p>
 * @public
 */
export interface OnBehalfOfTokenExchangeConfigurationOutput {
  /**
   * <p>Where an on-behalf-of token exchange gets the subject token. The token identifying the user the exchanged token will represent. Set exactly one member.</p>
   * @public
   */
  subjectTokenSource: SubjectTokenSourceConfiguration | undefined;

  /**
   * <p>The actor presented alongside the subject in a token exchange, the party acting on the user's behalf. Omit to send no actor token.</p>
   * @public
   */
  tokenExchangeActorConfiguration?: TokenExchangeActorConfigurationOutput | undefined;

  /**
   * <p>How the provider authenticates to the authorization server when making the token exchange request. Set exactly one member. This is separate from the provider's main client, so an exchange can present a different client than the one used to obtain the subject token.</p>
   * @public
   */
  tokenExchangeRequesterConfiguration?: TokenExchangeRequesterConfigurationOutput | undefined;
}

/**
 * <p>An Amazon Cognito provider's stored configuration.</p>
 * @public
 */
export interface CognitoOAuthConfigurationOutput {
  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;

  /**
   * <p>The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than values. Present only when the provider is configured for token exchange.</p>
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationOutput | undefined;
}

/**
 * <p>The stored configuration of a provider for any other OAuth authorization server.</p>
 * @public
 */
export interface CustomOAuthConfigurationOutput {
  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;

  /**
   * <p>The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than values. Present only when the provider is configured for token exchange.</p>
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationOutput | undefined;
}

/**
 * <p>A GitHub provider's stored configuration.</p>
 * @public
 */
export interface GithubOAuthConfigurationOutput {
  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;
}

/**
 * <p>A Google provider's stored configuration.</p>
 * @public
 */
export interface GoogleOAuthConfigurationOutput {
  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;
}

/**
 * <p>A LinkedIn provider's stored configuration.</p>
 * @public
 */
export interface LinkedinOAuthConfigurationOutput {
  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;
}

/**
 * <p>A Microsoft Entra ID provider's stored configuration.</p>
 * @public
 */
export interface MicrosoftOAuthConfigurationOutput {
  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;

  /**
   * <p>The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than values. Present only when the provider is configured for token exchange.</p>
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationOutput | undefined;
}

/**
 * <p>An Okta provider's stored configuration.</p>
 * @public
 */
export interface OktaOAuthConfigurationOutput {
  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;

  /**
   * <p>The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than values. Present only when the provider is configured for token exchange.</p>
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationOutput | undefined;
}

/**
 * <p>A Salesforce provider's stored configuration.</p>
 * @public
 */
export interface SalesforceOAuthConfigurationOutput {
  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;

  /**
   * <p>The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than values. Present only when the provider is configured for token exchange.</p>
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationOutput | undefined;
}

/**
 * <p>A Slack provider's stored configuration.</p>
 * @public
 */
export interface SlackOAuthConfigurationOutput {
  /**
   * <p>How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.</p>
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * <p>The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets Manager ARN, never as a value.</p>
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;
}

/**
 * <p>A provider's vendor configuration as stored. The member that is set matches the provider's vendor, which is fixed at creation. Each member reports the OAuth endpoints the service resolved, and reports client secrets as Secrets Manager ARNs rather than values.</p>
 * @public
 */
export type OAuthVendorConfigurationOutput =
  | OAuthVendorConfigurationOutput.AtlassianConfigurationMember
  | OAuthVendorConfigurationOutput.CognitoConfigurationMember
  | OAuthVendorConfigurationOutput.CustomConfigurationMember
  | OAuthVendorConfigurationOutput.GithubConfigurationMember
  | OAuthVendorConfigurationOutput.GoogleConfigurationMember
  | OAuthVendorConfigurationOutput.LinkedinConfigurationMember
  | OAuthVendorConfigurationOutput.MicrosoftConfigurationMember
  | OAuthVendorConfigurationOutput.OktaConfigurationMember
  | OAuthVendorConfigurationOutput.SalesforceConfigurationMember
  | OAuthVendorConfigurationOutput.SlackConfigurationMember
  | OAuthVendorConfigurationOutput.$UnknownMember;

/**
 * @public
 */
export namespace OAuthVendorConfigurationOutput {
  /**
   * <p>Configuration of a GitHub provider.</p>
   * @public
   */
  export interface GithubConfigurationMember {
    githubConfiguration: GithubOAuthConfigurationOutput;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration of a Google provider.</p>
   * @public
   */
  export interface GoogleConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration: GoogleOAuthConfigurationOutput;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration of an Amazon Cognito provider.</p>
   * @public
   */
  export interface CognitoConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration: CognitoOAuthConfigurationOutput;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration of a Microsoft Entra ID provider.</p>
   * @public
   */
  export interface MicrosoftConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration: MicrosoftOAuthConfigurationOutput;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration of an Atlassian provider.</p>
   * @public
   */
  export interface AtlassianConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration: AtlassianOAuthConfigurationOutput;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration of an Okta provider.</p>
   * @public
   */
  export interface OktaConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration: OktaOAuthConfigurationOutput;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration of a Slack provider.</p>
   * @public
   */
  export interface SlackConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration: SlackOAuthConfigurationOutput;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration of a Salesforce provider.</p>
   * @public
   */
  export interface SalesforceConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration: SalesforceOAuthConfigurationOutput;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration of a LinkedIn provider.</p>
   * @public
   */
  export interface LinkedinConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration: LinkedinOAuthConfigurationOutput;
    customConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration of a provider for any other OAuth authorization server.</p>
   * @public
   */
  export interface CustomConfigurationMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration: CustomOAuthConfigurationOutput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    githubConfiguration?: never;
    googleConfiguration?: never;
    cognitoConfiguration?: never;
    microsoftConfiguration?: never;
    atlassianConfiguration?: never;
    oktaConfiguration?: never;
    slackConfiguration?: never;
    salesforceConfiguration?: never;
    linkedinConfiguration?: never;
    customConfiguration?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    githubConfiguration: (value: GithubOAuthConfigurationOutput) => T;
    googleConfiguration: (value: GoogleOAuthConfigurationOutput) => T;
    cognitoConfiguration: (value: CognitoOAuthConfigurationOutput) => T;
    microsoftConfiguration: (value: MicrosoftOAuthConfigurationOutput) => T;
    atlassianConfiguration: (value: AtlassianOAuthConfigurationOutput) => T;
    oktaConfiguration: (value: OktaOAuthConfigurationOutput) => T;
    slackConfiguration: (value: SlackOAuthConfigurationOutput) => T;
    salesforceConfiguration: (value: SalesforceOAuthConfigurationOutput) => T;
    linkedinConfiguration: (value: LinkedinOAuthConfigurationOutput) => T;
    customConfiguration: (value: CustomOAuthConfigurationOutput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Resolved OAuth configuration with redacted client authentication details.</p>
 * @public
 */
export interface OAuthCredentialProviderConfigurationOutput {
  /**
   * <p>The grant types this credential provider is allowed to use. A token request naming a grant that is not in this list is rejected.</p>
   * @public
   */
  allowedGrantTypes: GrantType[] | undefined;

  /**
   * <p>Resolved discovery and redacted client authentication details.</p>
   * @public
   */
  vendorConfigurationOutput?: OAuthVendorConfigurationOutput | undefined;

  /**
   * <p>How cached tokens are encrypted at rest. Set exactly one member: a customer-managed configuration must name a KMS key, and a service-managed configuration takes no parameters.</p>
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * <p>Whether encryptionConfiguration comes from the pool or the provider override.</p>
   * @public
   */
  encryptionSource?: EncryptionSource | undefined;

  /**
   * <p>Amazon Resource Name of the IAM Identity Center application created for a pool. Service-generated and read-only. It is created when an Identity Center instance is associated with the pool and deleted when the association is removed. Because the application belongs to the pool, every credential provider in that pool reports the same value.</p>
   * @public
   */
  identityCenterApplicationArn?: string | undefined;

  /**
   * <p>Amazon Resource Name of the IAM Identity Center instance to associate with a pool. The instance must already exist and be in the same Region as the pool.</p>
   * @public
   */
  idcInstanceArn?: string | undefined;

  /**
   * <p>The return URLs this provider accepts at the end of a user consent flow, as configured at creation. Present only when the provider allows the AUTHORIZATION_CODE grant.</p>
   * @public
   */
  allowedSessionBindingUrls?: string[] | undefined;

  /**
   * <p>Redirect URIs to register with the authorization server as allowed callbacks for this provider. These are the URLs the authorization server redirects a user to after they complete the authorization flow. Present only when the provider allows the AUTHORIZATION_CODE grant.</p>
   * @public
   */
  callbackUrls?: string[] | undefined;
}

/**
 * <p>Type-specific output configuration. The member that is set matches the provider type.</p>
 * @public
 */
export type CredentialProviderConfigurationOutput =
  | CredentialProviderConfigurationOutput.ApiKeyConfigurationMember
  | CredentialProviderConfigurationOutput.OauthConfigurationMember
  | CredentialProviderConfigurationOutput.$UnknownMember;

/**
 * @public
 */
export namespace CredentialProviderConfigurationOutput {
  /**
   * <p>Configuration of an OAuth credential provider.</p>
   * @public
   */
  export interface OauthConfigurationMember {
    oauthConfiguration: OAuthCredentialProviderConfigurationOutput;
    apiKeyConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration of an API key credential provider, with the key reported as a Secrets Manager ARN rather than a value.</p>
   * @public
   */
  export interface ApiKeyConfigurationMember {
    oauthConfiguration?: never;
    apiKeyConfiguration: ApiKeyCredentialProviderConfigurationOutput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    oauthConfiguration?: never;
    apiKeyConfiguration?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    oauthConfiguration: (value: OAuthCredentialProviderConfigurationOutput) => T;
    apiKeyConfiguration: (value: ApiKeyCredentialProviderConfigurationOutput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateCredentialProviderResponse {
  /**
   * <p>Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a credential provider identifier.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider. Opaque and stable for the life of the provider, and unique within its parent pool. Accepted anywhere an operation takes a provider identifier, in place of the provider's ARN.</p>
   * @public
   */
  credentialProviderId: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.</p>
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * <p>The name of a credential provider. Must be unique among the providers that currently exist in the same pool, and can be changed after creation with UpdateCredentialProvider. A deleted provider's name becomes available for reuse.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The kind of credential a provider obtains and the configuration it requires. Fixed when the provider is created and cannot be changed by a later update. New values may be added over time.</p>
   * @public
   */
  providerType: ProviderType | undefined;

  /**
   * <p>Lifecycle status of a credential provider. Create, update, and delete are asynchronous: the operation returns immediately with a transitional status, and the provider reaches <code>READY</code> or <code>FAILED</code> on its own. Poll <code>GetCredentialProvider</code> to observe the transition. New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.</p>
   * @public
   */
  status: ProviderStatus | undefined;

  /**
   * <p>Type-specific resolved configuration with redacted secrets.</p>
   * @public
   */
  providerConfiguration?: CredentialProviderConfigurationOutput | undefined;

  /**
   * <p>Explains why a resource is in a non-terminal status (e.g., FAILED, DELETING).</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>When the credential provider was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>When the credential provider was last modified. Equal to <code>createdAt</code> until the first successful update.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Tags attached to a resource, as key-value pairs. Keys are unique within a resource and are case-sensitive. Use tags to categorize resources and to control access with tag-based IAM policies.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DeleteCredentialProviderRequest {
  /**
   * <p>Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.</p>
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * <p>Identifies a credential provider. Accepts either the provider's ARN or its service-generated ID; both refer to the same provider.</p>
   * @public
   */
  credentialProviderIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteCredentialProviderResponse {
  /**
   * <p>Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a credential provider identifier.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider. Opaque and stable for the life of the provider, and unique within its parent pool. Accepted anywhere an operation takes a provider identifier, in place of the provider's ARN.</p>
   * @public
   */
  credentialProviderId: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.</p>
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * <p>The kind of credential a provider obtains and the configuration it requires. Fixed when the provider is created and cannot be changed by a later update. New values may be added over time.</p>
   * @public
   */
  providerType: ProviderType | undefined;

  /**
   * <p>The provider transitions to DELETING while asynchronous cleanup completes.</p>
   * @public
   */
  status: ProviderStatus | undefined;
}

/**
 * @public
 */
export interface GetCredentialProviderRequest {
  /**
   * <p>Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.</p>
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * <p>Identifies a credential provider. Accepts either the provider's ARN or its service-generated ID; both refer to the same provider.</p>
   * @public
   */
  credentialProviderIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetCredentialProviderResponse {
  /**
   * <p>Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a credential provider identifier.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider. Opaque and stable for the life of the provider, and unique within its parent pool. Accepted anywhere an operation takes a provider identifier, in place of the provider's ARN.</p>
   * @public
   */
  credentialProviderId: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.</p>
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * <p>The name of a credential provider. Must be unique among the providers that currently exist in the same pool, and can be changed after creation with UpdateCredentialProvider. A deleted provider's name becomes available for reuse.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The kind of credential a provider obtains and the configuration it requires. Fixed when the provider is created and cannot be changed by a later update. New values may be added over time.</p>
   * @public
   */
  providerType: ProviderType | undefined;

  /**
   * <p>Lifecycle status of a credential provider. Create, update, and delete are asynchronous: the operation returns immediately with a transitional status, and the provider reaches <code>READY</code> or <code>FAILED</code> on its own. Poll <code>GetCredentialProvider</code> to observe the transition. New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.</p>
   * @public
   */
  status: ProviderStatus | undefined;

  /**
   * <p>Type-specific configuration. The member that is set matches providerType.</p>
   * @public
   */
  providerConfiguration?: CredentialProviderConfigurationOutput | undefined;

  /**
   * <p>Explains why a resource is in a non-terminal status (e.g., FAILED, DELETING).</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>When the credential provider was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>When the credential provider was last modified. Equal to <code>createdAt</code> until the first successful update.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCredentialProvidersRequest {
  /**
   * <p>Parent pool identifier. Accepts an ARN or service-generated ID.</p>
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * <p>Return only providers whose name contains this substring. Matching is case-sensitive. Omit to return providers of any name.</p>
   * @public
   */
  nameContains?: string | undefined;

  /**
   * <p>Provider types to include. When omitted, all provider types are returned.</p>
   * @public
   */
  providerTypes?: ProviderType[] | undefined;

  /**
   * <p>The maximum number of providers to return in one page. The service might return fewer than the number you request even when more results are available, so check <code>nextToken</code> on every response rather than inferring from the number of items returned.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Continues a previous <code>ListCredentialProviders</code> call. Set it to the <code>nextToken</code> the previous response returned, passed back unchanged. Valid only when you received a <code>nextToken</code>; there is no dedicated error for a token that is invalid or no longer current, so one is rejected as <code>ValidationException</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary of a credential provider as returned by ListCredentialProviders. Omits the provider's type-specific configuration; call GetCredentialProvider for a single provider's full detail.</p>
 * @public
 */
export interface CredentialProviderSummary {
  /**
   * <p>Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a credential provider identifier.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider. Opaque and stable for the life of the provider, and unique within its parent pool. Accepted anywhere an operation takes a provider identifier, in place of the provider's ARN.</p>
   * @public
   */
  credentialProviderId: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.</p>
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * <p>The name of a credential provider. Must be unique among the providers that currently exist in the same pool, and can be changed after creation with UpdateCredentialProvider. A deleted provider's name becomes available for reuse.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The kind of credential a provider obtains and the configuration it requires. Fixed when the provider is created and cannot be changed by a later update. New values may be added over time.</p>
   * @public
   */
  providerType: ProviderType | undefined;

  /**
   * <p>Lifecycle status of a credential provider. Create, update, and delete are asynchronous: the operation returns immediately with a transitional status, and the provider reaches <code>READY</code> or <code>FAILED</code> on its own. Poll <code>GetCredentialProvider</code> to observe the transition. New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.</p>
   * @public
   */
  status: ProviderStatus | undefined;

  /**
   * <p>Explains why a resource is in a non-terminal status (e.g., FAILED, DELETING).</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>When the credential provider was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>When the credential provider was last modified. Equal to <code>createdAt</code> until the first successful update.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCredentialProvidersResponse {
  /**
   * <p>A page of credential providers, each a summary that omits the provider's type-specific configuration. Empty when the pool contains no providers, or none that match the requested filters.</p>
   * @public
   */
  items: CredentialProviderSummary[] | undefined;

  /**
   * <p>Present when more results are available than this response contains; absent on the last page. Call <code>ListCredentialProviders</code> again with this value to get the next page, and repeat until a response comes back without a <code>nextToken</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateCredentialProviderRequest {
  /**
   * <p>Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.</p>
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * <p>Identifies a credential provider. Accepts either the provider's ARN or its service-generated ID; both refer to the same provider.</p>
   * @public
   */
  credentialProviderIdentifier: string | undefined;

  /**
   * <p>Rename the provider. If provided, MUST be unique within the pool; omitting leaves the name unchanged.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Type-specific fields to update. Omit to change only the name; within that member, omit any field to leave it unchanged. The member must match the provider's existing type.</p>
   * @public
   */
  providerConfigurationInput?: CredentialProviderConfigurationInput | undefined;
}

/**
 * @public
 */
export interface UpdateCredentialProviderResponse {
  /**
   * <p>Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a credential provider identifier.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider. Opaque and stable for the life of the provider, and unique within its parent pool. Accepted anywhere an operation takes a provider identifier, in place of the provider's ARN.</p>
   * @public
   */
  credentialProviderId: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.</p>
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * <p>The name of a credential provider. Must be unique among the providers that currently exist in the same pool, and can be changed after creation with UpdateCredentialProvider. A deleted provider's name becomes available for reuse.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The kind of credential a provider obtains and the configuration it requires. Fixed when the provider is created and cannot be changed by a later update. New values may be added over time.</p>
   * @public
   */
  providerType: ProviderType | undefined;

  /**
   * <p>Lifecycle status of a credential provider. Create, update, and delete are asynchronous: the operation returns immediately with a transitional status, and the provider reaches <code>READY</code> or <code>FAILED</code> on its own. Poll <code>GetCredentialProvider</code> to observe the transition. New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.</p>
   * @public
   */
  status: ProviderStatus | undefined;

  /**
   * <p>Type-specific output configuration. The member that is set matches the provider type.</p>
   * @public
   */
  providerConfiguration?: CredentialProviderConfigurationOutput | undefined;

  /**
   * <p>Explains why a resource is in a non-terminal status (e.g., FAILED, DELETING).</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>When the credential provider was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>When the credential provider was last modified. Equal to <code>createdAt</code> until the first successful update.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface DeleteCredentialProviderPoolRequest {
  /**
   * <p>Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.</p>
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteCredentialProviderPoolResponse {
  /**
   * <p>Amazon Resource Name of a credential provider pool. Service-generated and stable for the life of the pool. Use it in IAM policies and anywhere an operation accepts a pool identifier.</p>
   * @public
   */
  credentialProviderPoolArn: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.</p>
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * <p>Delete is asynchronous; the pool transitions to DELETING.</p>
   * @public
   */
  status: Status | undefined;
}

/**
 * @public
 */
export interface GetCredentialProviderPoolRequest {
  /**
   * <p>Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.</p>
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetCredentialProviderPoolResponse {
  /**
   * <p>Amazon Resource Name of a credential provider pool. Service-generated and stable for the life of the pool. Use it in IAM policies and anywhere an operation accepts a pool identifier.</p>
   * @public
   */
  credentialProviderPoolArn: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.</p>
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * <p>The name of a credential provider pool. Must be unique among the pools that currently exist in your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted pool's name becomes available for reuse.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Lifecycle status of a resource. Create, update, and delete are asynchronous: the operation returns immediately with a transitional status, and the resource reaches <code>READY</code> or <code>FAILED</code> on its own. Poll with the matching <code>Get</code> operation to observe the transition. New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.</p>
   * @public
   */
  status: Status | undefined;

  /**
   * <p>How cached tokens are encrypted at rest for the providers in this pool. Omit to encrypt with a service-owned key. Each provider in the pool uses this configuration unless it overrides it with a customer managed key of its own.</p>
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * <p>Links a credential provider pool to an IAM Identity Center instance, so that providers in the pool can issue credentials for the identity in the caller's Identity Center session. A pool can be associated with at most one instance. Associating an instance creates an Identity Center application that the pool owns; every provider in the pool reports that same application.</p>
   * @public
   */
  identityCenterConfiguration?: IdentityCenterConfiguration | undefined;

  /**
   * <p>Amazon Resource Name of the IAM Identity Center application created for a pool. Service-generated and read-only. It is created when an Identity Center instance is associated with the pool and deleted when the association is removed. Because the application belongs to the pool, every credential provider in that pool reports the same value.</p>
   * @public
   */
  identityCenterApplicationArn?: string | undefined;

  /**
   * <p>Present when status = FAILED.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>When the pool was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>When the pool was last modified. Equal to <code>createdAt</code> until the first successful update.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCredentialProviderPoolsRequest {
  /**
   * <p>Return only pools whose name contains this substring. Matching is case-sensitive. Omit to return pools of any name.</p>
   * @public
   */
  nameContains?: string | undefined;

  /**
   * <p>Continues a previous <code>ListCredentialProviderPools</code> call. Set it to the <code>nextToken</code> the previous response returned, passed back unchanged. Valid only when you received a <code>nextToken</code>; there is no dedicated error for a token that is invalid or no longer current, so one is rejected as <code>ValidationException</code>.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of pools to return in one page. The service might return fewer than the number you request even when more results are available, so check <code>nextToken</code> on every response rather than inferring from the number of items returned.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Summary of a credential provider pool as returned by ListCredentialProviderPools. Omits the pool's encryption and IAM Identity Center configuration; call GetCredentialProviderPool for a single pool's full detail.</p>
 * @public
 */
export interface CredentialProviderPoolSummary {
  /**
   * <p>Amazon Resource Name of a credential provider pool. Service-generated and stable for the life of the pool. Use it in IAM policies and anywhere an operation accepts a pool identifier.</p>
   * @public
   */
  credentialProviderPoolArn: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.</p>
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * <p>The name of a credential provider pool. Must be unique among the pools that currently exist in your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted pool's name becomes available for reuse.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Lifecycle status of a resource. Create, update, and delete are asynchronous: the operation returns immediately with a transitional status, and the resource reaches <code>READY</code> or <code>FAILED</code> on its own. Poll with the matching <code>Get</code> operation to observe the transition. New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.</p>
   * @public
   */
  status: Status | undefined;

  /**
   * <p>When the pool was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>When the pool was last modified. Equal to <code>createdAt</code> until the first successful update.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCredentialProviderPoolsResponse {
  /**
   * <p>A page of credential provider pools, each a summary that omits the pool's encryption and IAM Identity Center configuration. Empty when the account has no pools, or none that match the requested filter.</p>
   * @public
   */
  items: CredentialProviderPoolSummary[] | undefined;

  /**
   * <p>Present when more results are available than this response contains; absent on the last page. Call <code>ListCredentialProviderPools</code> again with this value to get the next page, and repeat until a response comes back without a <code>nextToken</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Union describing the Identity Center action to take during UpdateCredentialProviderPool. Omit the field entirely to preserve the existing binding (no-op).</p>
 * @public
 */
export type IdentityCenterUpdate =
  | IdentityCenterUpdate.AssociateMember
  | IdentityCenterUpdate.DisassociateMember
  | IdentityCenterUpdate.$UnknownMember;

/**
 * @public
 */
export namespace IdentityCenterUpdate {
  /**
   * <p>Associate Identity Center with the pool using the provided configuration.</p>
   * @public
   */
  export interface AssociateMember {
    associate: IdentityCenterConfiguration;
    disassociate?: never;
    $unknown?: never;
  }

  /**
   * <p>Disassociate Identity Center from the pool. The existing application is deleted.</p>
   * @public
   */
  export interface DisassociateMember {
    associate?: never;
    disassociate: Unit;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    associate?: never;
    disassociate?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    associate: (value: IdentityCenterConfiguration) => T;
    disassociate: (value: Unit) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface UpdateCredentialProviderPoolRequest {
  /**
   * <p>Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.</p>
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * <p>Rename the pool. If provided, MUST be unique within the account; omitting leaves the name unchanged.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Changes how cached tokens are encrypted at rest for the providers in this pool. Use it to move between a customer managed key and a service-owned key, or to point at a different customer managed key. Omit to leave the current configuration unchanged. Providers that override the pool with a key of their own are unaffected.</p>
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * <p>Identity Center update action. Omit to preserve existing binding.</p>
   * @public
   */
  identityCenterUpdate?: IdentityCenterUpdate | undefined;
}

/**
 * @public
 */
export interface UpdateCredentialProviderPoolResponse {
  /**
   * <p>Amazon Resource Name of a credential provider pool. Service-generated and stable for the life of the pool. Use it in IAM policies and anywhere an operation accepts a pool identifier.</p>
   * @public
   */
  credentialProviderPoolArn: string | undefined;

  /**
   * <p>Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.</p>
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * <p>The name of a credential provider pool. Must be unique among the pools that currently exist in your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted pool's name becomes available for reuse.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Lifecycle status of a resource. Create, update, and delete are asynchronous: the operation returns immediately with a transitional status, and the resource reaches <code>READY</code> or <code>FAILED</code> on its own. Poll with the matching <code>Get</code> operation to observe the transition. New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.</p>
   * @public
   */
  status: Status | undefined;

  /**
   * <p>How cached tokens are encrypted at rest. Set exactly one member: a customer-managed configuration must name a KMS key, and a service-managed configuration takes no parameters.</p>
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * <p>Links a credential provider pool to an IAM Identity Center instance, so that providers in the pool can issue credentials for the identity in the caller's Identity Center session. A pool can be associated with at most one instance. Associating an instance creates an Identity Center application that the pool owns; every provider in the pool reports that same application.</p>
   * @public
   */
  identityCenterConfiguration?: IdentityCenterConfiguration | undefined;

  /**
   * <p>Amazon Resource Name of the IAM Identity Center application created for a pool. Service-generated and read-only. It is created when an Identity Center instance is associated with the pool and deleted when the association is removed. Because the application belongs to the pool, every credential provider in that pool reports the same value.</p>
   * @public
   */
  identityCenterApplicationArn?: string | undefined;

  /**
   * <p>When the pool was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>When the pool was last modified. Equal to <code>createdAt</code> until the first successful update.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>Amazon Resource Name of a taggable resource, either a credential provider pool or a credential provider within a pool.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>Tags attached to a resource, as key-value pairs. Keys are unique within a resource and are case-sensitive. Use tags to categorize resources and to control access with tag-based IAM policies.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>Amazon Resource Name of a taggable resource, either a credential provider pool or a credential provider within a pool.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>Tags attached to a resource, as key-value pairs. Keys are unique within a resource and are case-sensitive. Use tags to categorize resources and to control access with tag-based IAM policies.</p>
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
   * <p>Amazon Resource Name of a taggable resource, either a credential provider pool or a credential provider within a pool.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>A list of tag keys. Keys that are not present on the resource are ignored.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
