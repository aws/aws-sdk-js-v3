import {
  AccessDeniedException,
  AccessDeniedException$,
  AccessDeniedReason,
  ActorTokenContent,
  ApiKeyCredentialProviderConfigurationInput$,
  ApiKeyCredentialProviderConfigurationOutput$,
  ApiKeySecretInput$,
  ApiKeySecretOutput$,
  AtlassianOAuthConfigurationInput$,
  AtlassianOAuthConfigurationOutput$,
  AuthorizationServerMetadata$,
  ClientAuthenticationConfigurationInput$,
  ClientAuthenticationConfigurationOutput$,
  ClientAuthenticationMethod,
  ClientSecretInput$,
  ClientSecretSource,
  CognitoOAuthConfigurationInput$,
  CognitoOAuthConfigurationOutput$,
  ConflictException,
  ConflictException$,
  ConflictExceptionReason,
  CreateCredentialProvider$,
  CreateCredentialProviderCommand,
  CreateCredentialProviderPool$,
  CreateCredentialProviderPoolCommand,
  CreateCredentialProviderPoolRequest$,
  CreateCredentialProviderPoolResponse$,
  CreateCredentialProviderRequest$,
  CreateCredentialProviderResponse$,
  CredentialBrokerControl,
  CredentialBrokerControlClient,
  CredentialBrokerControlServiceException,
  CredentialBrokerSelfSubjectTokenSource$,
  CredentialProviderConfigurationInput$,
  CredentialProviderConfigurationOutput$,
  CredentialProviderPoolSummary$,
  CredentialProviderSummary$,
  CustomerManagedEncryption$,
  CustomOAuthConfigurationInput$,
  CustomOAuthConfigurationOutput$,
  DeleteCredentialProvider$,
  DeleteCredentialProviderCommand,
  DeleteCredentialProviderPool$,
  DeleteCredentialProviderPoolCommand,
  DeleteCredentialProviderPoolRequest$,
  DeleteCredentialProviderPoolResponse$,
  DeleteCredentialProviderRequest$,
  DeleteCredentialProviderResponse$,
  EncryptionConfiguration$,
  EncryptionSource,
  GetCredentialProvider$,
  GetCredentialProviderCommand,
  GetCredentialProviderPool$,
  GetCredentialProviderPoolCommand,
  GetCredentialProviderPoolRequest$,
  GetCredentialProviderPoolResponse$,
  GetCredentialProviderRequest$,
  GetCredentialProviderResponse$,
  GithubOAuthConfigurationInput$,
  GithubOAuthConfigurationOutput$,
  GoogleOAuthConfigurationInput$,
  GoogleOAuthConfigurationOutput$,
  GrantType,
  IdentityCenterConfiguration$,
  IdentityCenterUpdate$,
  InternalServerException,
  InternalServerException$,
  LinkedinOAuthConfigurationInput$,
  LinkedinOAuthConfigurationOutput$,
  ListCredentialProviderPools$,
  ListCredentialProviderPoolsCommand,
  ListCredentialProviderPoolsRequest$,
  ListCredentialProviderPoolsResponse$,
  ListCredentialProviders$,
  ListCredentialProvidersCommand,
  ListCredentialProvidersRequest$,
  ListCredentialProvidersResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceRequest$,
  ListTagsForResourceResponse$,
  MicrosoftOAuthConfigurationInput$,
  MicrosoftOAuthConfigurationOutput$,
  OAuthCredentialProviderConfigurationInput$,
  OAuthCredentialProviderConfigurationOutput$,
  OAuthDiscovery$,
  OAuthVendorConfigurationInput$,
  OAuthVendorConfigurationOutput$,
  OktaOAuthConfigurationInput$,
  OktaOAuthConfigurationOutput$,
  OnBehalfOfTokenExchangeConfigurationInput$,
  OnBehalfOfTokenExchangeConfigurationOutput$,
  paginateListCredentialProviderPools,
  paginateListCredentialProviders,
  ProviderEncryptionConfiguration$,
  ProviderStatus,
  ProviderType,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  SalesforceOAuthConfigurationInput$,
  SalesforceOAuthConfigurationOutput$,
  SecretReference$,
  SecretSource,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  SlackOAuthConfigurationInput$,
  SlackOAuthConfigurationOutput$,
  Status,
  SubjectTokenSourceConfiguration$,
  TagResource$,
  TagResourceCommand,
  TagResourceRequest$,
  TagResourceResponse$,
  ThrottlingException,
  ThrottlingException$,
  TokenExchangeActorConfigurationInput$,
  TokenExchangeActorConfigurationOutput$,
  TokenExchangeRequesterConfigurationInput$,
  TokenExchangeRequesterConfigurationOutput$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceRequest$,
  UntagResourceResponse$,
  UpdateCredentialProvider$,
  UpdateCredentialProviderCommand,
  UpdateCredentialProviderPool$,
  UpdateCredentialProviderPoolCommand,
  UpdateCredentialProviderPoolRequest$,
  UpdateCredentialProviderPoolResponse$,
  UpdateCredentialProviderRequest$,
  UpdateCredentialProviderResponse$,
  ValidationException,
  ValidationException$,
  ValidationExceptionReason,
  waitForCredentialProviderDeleted,
  waitForCredentialProviderPoolDeleted,
  waitForCredentialProviderPoolReady,
  waitForCredentialProviderReady,
  waitUntilCredentialProviderDeleted,
  waitUntilCredentialProviderPoolDeleted,
  waitUntilCredentialProviderPoolReady,
  waitUntilCredentialProviderReady,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof CredentialBrokerControlClient === "function");
