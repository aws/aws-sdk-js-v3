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
 * A reference to a credential held in a Secrets Manager secret that you own and manage. Use this instead of supplying the credential
 * directly, so the value stays in your own secret.
 *
 * @public
 */
export interface SecretReference {
  /**
   * Name or Amazon Resource Name of a secret in AWS Secrets Manager that you own. The secret must be in the same Region as the resource
   * that references it, and its resource policy must allow this service to read it.
   *
   * @public
   */
  secretId: string | undefined;

  /**
   * Key to read from the secret's JSON payload. The secret value must be a JSON object, and this key must be present in it; the value
   * stored under the key is used as the credential.
   *
   * @public
   */
  jsonKey: string | undefined;
}

/**
 * How the provider's API key is supplied. Set exactly one member: give the key value and let the service store it in a secret it owns, or
 * point at an AWS Secrets Manager secret you already own. Either way, reads return only the ARN of the secret, never the key.
 *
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
   * The API key value. The service stores it in an AWS Secrets Manager secret that the service owns. Write-only: reads return only the ARN
   * of the secret holding it.
   *
   * @public
   */
  export interface ApiKeyMember {
    apiKey: string;
    apiKeySecretReference?: never;
    $unknown?: never;
  }

  /**
   * An AWS Secrets Manager secret you own that holds the API key. The service reads the key from your secret rather than storing a copy of
   * its own.
   *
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
 * API key credential provider input configuration. On create, apiKeySecretInput is required (enforced by the service); on update it is
 * optional and omitting it leaves the stored secret unchanged.
 *
 * @public
 */
export interface ApiKeyCredentialProviderConfigurationInput {
  /**
   * API key material: a raw managed key or an external secret reference.
   *
   * @public
   */
  apiKeySecretInput?: ApiKeySecretInput | undefined;
}

/**
 * Where the provider's API key is stored. Reports the ARN of the AWS Secrets Manager secret holding it and whether that secret is
 * service-owned or yours, never the key itself.
 *
 * @public
 */
export interface ApiKeySecretOutput {
  /**
   * The Amazon Resource Name (ARN) of the AWS Secrets Manager secret holding the API key. Returned instead of the key itself, so reads
   * never expose the value.
   *
   * @public
   */
  apiKeySecretArn: string | undefined;

  /**
   * Whether the secret holding the API key is one the service created and owns (MANAGED), or one you own in AWS Secrets Manager that the
   * service reads (EXTERNAL).
   *
   * @public
   */
  apiKeySecretSource: SecretSource | undefined;

  /**
   * The key read from the secret's JSON payload to obtain the API key. Present only when the secret is one you own and holds a JSON object.
   *
   * @public
   */
  apiKeySecretJsonKey?: string | undefined;
}

/**
 * Redacted API key configuration.
 *
 * @public
 */
export interface ApiKeyCredentialProviderConfigurationOutput {
  /**
   * Secret pointer and source; never the API key value.
   *
   * @public
   */
  apiKeySecretOutput?: ApiKeySecretOutput | undefined;
}

/**
 * How the provider's OAuth client secret is supplied. Set exactly one member: give the secret value and let the service store it, or
 * point at a Secrets Manager secret you already own. Either way, reads return only the ARN of the secret, never the value.
 *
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
   * The client secret value. The service stores it in a Secrets Manager secret that it owns.
   *
   * @public
   */
  export interface ClientSecretMember {
    clientSecret: string;
    clientSecretReference?: never;
    $unknown?: never;
  }

  /**
   * A Secrets Manager secret you own that holds the client secret.
   *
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
 * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
 * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
 *
 * @public
 */
export interface ClientAuthenticationConfigurationInput {
  /**
   * How the client authenticates to its authorization server. Optional: when omitted, the service defaults to CLIENT_SECRET_BASIC.
   * CLIENT_SECRET_BASIC and CLIENT_SECRET_POST both require a clientSecret; NONE is a public client that sends no secret.
   *
   * @public
   */
  clientAuthenticationMethod?: ClientAuthenticationMethod | undefined;

  /**
   * OAuth client identifier registered with the authorization server.
   *
   * @public
   */
  clientId: string | undefined;

  /**
   * The client secret, supplied either as a value for the service to store or as a reference to a secret you own. Required when
   * clientAuthenticationMethod is CLIENT_SECRET_BASIC or CLIENT_SECRET_POST, and must be omitted when it is NONE.
   *
   * @public
   */
  clientSecret?: ClientSecretInput | undefined;
}

/**
 * Settings for a provider that obtains credentials from Atlassian. Atlassian's OAuth endpoints are known to the service, so only client
 * credentials are required.
 *
 * @public
 */
export interface AtlassianOAuthConfigurationInput {
  /**
   * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
   * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;
}

/**
 * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
 * Manager ARN, never as a value.
 *
 * @public
 */
export interface ClientAuthenticationConfigurationOutput {
  /**
   * How a credential provider authenticates itself to its authorization server on token requests. The authorization server decides which
   * methods it accepts, so choose the one it is configured for.
   *
   * @public
   */
  clientAuthenticationMethod?: ClientAuthenticationMethod | undefined;

  /**
   * OAuth client identifier registered with the authorization server.
   *
   * @public
   */
  clientId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AWS Secrets Manager secret holding the client secret. Present when clientAuthenticationMethod is
   * CLIENT_SECRET_BASIC or CLIENT_SECRET_POST; absent for a public client authenticating with NONE.
   *
   * @public
   */
  clientSecretArn?: string | undefined;

  /**
   * Key to read from the secret's JSON payload. The secret value must be a JSON object, and this key must be present in it; the value
   * stored under the key is used as the credential.
   *
   * @public
   */
  clientSecretJsonKey?: string | undefined;

  /**
   * Whether the client secret is held in a secret the service owns or in one you own.
   *
   * @public
   */
  clientSecretSource?: ClientSecretSource | undefined;
}

/**
 * An authorization server's OAuth endpoints, stated explicitly rather than discovered. Use this when the authorization server publishes
 * no discovery document, or when you want to pin the endpoints instead of resolving them.
 *
 * @public
 */
export interface AuthorizationServerMetadata {
  /**
   * Identifier the authorization server uses for itself, as it appears in the tokens it issues.
   *
   * @public
   */
  issuer: string | undefined;

