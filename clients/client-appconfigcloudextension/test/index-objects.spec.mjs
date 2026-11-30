import {
  AccessDeniedException,
  AccessDeniedException$,
  AccessDeniedReason,
  AppConfigCloudExtension,
  AppConfigCloudExtensionClient,
  AppConfigCloudExtensionServiceException,
  BadGatewayException,
  BadGatewayException$,
  BadGatewayReason,
  Constraint$,
  EnumConstraint$,
  FieldConstraint$,
  FlagAttributeValue$,
  GetConfiguration$,
  GetConfigurationCommand,
  GetConfigurationRequest$,
  GetConfigurationResponse$,
  GetFlag$,
  GetFlagCommand,
  GetFlagRequest$,
  GetFlagResponse$,
  InternalServerException,
  InternalServerException$,
  LengthConstraint$,
  LoopDetectedException,
  LoopDetectedException$,
  PatternConstraint$,
  RangeConstraint$,
  RequestEntityTooLargeException,
  RequestEntityTooLargeException$,
  SemanticError$,
  ServiceUnavailableException,
  ServiceUnavailableException$,
  ServiceUnavailableReason,
  ThrottlingException,
  ThrottlingException$,
  ThrottlingReason,
  TypeConstraint$,
  UpgradeRequiredException,
  UpgradeRequiredException$,
  UpgradeRequiredReason,
  ValidationError$,
  ValidationException,
  ValidationException$,
  ValidationExceptionReason,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof AppConfigCloudExtensionClient === "function");
assert(typeof AppConfigCloudExtension === "function");
// commands
assert(typeof GetConfigurationCommand === "function");
assert(typeof GetConfiguration$ === "object");
assert(typeof GetFlagCommand === "function");
assert(typeof GetFlag$ === "object");
// structural schemas
assert(typeof Constraint$ === "object");
assert(typeof EnumConstraint$ === "object");
assert(typeof FieldConstraint$ === "object");
assert(typeof FlagAttributeValue$ === "object");
assert(typeof GetConfigurationRequest$ === "object");
assert(typeof GetConfigurationResponse$ === "object");
assert(typeof GetFlagRequest$ === "object");
assert(typeof GetFlagResponse$ === "object");
assert(typeof LengthConstraint$ === "object");
assert(typeof PatternConstraint$ === "object");
assert(typeof RangeConstraint$ === "object");
assert(typeof SemanticError$ === "object");
assert(typeof TypeConstraint$ === "object");
assert(typeof ValidationError$ === "object");
// enums
assert(typeof AccessDeniedReason === "object");
assert(typeof BadGatewayReason === "object");
assert(typeof ServiceUnavailableReason === "object");
assert(typeof ThrottlingReason === "object");
assert(typeof UpgradeRequiredReason === "object");
assert(typeof ValidationExceptionReason === "object");
// errors
assert(AccessDeniedException.prototype instanceof AppConfigCloudExtensionServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(BadGatewayException.prototype instanceof AppConfigCloudExtensionServiceException);
assert(typeof BadGatewayException$ === "object");
assert(InternalServerException.prototype instanceof AppConfigCloudExtensionServiceException);
assert(typeof InternalServerException$ === "object");
assert(LoopDetectedException.prototype instanceof AppConfigCloudExtensionServiceException);
assert(typeof LoopDetectedException$ === "object");
assert(RequestEntityTooLargeException.prototype instanceof AppConfigCloudExtensionServiceException);
assert(typeof RequestEntityTooLargeException$ === "object");
assert(ServiceUnavailableException.prototype instanceof AppConfigCloudExtensionServiceException);
assert(typeof ServiceUnavailableException$ === "object");
assert(ThrottlingException.prototype instanceof AppConfigCloudExtensionServiceException);
assert(typeof ThrottlingException$ === "object");
assert(UpgradeRequiredException.prototype instanceof AppConfigCloudExtensionServiceException);
assert(typeof UpgradeRequiredException$ === "object");
assert(ValidationException.prototype instanceof AppConfigCloudExtensionServiceException);
assert(typeof ValidationException$ === "object");
assert(AppConfigCloudExtensionServiceException.prototype instanceof Error);
console.log(`AppConfigCloudExtension index test passed.`);
