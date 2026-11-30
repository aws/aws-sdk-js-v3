import {
  AccessDeniedException,
  AccessDeniedException$,
  AccessDeniedReason,
  CompleteOAuthSessionBinding$,
  CompleteOAuthSessionBindingCommand,
  CompleteOAuthSessionBindingRequest$,
  CompleteOAuthSessionBindingResponse$,
  ConflictException,
  ConflictException$,
  ConflictExceptionReason,
  CredentialBroker,
  CredentialBrokerClient,
  CredentialBrokerServiceException,
  GetApiKey$,
  GetApiKeyCommand,
  GetApiKeyRequest$,
  GetApiKeyResponse$,
  GetOAuthToken$,
  GetOAuthTokenCommand,
  GetOAuthTokenRequest$,
  GetOAuthTokenResponse$,
  GrantType,
  InternalServerException,
  InternalServerException$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  ServiceUnavailableException,
  ServiceUnavailableException$,
  SessionStatus,
  StartOAuthSession$,
  StartOAuthSessionCommand,
  StartOAuthSessionRequest$,
  StartOAuthSessionResponse$,
  ThrottlingException,
  ThrottlingException$,
  ValidationException,
  ValidationException$,
  ValidationExceptionReason,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof CredentialBrokerClient === "function");
assert(typeof CredentialBroker === "function");
// commands
assert(typeof CompleteOAuthSessionBindingCommand === "function");
assert(typeof CompleteOAuthSessionBinding$ === "object");
assert(typeof GetApiKeyCommand === "function");
assert(typeof GetApiKey$ === "object");
assert(typeof GetOAuthTokenCommand === "function");
assert(typeof GetOAuthToken$ === "object");
assert(typeof StartOAuthSessionCommand === "function");
assert(typeof StartOAuthSession$ === "object");
// structural schemas
assert(typeof CompleteOAuthSessionBindingRequest$ === "object");
assert(typeof CompleteOAuthSessionBindingResponse$ === "object");
assert(typeof GetApiKeyRequest$ === "object");
assert(typeof GetApiKeyResponse$ === "object");
assert(typeof GetOAuthTokenRequest$ === "object");
assert(typeof GetOAuthTokenResponse$ === "object");
assert(typeof StartOAuthSessionRequest$ === "object");
assert(typeof StartOAuthSessionResponse$ === "object");
// enums
assert(typeof AccessDeniedReason === "object");
assert(typeof ConflictExceptionReason === "object");
assert(typeof GrantType === "object");
assert(typeof SessionStatus === "object");
assert(typeof ValidationExceptionReason === "object");
// errors
assert(AccessDeniedException.prototype instanceof CredentialBrokerServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof CredentialBrokerServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof CredentialBrokerServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof CredentialBrokerServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof CredentialBrokerServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ServiceUnavailableException.prototype instanceof CredentialBrokerServiceException);
assert(typeof ServiceUnavailableException$ === "object");
assert(ThrottlingException.prototype instanceof CredentialBrokerServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof CredentialBrokerServiceException);
assert(typeof ValidationException$ === "object");
assert(CredentialBrokerServiceException.prototype instanceof Error);
console.log(`CredentialBroker index test passed.`);