  /**
   * An HTTPS URL identifying or exposed by an authorization server, its issuer identifier, its authorization endpoint, or its token
   * endpoint.
   *
   * @public
   */
  tokenEndpoint: string | undefined;

  /**
   * Where the end user is sent to grant consent. Required in practice for a provider using AUTHORIZATION_CODE, which has no other source
   * for it; a provider that resolves its endpoints from discoveryUrl instead takes it from the discovery document. Optional so the grants
   * that never redirect a browser need not supply one.
   *
   * @public
   */
  authorizationEndpoint?: string | undefined;
}

/**
 * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
 * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
 *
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
   * URL of the authorization server's discovery document. The service fetches it and resolves the endpoints from it.
   *
   * @public
   */
  export interface DiscoveryUrlMember {
    discoveryUrl: string;
    authorizationServerMetadata?: never;
    $unknown?: never;
  }

  /**
   * The authorization server's endpoints, supplied explicitly instead of discovered.
   *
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
 * An Atlassian provider's stored configuration.
 *
 * @public
 */
export interface AtlassianOAuthConfigurationOutput {
  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
   * Manager ARN, never as a value.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;
}

/**
 * Encryption with a KMS key that you own and manage, rather than one owned by the service.
 *
 * @public
 */
export interface CustomerManagedEncryption {
  /**
   * Identifier of the customer-managed KMS key used to encrypt cached tokens. Accepts a key ARN (`...:key/<id>`), an alias ARN
   * (`...:alias/<name>`), or a bare alias name (`alias/<name>`). Any alias is dereferenced to its underlying key ARN via `kms:DescribeKey`
   * at create/update time, and only the resolved key ARN is persisted and returned, a KMS alias is a mutable pointer, so pinning the key
   * ARN keeps the configuration stable. A bare alias name resolves in the caller's own account and Region; to reference a key in a
   * different account (cross-account), supply a full key ARN or alias ARN so the account is explicit.
   *
   * @public
   */
  kmsKeyIdentifier: string | undefined;
}

/**
 * @public
 */
export interface Unit {}

/**
 * How cached tokens are encrypted at rest. Set exactly one member: a customer-managed configuration must name a KMS key, and a
 * service-managed configuration takes no parameters.
 *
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
   * Encrypt with a customer managed KMS key that you own.
   *
   * @public
   */
  export interface CustomerManagedMember {
    customerManaged: CustomerManagedEncryption;
    serviceManaged?: never;
    $unknown?: never;
  }

  /**
   * Encrypt with a service-owned, AWS-managed key. Carries no parameters.
   *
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
 * Links a credential provider pool to an IAM Identity Center instance, so that providers in the pool can issue credentials for the
 * identity in the caller's Identity Center session. A pool can be associated with at most one instance. Associating an instance creates
 * an Identity Center application that the pool owns; every provider in the pool reports that same application.
 *
 * @public
 */
export interface IdentityCenterConfiguration {
  /**
   * Amazon Resource Name of the IAM Identity Center instance to associate with a pool. The instance must already exist and be in the same
   * Region as the pool.
   *
   * @public
   */
  idcInstanceArn: string | undefined;
}

/**
 * @public
 */
export interface CreateCredentialProviderPoolRequest {
  /**
   * The name for the credential provider pool. Must be unique among the pools that currently exist in your account. You can change it later
   * with UpdateCredentialProviderPool.
   *
   * @public
   */
  name: string | undefined;

  /**
   * SDK auto-populates; enables safe retries.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * How cached tokens are encrypted at rest for the providers in this pool. Omit to encrypt with a service-owned key. Each provider in the
   * pool uses this configuration unless it overrides it with a customer managed key of its own.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Links a credential provider pool to an IAM Identity Center instance, so that providers in the pool can issue credentials for the
   * identity in the caller's Identity Center session. A pool can be associated with at most one instance. Associating an instance creates
   * an Identity Center application that the pool owns; every provider in the pool reports that same application.
   *
   * @public
   */
  identityCenterConfiguration?: IdentityCenterConfiguration | undefined;

  /**
   * Tags attached to a resource, as key-value pairs. Keys are unique within a resource and are case-sensitive. Use tags to categorize
   * resources and to control access with tag-based IAM policies.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateCredentialProviderPoolResponse {
  /**
   * Amazon Resource Name of a credential provider pool. Service-generated and stable for the life of the pool. Use it in IAM policies and
   * anywhere an operation accepts a pool identifier.
   *
   * @public
   */
  credentialProviderPoolArn: string | undefined;

  /**
   * Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool.
   *
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * The name of a credential provider pool. Must be unique among the pools that currently exist in your account, and can be changed after
   * creation with UpdateCredentialProviderPool. A deleted pool's name becomes available for reuse.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Lifecycle status of a resource. Create, update, and delete are asynchronous: the operation returns immediately with a transitional
   * status, and the resource reaches `READY` or `FAILED` on its own. Poll with the matching `Get` operation to observe the transition. New
   * values may be added over time, so treat an unrecognized value as "still settling" rather than an error.
   *
   * @public
   */
  status: Status | undefined;

  /**
   * How cached tokens are encrypted at rest for the providers in this pool. Omit to encrypt with a service-owned key. Each provider in the
   * pool uses this configuration unless it overrides it with a customer managed key of its own.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Links a credential provider pool to an IAM Identity Center instance, so that providers in the pool can issue credentials for the
   * identity in the caller's Identity Center session. A pool can be associated with at most one instance. Associating an instance creates
   * an Identity Center application that the pool owns; every provider in the pool reports that same application.
   *
   * @public
   */
  identityCenterConfiguration?: IdentityCenterConfiguration | undefined;

  /**
   * Amazon Resource Name of the IAM Identity Center application created for a pool. Service-generated and read-only. It is created when an
   * Identity Center instance is associated with the pool and deleted when the association is removed. Because the application belongs to
   * the pool, every credential provider in that pool reports the same value.
   *
   * @public
   */
  identityCenterApplicationArn?: string | undefined;

  /**
   * When the pool was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * When the pool was last modified. Equal to `createdAt` until the first successful update.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * How a single credential provider's cached tokens are encrypted at rest. Set exactly one member. A provider either uses its own
 * customer-managed KMS key or inherits whatever the parent pool uses; it cannot independently choose service-managed encryption.
 *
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
   * Encrypt this provider's cached tokens with a customer managed key of its own, instead of the key the parent pool uses. Supply it again
   * with a different key to rotate.
   *
   * @public
   */
  export interface CustomerManagedMember {
    customerManaged: CustomerManagedEncryption;
    inheritFromPool?: never;
    $unknown?: never;
  }