assert(typeof CredentialBrokerControl === "function");
// commands
assert(typeof CreateCredentialProviderCommand === "function");
assert(typeof CreateCredentialProvider$ === "object");
assert(typeof CreateCredentialProviderPoolCommand === "function");
assert(typeof CreateCredentialProviderPool$ === "object");
assert(typeof DeleteCredentialProviderCommand === "function");
assert(typeof DeleteCredentialProvider$ === "object");
assert(typeof DeleteCredentialProviderPoolCommand === "function");
assert(typeof DeleteCredentialProviderPool$ === "object");
assert(typeof GetCredentialProviderCommand === "function");
assert(typeof GetCredentialProvider$ === "object");
assert(typeof GetCredentialProviderPoolCommand === "function");
assert(typeof GetCredentialProviderPool$ === "object");
assert(typeof ListCredentialProviderPoolsCommand === "function");
assert(typeof ListCredentialProviderPools$ === "object");
assert(typeof ListCredentialProvidersCommand === "function");
assert(typeof ListCredentialProviders$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateCredentialProviderCommand === "function");
assert(typeof UpdateCredentialProvider$ === "object");
assert(typeof UpdateCredentialProviderPoolCommand === "function");
assert(typeof UpdateCredentialProviderPool$ === "object");
// structural schemas
assert(typeof ApiKeyCredentialProviderConfigurationInput$ === "object");
assert(typeof ApiKeyCredentialProviderConfigurationOutput$ === "object");
assert(typeof ApiKeySecretInput$ === "object");
assert(typeof ApiKeySecretOutput$ === "object");
assert(typeof AtlassianOAuthConfigurationInput$ === "object");
assert(typeof AtlassianOAuthConfigurationOutput$ === "object");
assert(typeof AuthorizationServerMetadata$ === "object");
assert(typeof ClientAuthenticationConfigurationInput$ === "object");
assert(typeof ClientAuthenticationConfigurationOutput$ === "object");
assert(typeof ClientSecretInput$ === "object");
assert(typeof CognitoOAuthConfigurationInput$ === "object");
assert(typeof CognitoOAuthConfigurationOutput$ === "object");
assert(typeof CreateCredentialProviderPoolRequest$ === "object");
assert(typeof CreateCredentialProviderPoolResponse$ === "object");
assert(typeof CreateCredentialProviderRequest$ === "object");
assert(typeof CreateCredentialProviderResponse$ === "object");
assert(typeof CredentialBrokerSelfSubjectTokenSource$ === "object");
assert(typeof CredentialProviderConfigurationInput$ === "object");
assert(typeof CredentialProviderConfigurationOutput$ === "object");
assert(typeof CredentialProviderPoolSummary$ === "object");
assert(typeof CredentialProviderSummary$ === "object");
assert(typeof CustomerManagedEncryption$ === "object");
assert(typeof CustomOAuthConfigurationInput$ === "object");
assert(typeof CustomOAuthConfigurationOutput$ === "object");
assert(typeof DeleteCredentialProviderPoolRequest$ === "object");
assert(typeof DeleteCredentialProviderPoolResponse$ === "object");
assert(typeof DeleteCredentialProviderRequest$ === "object");
assert(typeof DeleteCredentialProviderResponse$ === "object");
assert(typeof EncryptionConfiguration$ === "object");
assert(typeof GetCredentialProviderPoolRequest$ === "object");
assert(typeof GetCredentialProviderPoolResponse$ === "object");
assert(typeof GetCredentialProviderRequest$ === "object");
assert(typeof GetCredentialProviderResponse$ === "object");
assert(typeof GithubOAuthConfigurationInput$ === "object");
assert(typeof GithubOAuthConfigurationOutput$ === "object");
assert(typeof GoogleOAuthConfigurationInput$ === "object");
assert(typeof GoogleOAuthConfigurationOutput$ === "object");
assert(typeof IdentityCenterConfiguration$ === "object");
assert(typeof IdentityCenterUpdate$ === "object");
assert(typeof LinkedinOAuthConfigurationInput$ === "object");
assert(typeof LinkedinOAuthConfigurationOutput$ === "object");
assert(typeof ListCredentialProviderPoolsRequest$ === "object");
assert(typeof ListCredentialProviderPoolsResponse$ === "object");
assert(typeof ListCredentialProvidersRequest$ === "object");
assert(typeof ListCredentialProvidersResponse$ === "object");
assert(typeof ListTagsForResourceRequest$ === "object");
assert(typeof ListTagsForResourceResponse$ === "object");
assert(typeof MicrosoftOAuthConfigurationInput$ === "object");
assert(typeof MicrosoftOAuthConfigurationOutput$ === "object");
assert(typeof OAuthCredentialProviderConfigurationInput$ === "object");
assert(typeof OAuthCredentialProviderConfigurationOutput$ === "object");
assert(typeof OAuthDiscovery$ === "object");
assert(typeof OAuthVendorConfigurationInput$ === "object");
assert(typeof OAuthVendorConfigurationOutput$ === "object");
assert(typeof OktaOAuthConfigurationInput$ === "object");
assert(typeof OktaOAuthConfigurationOutput$ === "object");
assert(typeof OnBehalfOfTokenExchangeConfigurationInput$ === "object");
assert(typeof OnBehalfOfTokenExchangeConfigurationOutput$ === "object");
assert(typeof ProviderEncryptionConfiguration$ === "object");
assert(typeof SalesforceOAuthConfigurationInput$ === "object");
assert(typeof SalesforceOAuthConfigurationOutput$ === "object");
assert(typeof SecretReference$ === "object");
assert(typeof SlackOAuthConfigurationInput$ === "object");
assert(typeof SlackOAuthConfigurationOutput$ === "object");
assert(typeof SubjectTokenSourceConfiguration$ === "object");
assert(typeof TagResourceRequest$ === "object");
assert(typeof TagResourceResponse$ === "object");
assert(typeof TokenExchangeActorConfigurationInput$ === "object");
assert(typeof TokenExchangeActorConfigurationOutput$ === "object");
assert(typeof TokenExchangeRequesterConfigurationInput$ === "object");
assert(typeof TokenExchangeRequesterConfigurationOutput$ === "object");
assert(typeof UntagResourceRequest$ === "object");
assert(typeof UntagResourceResponse$ === "object");
assert(typeof UpdateCredentialProviderPoolRequest$ === "object");
assert(typeof UpdateCredentialProviderPoolResponse$ === "object");
assert(typeof UpdateCredentialProviderRequest$ === "object");
assert(typeof UpdateCredentialProviderResponse$ === "object");
// enums
assert(typeof AccessDeniedReason === "object");
assert(typeof ActorTokenContent === "object");
assert(typeof ClientAuthenticationMethod === "object");
assert(typeof ClientSecretSource === "object");
assert(typeof ConflictExceptionReason === "object");
assert(typeof EncryptionSource === "object");
assert(typeof GrantType === "object");
assert(typeof ProviderStatus === "object");
assert(typeof ProviderType === "object");
assert(typeof SecretSource === "object");
assert(typeof Status === "object");
assert(typeof ValidationExceptionReason === "object");
// errors
assert(AccessDeniedException.prototype instanceof CredentialBrokerControlServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof CredentialBrokerControlServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof CredentialBrokerControlServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof CredentialBrokerControlServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof CredentialBrokerControlServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof CredentialBrokerControlServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof CredentialBrokerControlServiceException);
assert(typeof ValidationException$ === "object");
assert(CredentialBrokerControlServiceException.prototype instanceof Error);
// waiters
assert(typeof waitForCredentialProviderDeleted === "function");
assert(typeof waitForCredentialProviderPoolDeleted === "function");
assert(typeof waitForCredentialProviderPoolReady === "function");
assert(typeof waitForCredentialProviderReady === "function");
assert(typeof waitUntilCredentialProviderDeleted === "function");
assert(typeof waitUntilCredentialProviderPoolDeleted === "function");
assert(typeof waitUntilCredentialProviderPoolReady === "function");
assert(typeof waitUntilCredentialProviderReady === "function");
// paginators
assert(typeof paginateListCredentialProviderPools === "function");
assert(typeof paginateListCredentialProviders === "function");
console.log(`CredentialBrokerControl index test passed.`);