  /**
   * Inherit the parent pool's encryption configuration.
   *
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
 * Selects this provider's own stored end-user token as the exchange subject. Takes no parameters.
 *
 * @public
 */
export interface CredentialBrokerSelfSubjectTokenSource {}

/**
 * Where an on-behalf-of token exchange gets the subject token. The token identifying the user the exchanged token will represent. Set
 * exactly one member.
 *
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
   * Use the identity in the caller's IAM Identity Center session as the subject.
   *
   * @public
   */
  export interface IamIdentityCenterMember {
    iamIdentityCenter: Unit;
    credentialProvider?: never;
    credentialProviderSelf?: never;
    $unknown?: never;
  }

  /**
   * Use an end-user token stored by the credential provider named here as the subject.
   *
   * @public
   */
  export interface CredentialProviderMember {
    iamIdentityCenter?: never;
    credentialProvider: string;
    credentialProviderSelf?: never;
    $unknown?: never;
  }

  /**
   * Use this provider's own stored end-user token as the subject, so that the same provider both obtains the user's token and exchanges it.
   * Requires the provider to allow the `AUTHORIZATION_CODE` grant.
   *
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
 * The actor presented alongside the subject in a token exchange, the party acting on the user's behalf. Omit to send no actor token.
 *
 * @public
 */
export interface TokenExchangeActorConfigurationInput {
  /**
   * What the actor token in an on-behalf-of exchange asserts. The actor token identifies the party performing the exchange, as distinct
   * from the user it acts for.
   *
   * @public
   */
  actorTokenContent: ActorTokenContent | undefined;

  /**
   * OAuth scopes to request. The authorization server decides which of them it grants, so the issued token may carry fewer.
   *
   * @public
   */
  actorTokenScopes?: string[] | undefined;
}

/**
 * How the provider authenticates to the authorization server when making the token exchange request. Set exactly one member. This is
 * separate from the provider's main client, so an exchange can present a different client than the one used to obtain the subject token.
 *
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
   * Authenticate the exchange request with these client credentials.
   *
   * @public
   */
  export interface RequesterClientAuthenticationConfigurationMember {
    requesterClientAuthenticationConfiguration: ClientAuthenticationConfigurationInput;
    noClient?: never;
    $unknown?: never;
  }

  /**
   * Send no client credentials on the exchange request. Takes no parameters.
   *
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
 * Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a
 * token scoped to another audience while preserving that user's identity. Supply this to enable the `TOKEN_EXCHANGE` grant; omit it on
 * update to leave the existing exchange configuration unchanged.
 *
 * @public
 */
export interface OnBehalfOfTokenExchangeConfigurationInput {
  /**
   * Where an on-behalf-of token exchange gets the subject token. The token identifying the user the exchanged token will represent. Set
   * exactly one member.
   *
   * @public
   */
  subjectTokenSource: SubjectTokenSourceConfiguration | undefined;

  /**
   * The actor presented alongside the subject in a token exchange, the party acting on the user's behalf. Omit to send no actor token.
   *
   * @public
   */
  tokenExchangeActorConfiguration?: TokenExchangeActorConfigurationInput | undefined;

  /**
   * How the provider authenticates to the authorization server when making the token exchange request. Set exactly one member. This is
   * separate from the provider's main client, so an exchange can present a different client than the one used to obtain the subject token.
   *
   * @public
   */
  tokenExchangeRequesterConfiguration?: TokenExchangeRequesterConfigurationInput | undefined;
}

/**
 * Settings for a provider that obtains credentials from an Amazon Cognito user pool. The user pool determines the endpoints, so
 * `userPoolId` is required.
 *
 * @public
 */
export interface CognitoOAuthConfigurationInput {
  /**
   * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
   * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;

  /**
   * Identifier of the Amazon Cognito user pool that issues the credentials.
   *
   * @public
   */
  userPoolId: string | undefined;

  /**
   * Defaults to the call region when omitted.
   *
   * @public
   */
  cognitoRegion?: string | undefined;

  /**
   * Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a
   * token scoped to another audience while preserving that user's identity. Supply this to enable the `TOKEN_EXCHANGE` grant; omit it on
   * update to leave the existing exchange configuration unchanged.
   *
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationInput | undefined;
}

/**
 * Settings for a provider that obtains credentials from an OAuth authorization server the service has no built-in knowledge of. Because
 * nothing can be inferred about the server, `oauthDiscovery` is required so its endpoints are either discovered or stated.
 *
 * @public
 */
export interface CustomOAuthConfigurationInput {
  /**
   * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
   * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;

  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery: OAuthDiscovery | undefined;

  /**
   * Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a
   * token scoped to another audience while preserving that user's identity. Supply this to enable the `TOKEN_EXCHANGE` grant; omit it on
   * update to leave the existing exchange configuration unchanged.
   *
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationInput | undefined;
}

/**
 * Settings for a provider that obtains credentials from GitHub. GitHub's OAuth endpoints are known to the service, so only client
 * credentials are required.
 *
 * @public
 */
export interface GithubOAuthConfigurationInput {
  /**
   * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
   * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;
}

/**
 * Settings for a provider that obtains credentials from Google. Google's OAuth endpoints are known to the service, so only client
 * credentials are required.
 *
 * @public
 */
export interface GoogleOAuthConfigurationInput {
  /**
   * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
   * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;
}

/**
 * Settings for a provider that obtains credentials from LinkedIn. LinkedIn's OAuth endpoints are known to the service, so only client
 * credentials are required.
 *
 * @public
 */
export interface LinkedinOAuthConfigurationInput {
  /**
   * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
   * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;
}

/**
 * Settings for a provider that obtains credentials from Microsoft Entra ID. Supply `tenantId` to target a specific tenant's endpoints.
 *
 * @public
 */
export interface MicrosoftOAuthConfigurationInput {
  /**
   * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
   * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;

  /**
   * Entra tenant. Resolves into tenant-specific discovery endpoints.
   *
   * @public
   */
  tenantId?: string | undefined;

  /**
   * Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a
   * token scoped to another audience while preserving that user's identity. Supply this to enable the `TOKEN_EXCHANGE` grant; omit it on
   * update to leave the existing exchange configuration unchanged.
   *
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationInput | undefined;
}

/**
 * Settings for a provider that obtains credentials from Okta. The Okta organization's domain determines its endpoints, so `oktaDomain` is
 * required.
 *
 * @public
 */
export interface OktaOAuthConfigurationInput {
  /**
   * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
   * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;

  /**
   * Okta org domain (e.g. "mycompany.okta.com"). Resolves per-tenant endpoints.
   *
   * @public
   */
  oktaDomain: string | undefined;

  /**
   * Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a
   * token scoped to another audience while preserving that user's identity. Supply this to enable the `TOKEN_EXCHANGE` grant; omit it on
   * update to leave the existing exchange configuration unchanged.
   *
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationInput | undefined;
}

/**
 * Settings for a provider that obtains credentials from Salesforce. The organization's My Domain host determines its endpoints, so
 * `instanceUrl` is required.
 *
 * @public
 */
export interface SalesforceOAuthConfigurationInput {
  /**
   * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
   * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;

  /**
   * Salesforce My Domain host (e.g. "mycompany.my.salesforce.com").
   *
   * @public
   */
  instanceUrl: string | undefined;

  /**
   * Configures on-behalf-of token exchange (RFC 8693) for a credential provider, so the provider can trade a token identifying a user for a
   * token scoped to another audience while preserving that user's identity. Supply this to enable the `TOKEN_EXCHANGE` grant; omit it on
   * update to leave the existing exchange configuration unchanged.
   *
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationInput | undefined;
}

/**
 * Settings for a provider that obtains credentials from Slack. Slack's OAuth endpoints are known to the service, so only client
 * credentials are required.
 *
 * @public
 */
export interface SlackOAuthConfigurationInput {
  /**
   * The OAuth client credentials a provider uses to authenticate to its authorization server. Supply this when creating a provider; on
   * update, omit it to leave the existing client unchanged. Any client secret given here is write-only and is never returned on reads.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationInput | undefined;
}

/**
 * Identifies the authorization server a credential provider talks to, and carries the settings that server needs. Set exactly one member;
 * the member you choose fixes the provider's vendor, which cannot be changed afterwards. Well-known vendors resolve their own OAuth
 * endpoints, so you supply only client credentials and any tenant-specific detail. Use `customConfiguration` for any other OAuth
 * authorization server.
 *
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
   * Configuration for GitHub.
   *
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
   * Configuration for Google.
   *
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
   * Configuration for an Amazon Cognito user pool.
   *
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
   * Configuration for Microsoft Entra ID.
   *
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
   * Configuration for Atlassian.
   *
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
   * Configuration for Okta.
   *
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
   * Configuration for Slack.
   *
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
   * Configuration for Salesforce.
   *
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
   * Configuration for LinkedIn.
   *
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
   * Configuration for any other OAuth authorization server, whose endpoints you supply.
   *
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
 * OAuth credential provider input configuration. On create, allowedGrantTypes and vendorConfigurationInput are required (enforced by the
 * service). On update every field is optional; omit a field to leave it unchanged, and the supplied vendor member must match the
 * provider's existing vendor type.
 *
 * @public
 */
export interface OAuthCredentialProviderConfigurationInput {
  /**
   * The grant types this provider is allowed to use. Required on create; omit on update to leave unchanged.
   *
   * @public
   */
  allowedGrantTypes?: GrantType[] | undefined;

  /**
   * Vendor-specific OAuth configuration (GitHub, Google, custom, and others). Required on create; omit on update to leave unchanged.
   *
   * @public
   */
  vendorConfigurationInput?: OAuthVendorConfigurationInput | undefined;

  /**
   * Return URLs this provider accepts at the end of a user consent flow. Required when allowedGrantTypes includes AUTHORIZATION_CODE.
   *
   * @public
   */
  allowedSessionBindingUrls?: string[] | undefined;

  /**
   * Overrides the pool-level customer-managed KMS key. Omit to leave the current encryption configuration unchanged.
   *
   * @public
   */
  providerEncryptionConfiguration?: ProviderEncryptionConfiguration | undefined;
}

/**
 * Credential provider input configuration. Exactly one member is set based on the provider type. The same shape is used for create and
 * update: on create the service requires the type-specific fields (enforced in the business layer); on update every field is optional and
 * an omitted field is left unchanged (partial update).
 *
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
   * OAuth / OIDC configuration.
   *
   * @public
   */
  export interface OauthConfigurationMember {
    oauthConfiguration: OAuthCredentialProviderConfigurationInput;
    apiKeyConfiguration?: never;
    $unknown?: never;
  }

  /**
   * API key configuration.
   *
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
   * Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.
   *
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * The name for the credential provider. Must be unique among the providers that currently exist in the same pool. You can change it later
   * with UpdateCredentialProvider.
   *
   * @public
   */
  name: string | undefined;

  /**
   * SDK-populated idempotency token for safe retries.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Type-specific input configuration. Exactly one member must be set.
   *
   * @public
   */
  providerConfigurationInput: CredentialProviderConfigurationInput | undefined;

  /**
   * Tags attached to a resource, as key-value pairs. Keys are unique within a resource and are case-sensitive. Use tags to categorize
   * resources and to control access with tag-based IAM policies.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * The actor configuration as stored.
 *
 * @public
 */
export interface TokenExchangeActorConfigurationOutput {
  /**
   * What the actor token in an on-behalf-of exchange asserts. The actor token identifies the party performing the exchange, as distinct
   * from the user it acts for.
   *
   * @public
   */
  actorTokenContent: ActorTokenContent | undefined;

  /**
   * OAuth scopes to request. The authorization server decides which of them it grants, so the issued token may carry fewer.
   *
   * @public
   */
  actorTokenScopes?: string[] | undefined;
}

/**
 * The exchange request's client authentication as stored, with any client secret reported as a Secrets Manager ARN rather than a value.
 *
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
   * The client credentials used to authenticate the exchange request.
   *
   * @public
   */
  export interface RequesterClientAuthenticationConfigurationMember {
    requesterClientAuthenticationConfiguration: ClientAuthenticationConfigurationOutput;
    noClient?: never;
    $unknown?: never;
  }

  /**
   * No client credentials are sent on the exchange request. Takes no parameters.
   *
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
 * The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than
 * values. Present only when the provider is configured for token exchange.
 *
 * @public
 */
export interface OnBehalfOfTokenExchangeConfigurationOutput {
  /**
   * Where an on-behalf-of token exchange gets the subject token. The token identifying the user the exchanged token will represent. Set
   * exactly one member.
   *
   * @public
   */
  subjectTokenSource: SubjectTokenSourceConfiguration | undefined;

  /**
   * The actor presented alongside the subject in a token exchange, the party acting on the user's behalf. Omit to send no actor token.
   *
   * @public
   */
  tokenExchangeActorConfiguration?: TokenExchangeActorConfigurationOutput | undefined;

  /**
   * How the provider authenticates to the authorization server when making the token exchange request. Set exactly one member. This is
   * separate from the provider's main client, so an exchange can present a different client than the one used to obtain the subject token.
   *
   * @public
   */
  tokenExchangeRequesterConfiguration?: TokenExchangeRequesterConfigurationOutput | undefined;
}

/**
 * An Amazon Cognito provider's stored configuration.
 *
 * @public
 */
export interface CognitoOAuthConfigurationOutput {
  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
   * Manager ARN, never as a value.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;

  /**
   * The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than
   * values. Present only when the provider is configured for token exchange.
   *
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationOutput | undefined;
}

/**
 * The stored configuration of a provider for any other OAuth authorization server.
 *
 * @public
 */
export interface CustomOAuthConfigurationOutput {
  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
   * Manager ARN, never as a value.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;

  /**
   * The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than
   * values. Present only when the provider is configured for token exchange.
   *
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationOutput | undefined;
}

/**
 * A GitHub provider's stored configuration.
 *
 * @public
 */
export interface GithubOAuthConfigurationOutput {
  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
   * Manager ARN, never as a value.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;
}

/**
 * A Google provider's stored configuration.
 *
 * @public
 */
export interface GoogleOAuthConfigurationOutput {
  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
   * Manager ARN, never as a value.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;
}

/**
 * A LinkedIn provider's stored configuration.
 *
 * @public
 */
export interface LinkedinOAuthConfigurationOutput {
  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
   * Manager ARN, never as a value.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;
}

/**
 * A Microsoft Entra ID provider's stored configuration.
 *
 * @public
 */
export interface MicrosoftOAuthConfigurationOutput {
  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
   * Manager ARN, never as a value.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;

  /**
   * The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than
   * values. Present only when the provider is configured for token exchange.
   *
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationOutput | undefined;
}

/**
 * An Okta provider's stored configuration.
 *
 * @public
 */
export interface OktaOAuthConfigurationOutput {
  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
   * Manager ARN, never as a value.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;

  /**
   * The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than
   * values. Present only when the provider is configured for token exchange.
   *
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationOutput | undefined;
}

/**
 * A Salesforce provider's stored configuration.
 *
 * @public
 */
export interface SalesforceOAuthConfigurationOutput {
  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
   * Manager ARN, never as a value.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;

  /**
   * The provider's on-behalf-of token exchange configuration as stored, with client secrets reported as Secrets Manager ARNs rather than
   * values. Present only when the provider is configured for token exchange.
   *
   * @public
   */
  onBehalfOfTokenExchangeConfiguration?: OnBehalfOfTokenExchangeConfigurationOutput | undefined;
}

/**
 * A Slack provider's stored configuration.
 *
 * @public
 */
export interface SlackOAuthConfigurationOutput {
  /**
   * How the authorization server's OAuth endpoints are determined. Set exactly one member: give a discovery URL and let the service fetch
   * the endpoints, or state the endpoints yourself. On reads, this reports the endpoints the service resolved and is using.
   *
   * @public
   */
  oauthDiscovery?: OAuthDiscovery | undefined;

  /**
   * The client credentials this provider uses to authenticate to its authorization server. The client secret is reported as an AWS Secrets
   * Manager ARN, never as a value.
   *
   * @public
   */
  clientAuthenticationConfiguration?: ClientAuthenticationConfigurationOutput | undefined;
}

/**
 * A provider's vendor configuration as stored. The member that is set matches the provider's vendor, which is fixed at creation. Each
 * member reports the OAuth endpoints the service resolved, and reports client secrets as Secrets Manager ARNs rather than values.
 *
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
   * Configuration of a GitHub provider.
   *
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
   * Configuration of a Google provider.
   *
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
   * Configuration of an Amazon Cognito provider.
   *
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
   * Configuration of a Microsoft Entra ID provider.
   *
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
   * Configuration of an Atlassian provider.
   *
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
   * Configuration of an Okta provider.
   *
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
   * Configuration of a Slack provider.
   *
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
   * Configuration of a Salesforce provider.
   *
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
   * Configuration of a LinkedIn provider.
   *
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
   * Configuration of a provider for any other OAuth authorization server.
   *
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
 * Resolved OAuth configuration with redacted client authentication details.
 *
 * @public
 */
export interface OAuthCredentialProviderConfigurationOutput {
  /**
   * The grant types this credential provider is allowed to use. A token request naming a grant that is not in this list is rejected.
   *
   * @public
   */
  allowedGrantTypes: GrantType[] | undefined;

  /**
   * Resolved discovery and redacted client authentication details.
   *
   * @public
   */
  vendorConfigurationOutput?: OAuthVendorConfigurationOutput | undefined;

  /**
   * How cached tokens are encrypted at rest. Set exactly one member: a customer-managed configuration must name a KMS key, and a
   * service-managed configuration takes no parameters.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Whether encryptionConfiguration comes from the pool or the provider override.
   *
   * @public
   */
  encryptionSource?: EncryptionSource | undefined;

  /**
   * Amazon Resource Name of the IAM Identity Center application created for a pool. Service-generated and read-only. It is created when an
   * Identity Center instance is associated with the pool and deleted when the association is removed. Because the application belongs to
   * the pool, every credential provider in that pool reports the same value.
   *
   * @public
   */
  identityCenterApplicationArn?: string | undefined;

  /**
   * Amazon Resource Name of the IAM Identity Center instance to associate with a pool. The instance must already exist and be in the same
   * Region as the pool.
   *
   * @public
   */
  idcInstanceArn?: string | undefined;

  /**
   * The return URLs this provider accepts at the end of a user consent flow, as configured at creation. Present only when the provider
   * allows the AUTHORIZATION_CODE grant.
   *
   * @public
   */
  allowedSessionBindingUrls?: string[] | undefined;

  /**
   * Redirect URIs to register with the authorization server as allowed callbacks for this provider. These are the URLs the authorization
   * server redirects a user to after they complete the authorization flow. Present only when the provider allows the AUTHORIZATION_CODE
   * grant.
   *
   * @public
   */
  callbackUrls?: string[] | undefined;
}

/**
 * Type-specific output configuration. The member that is set matches the provider type.
 *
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
   * Configuration of an OAuth credential provider.
   *
   * @public
   */
  export interface OauthConfigurationMember {
    oauthConfiguration: OAuthCredentialProviderConfigurationOutput;
    apiKeyConfiguration?: never;
    $unknown?: never;
  }

  /**
   * Configuration of an API key credential provider, with the key reported as a Secrets Manager ARN rather than a value.
   *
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
   * Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent
   * pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation
   * accepts a credential provider identifier.
   *
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * Service-generated identifier of a credential provider. Opaque and stable for the life of the provider, and unique within its parent
   * pool. Accepted anywhere an operation takes a provider identifier, in place of the provider's ARN.
   *
   * @public
   */
  credentialProviderId: string | undefined;

  /**
   * Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation
   * takes a pool identifier, in place of the pool's ARN.
   *
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * The name of a credential provider. Must be unique among the providers that currently exist in the same pool, and can be changed after
   * creation with UpdateCredentialProvider. A deleted provider's name becomes available for reuse.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The kind of credential a provider obtains and the configuration it requires. Fixed when the provider is created and cannot be changed
   * by a later update. New values may be added over time.
   *
   * @public
   */
  providerType: ProviderType | undefined;

  /**
   * Lifecycle status of a credential provider. Create, update, and delete are asynchronous: the operation returns immediately with a
   * transitional status, and the provider reaches `READY` or `FAILED` on its own. Poll `GetCredentialProvider` to observe the transition.
   * New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.
   *
   * @public
   */
  status: ProviderStatus | undefined;

  /**
   * Type-specific resolved configuration with redacted secrets.
   *
   * @public
   */
  providerConfiguration?: CredentialProviderConfigurationOutput | undefined;

  /**
   * Explains why a resource is in a non-terminal status (e.g., FAILED, DELETING).
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * When the credential provider was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * When the credential provider was last modified. Equal to `createdAt` until the first successful update.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Tags attached to a resource, as key-value pairs. Keys are unique within a resource and are case-sensitive. Use tags to categorize
   * resources and to control access with tag-based IAM policies.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DeleteCredentialProviderRequest {
  /**
   * Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.
   *
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * Identifies a credential provider. Accepts either the provider's ARN or its service-generated ID; both refer to the same provider.
   *
   * @public
   */
  credentialProviderIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteCredentialProviderResponse {
  /**
   * Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent
   * pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation
   * accepts a credential provider identifier.
   *
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * Service-generated identifier of a credential provider. Opaque and stable for the life of the provider, and unique within its parent
   * pool. Accepted anywhere an operation takes a provider identifier, in place of the provider's ARN.
   *
   * @public
   */
  credentialProviderId: string | undefined;

  /**
   * Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation
   * takes a pool identifier, in place of the pool's ARN.
   *
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * The kind of credential a provider obtains and the configuration it requires. Fixed when the provider is created and cannot be changed
   * by a later update. New values may be added over time.
   *
   * @public
   */
  providerType: ProviderType | undefined;

  /**
   * The provider transitions to DELETING while asynchronous cleanup completes.
   *
   * @public
   */
  status: ProviderStatus | undefined;
}

/**
 * @public
 */
export interface GetCredentialProviderRequest {
  /**
   * Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.
   *
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * Identifies a credential provider. Accepts either the provider's ARN or its service-generated ID; both refer to the same provider.
   *
   * @public
   */
  credentialProviderIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetCredentialProviderResponse {
  /**
   * Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent
   * pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation
   * accepts a credential provider identifier.
   *
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * Service-generated identifier of a credential provider. Opaque and stable for the life of the provider, and unique within its parent
   * pool. Accepted anywhere an operation takes a provider identifier, in place of the provider's ARN.
   *
   * @public
   */
  credentialProviderId: string | undefined;

  /**
   * Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation
   * takes a pool identifier, in place of the pool's ARN.
   *
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * The name of a credential provider. Must be unique among the providers that currently exist in the same pool, and can be changed after
   * creation with UpdateCredentialProvider. A deleted provider's name becomes available for reuse.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The kind of credential a provider obtains and the configuration it requires. Fixed when the provider is created and cannot be changed
   * by a later update. New values may be added over time.
   *
   * @public
   */
  providerType: ProviderType | undefined;

  /**
   * Lifecycle status of a credential provider. Create, update, and delete are asynchronous: the operation returns immediately with a
   * transitional status, and the provider reaches `READY` or `FAILED` on its own. Poll `GetCredentialProvider` to observe the transition.
   * New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.
   *
   * @public
   */
  status: ProviderStatus | undefined;

  /**
   * Type-specific configuration. The member that is set matches providerType.
   *
   * @public
   */
  providerConfiguration?: CredentialProviderConfigurationOutput | undefined;

  /**
   * Explains why a resource is in a non-terminal status (e.g., FAILED, DELETING).
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * When the credential provider was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * When the credential provider was last modified. Equal to `createdAt` until the first successful update.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCredentialProvidersRequest {
  /**
   * Parent pool identifier. Accepts an ARN or service-generated ID.
   *
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * Return only providers whose name contains this substring. Matching is case-sensitive. Omit to return providers of any name.
   *
   * @public
   */
  nameContains?: string | undefined;

  /**
   * Provider types to include. When omitted, all provider types are returned.
   *
   * @public
   */
  providerTypes?: ProviderType[] | undefined;

  /**
   * The maximum number of providers to return in one page. The service might return fewer than the number you request even when more
   * results are available, so check `nextToken` on every response rather than inferring from the number of items returned.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Continues a previous `ListCredentialProviders` call. Set it to the `nextToken` the previous response returned, passed back unchanged.
   * Valid only when you received a `nextToken`; there is no dedicated error for a token that is invalid or no longer current, so one is
   * rejected as `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary of a credential provider as returned by ListCredentialProviders. Omits the provider's type-specific configuration; call
 * GetCredentialProvider for a single provider's full detail.
 *
 * @public
 */
export interface CredentialProviderSummary {
  /**
   * Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent
   * pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation
   * accepts a credential provider identifier.
   *
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * Service-generated identifier of a credential provider. Opaque and stable for the life of the provider, and unique within its parent
   * pool. Accepted anywhere an operation takes a provider identifier, in place of the provider's ARN.
   *
   * @public
   */
  credentialProviderId: string | undefined;

  /**
   * Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation
   * takes a pool identifier, in place of the pool's ARN.
   *
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * The name of a credential provider. Must be unique among the providers that currently exist in the same pool, and can be changed after
   * creation with UpdateCredentialProvider. A deleted provider's name becomes available for reuse.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The kind of credential a provider obtains and the configuration it requires. Fixed when the provider is created and cannot be changed
   * by a later update. New values may be added over time.
   *
   * @public
   */
  providerType: ProviderType | undefined;

  /**
   * Lifecycle status of a credential provider. Create, update, and delete are asynchronous: the operation returns immediately with a
   * transitional status, and the provider reaches `READY` or `FAILED` on its own. Poll `GetCredentialProvider` to observe the transition.
   * New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.
   *
   * @public
   */
  status: ProviderStatus | undefined;

  /**
   * Explains why a resource is in a non-terminal status (e.g., FAILED, DELETING).
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * When the credential provider was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * When the credential provider was last modified. Equal to `createdAt` until the first successful update.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCredentialProvidersResponse {
  /**
   * A page of credential providers, each a summary that omits the provider's type-specific configuration. Empty when the pool contains no
   * providers, or none that match the requested filters.
   *
   * @public
   */
  items: CredentialProviderSummary[] | undefined;

  /**
   * Present when more results are available than this response contains; absent on the last page. Call `ListCredentialProviders` again with
   * this value to get the next page, and repeat until a response comes back without a `nextToken`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateCredentialProviderRequest {
  /**
   * Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.
   *
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * Identifies a credential provider. Accepts either the provider's ARN or its service-generated ID; both refer to the same provider.
   *
   * @public
   */
  credentialProviderIdentifier: string | undefined;

  /**
   * Rename the provider. If provided, MUST be unique within the pool; omitting leaves the name unchanged.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Type-specific fields to update. Omit to change only the name; within that member, omit any field to leave it unchanged. The member must
   * match the provider's existing type.
   *
   * @public
   */
  providerConfigurationInput?: CredentialProviderConfigurationInput | undefined;
}

/**
 * @public
 */
export interface UpdateCredentialProviderResponse {
  /**
   * Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent
   * pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation
   * accepts a credential provider identifier.
   *
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * Service-generated identifier of a credential provider. Opaque and stable for the life of the provider, and unique within its parent
   * pool. Accepted anywhere an operation takes a provider identifier, in place of the provider's ARN.
   *
   * @public
   */
  credentialProviderId: string | undefined;

  /**
   * Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation
   * takes a pool identifier, in place of the pool's ARN.
   *
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * The name of a credential provider. Must be unique among the providers that currently exist in the same pool, and can be changed after
   * creation with UpdateCredentialProvider. A deleted provider's name becomes available for reuse.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The kind of credential a provider obtains and the configuration it requires. Fixed when the provider is created and cannot be changed
   * by a later update. New values may be added over time.
   *
   * @public
   */
  providerType: ProviderType | undefined;

  /**
   * Lifecycle status of a credential provider. Create, update, and delete are asynchronous: the operation returns immediately with a
   * transitional status, and the provider reaches `READY` or `FAILED` on its own. Poll `GetCredentialProvider` to observe the transition.
   * New values may be added over time, so treat an unrecognized value as "still settling" rather than an error.
   *
   * @public
   */
  status: ProviderStatus | undefined;

  /**
   * Type-specific output configuration. The member that is set matches the provider type.
   *
   * @public
   */
  providerConfiguration?: CredentialProviderConfigurationOutput | undefined;

  /**
   * Explains why a resource is in a non-terminal status (e.g., FAILED, DELETING).
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * When the credential provider was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * When the credential provider was last modified. Equal to `createdAt` until the first successful update.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface DeleteCredentialProviderPoolRequest {
  /**
   * Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.
   *
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteCredentialProviderPoolResponse {
  /**
   * Amazon Resource Name of a credential provider pool. Service-generated and stable for the life of the pool. Use it in IAM policies and
   * anywhere an operation accepts a pool identifier.
   *
   * @public
   */
  credentialProviderPoolArn: string | undefined;

  /**
   * Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation
   * takes a pool identifier, in place of the pool's ARN.
   *
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * Delete is asynchronous; the pool transitions to DELETING.
   *
   * @public
   */
  status: Status | undefined;
}

/**
 * @public
 */
export interface GetCredentialProviderPoolRequest {
  /**
   * Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.
   *
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetCredentialProviderPoolResponse {
  /**
   * Amazon Resource Name of a credential provider pool. Service-generated and stable for the life of the pool. Use it in IAM policies and
   * anywhere an operation accepts a pool identifier.
   *
   * @public
   */
  credentialProviderPoolArn: string | undefined;

  /**
   * Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation
   * takes a pool identifier, in place of the pool's ARN.
   *
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * The name of a credential provider pool. Must be unique among the pools that currently exist in your account, and can be changed after
   * creation with UpdateCredentialProviderPool. A deleted pool's name becomes available for reuse.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Lifecycle status of a resource. Create, update, and delete are asynchronous: the operation returns immediately with a transitional
   * status, and the resource reaches `READY` or `FAILED` on its own. Poll with the matching `Get` operation to observe the transition. New
   * values may be added over time, so treat an unrecognized value as "still settling" rather than an error.
   *
   * @public
   */
  status: Status | undefined;

  /**
   * How cached tokens are encrypted at rest for the providers in this pool. Omit to encrypt with a service-owned key. Each provider in the
   * pool uses this configuration unless it overrides it with a customer managed key of its own.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Links a credential provider pool to an IAM Identity Center instance, so that providers in the pool can issue credentials for the
   * identity in the caller's Identity Center session. A pool can be associated with at most one instance. Associating an instance creates
   * an Identity Center application that the pool owns; every provider in the pool reports that same application.
   *
   * @public
   */
  identityCenterConfiguration?: IdentityCenterConfiguration | undefined;

  /**
   * Amazon Resource Name of the IAM Identity Center application created for a pool. Service-generated and read-only. It is created when an
   * Identity Center instance is associated with the pool and deleted when the association is removed. Because the application belongs to
   * the pool, every credential provider in that pool reports the same value.
   *
   * @public
   */
  identityCenterApplicationArn?: string | undefined;

  /**
   * Present when status = FAILED.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * When the pool was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * When the pool was last modified. Equal to `createdAt` until the first successful update.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCredentialProviderPoolsRequest {
  /**
   * Return only pools whose name contains this substring. Matching is case-sensitive. Omit to return pools of any name.
   *
   * @public
   */
  nameContains?: string | undefined;

  /**
   * Continues a previous `ListCredentialProviderPools` call. Set it to the `nextToken` the previous response returned, passed back
   * unchanged. Valid only when you received a `nextToken`; there is no dedicated error for a token that is invalid or no longer current, so
   * one is rejected as `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of pools to return in one page. The service might return fewer than the number you request even when more results
   * are available, so check `nextToken` on every response rather than inferring from the number of items returned.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary of a credential provider pool as returned by ListCredentialProviderPools. Omits the pool's encryption and IAM Identity Center
 * configuration; call GetCredentialProviderPool for a single pool's full detail.
 *
 * @public
 */
export interface CredentialProviderPoolSummary {
  /**
   * Amazon Resource Name of a credential provider pool. Service-generated and stable for the life of the pool. Use it in IAM policies and
   * anywhere an operation accepts a pool identifier.
   *
   * @public
   */
  credentialProviderPoolArn: string | undefined;

  /**
   * Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation
   * takes a pool identifier, in place of the pool's ARN.
   *
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * The name of a credential provider pool. Must be unique among the pools that currently exist in your account, and can be changed after
   * creation with UpdateCredentialProviderPool. A deleted pool's name becomes available for reuse.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Lifecycle status of a resource. Create, update, and delete are asynchronous: the operation returns immediately with a transitional
   * status, and the resource reaches `READY` or `FAILED` on its own. Poll with the matching `Get` operation to observe the transition. New
   * values may be added over time, so treat an unrecognized value as "still settling" rather than an error.
   *
   * @public
   */
  status: Status | undefined;

  /**
   * When the pool was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * When the pool was last modified. Equal to `createdAt` until the first successful update.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCredentialProviderPoolsResponse {
  /**
   * A page of credential provider pools, each a summary that omits the pool's encryption and IAM Identity Center configuration. Empty when
   * the account has no pools, or none that match the requested filter.
   *
   * @public
   */
  items: CredentialProviderPoolSummary[] | undefined;

  /**
   * Present when more results are available than this response contains; absent on the last page. Call `ListCredentialProviderPools` again
   * with this value to get the next page, and repeat until a response comes back without a `nextToken`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Union describing the Identity Center action to take during UpdateCredentialProviderPool. Omit the field entirely to preserve the
 * existing binding (no-op).
 *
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
   * Associate Identity Center with the pool using the provided configuration.
   *
   * @public
   */
  export interface AssociateMember {
    associate: IdentityCenterConfiguration;
    disassociate?: never;
    $unknown?: never;
  }

  /**
   * Disassociate Identity Center from the pool. The existing application is deleted.
   *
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
   * Identifies a credential provider pool. Accepts either the pool's ARN or its service-generated ID; both refer to the same pool.
   *
   * @public
   */
  credentialProviderPoolIdentifier: string | undefined;

  /**
   * Rename the pool. If provided, MUST be unique within the account; omitting leaves the name unchanged.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Changes how cached tokens are encrypted at rest for the providers in this pool. Use it to move between a customer managed key and a
   * service-owned key, or to point at a different customer managed key. Omit to leave the current configuration unchanged. Providers that
   * override the pool with a key of their own are unaffected.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Identity Center update action. Omit to preserve existing binding.
   *
   * @public
   */
  identityCenterUpdate?: IdentityCenterUpdate | undefined;
}

/**
 * @public
 */
export interface UpdateCredentialProviderPoolResponse {
  /**
   * Amazon Resource Name of a credential provider pool. Service-generated and stable for the life of the pool. Use it in IAM policies and
   * anywhere an operation accepts a pool identifier.
   *
   * @public
   */
  credentialProviderPoolArn: string | undefined;

  /**
   * Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation
   * takes a pool identifier, in place of the pool's ARN.
   *
   * @public
   */
  credentialProviderPoolId: string | undefined;

  /**
   * The name of a credential provider pool. Must be unique among the pools that currently exist in your account, and can be changed after
   * creation with UpdateCredentialProviderPool. A deleted pool's name becomes available for reuse.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Lifecycle status of a resource. Create, update, and delete are asynchronous: the operation returns immediately with a transitional
   * status, and the resource reaches `READY` or `FAILED` on its own. Poll with the matching `Get` operation to observe the transition. New
   * values may be added over time, so treat an unrecognized value as "still settling" rather than an error.
   *
   * @public
   */
  status: Status | undefined;

  /**
   * How cached tokens are encrypted at rest. Set exactly one member: a customer-managed configuration must name a KMS key, and a
   * service-managed configuration takes no parameters.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Links a credential provider pool to an IAM Identity Center instance, so that providers in the pool can issue credentials for the
   * identity in the caller's Identity Center session. A pool can be associated with at most one instance. Associating an instance creates
   * an Identity Center application that the pool owns; every provider in the pool reports that same application.
   *
   * @public
   */
  identityCenterConfiguration?: IdentityCenterConfiguration | undefined;

  /**
   * Amazon Resource Name of the IAM Identity Center application created for a pool. Service-generated and read-only. It is created when an
   * Identity Center instance is associated with the pool and deleted when the association is removed. Because the application belongs to
   * the pool, every credential provider in that pool reports the same value.
   *
   * @public
   */
  identityCenterApplicationArn?: string | undefined;

  /**
   * When the pool was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * When the pool was last modified. Equal to `createdAt` until the first successful update.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * Amazon Resource Name of a taggable resource, either a credential provider pool or a credential provider within a pool.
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
   * Tags attached to a resource, as key-value pairs. Keys are unique within a resource and are case-sensitive. Use tags to categorize
   * resources and to control access with tag-based IAM policies.
   *
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * Amazon Resource Name of a taggable resource, either a credential provider pool or a credential provider within a pool.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * Tags attached to a resource, as key-value pairs. Keys are unique within a resource and are case-sensitive. Use tags to categorize
   * resources and to control access with tag-based IAM policies.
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
   * Amazon Resource Name of a taggable resource, either a credential provider pool or a credential provider within a pool.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * A list of tag keys. Keys that are not present on the resource are ignored.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
