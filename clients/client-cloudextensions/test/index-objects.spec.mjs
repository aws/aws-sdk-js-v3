import {
  AccessDeniedException,
  AccessDeniedException$,
  AccessModeType,
  ArraySetting$,
  Authentication$,
  AwsServiceCapability$,
  BooleanSetting$,
  Capability$,
  CapabilityDefinition$,
  CloudExtensions,
  CloudExtensionsClient,
  CloudExtensionsServiceException,
  Conflict$,
  ConflictException,
  ConflictException$,
  CreateModeType,
  CreateProfile$,
  CreateProfileCommand,
  CreateProfileEntry$,
  CreateProfileEntryCommand,
  CreateProfileEntryInput$,
  CreateProfileEntryOutput$,
  CreateProfileInput$,
  CreateProfileOutput$,
  DeleteProfile$,
  DeleteProfileCommand,
  DeleteProfileEntry$,
  DeleteProfileEntryCommand,
  DeleteProfileEntryInput$,
  DeleteProfileInput$,
  DependencyStateConflict$,
  DuplicateValueConflict$,
  ExecCapability$,
  ExtensionConfiguration$,
  ExtensionDefaults$,
  ExtensionKey$,
  ExtensionSummary$,
  FieldConstraint$,
  FileSystemCapability$,
  FloatSetting$,
  FormatType,
  GetExtension$,
  GetExtensionCommand,
  GetExtensionInput$,
  GetExtensionOutput$,
  GetProfile$,
  GetProfileCommand,
  GetProfileEntry$,
  GetProfileEntryCommand,
  GetProfileEntryInput$,
  GetProfileEntryOutput$,
  GetProfileInput$,
  GetProfileOutput$,
  GroupSetting$,
  HttpInterfaceDefaults$,
  HttpInterfaceOptions$,
  IntegerSetting$,
  Interface$,
  InterfaceDefaults$,
  InterfaceOptions$,
  InternalServerException,
  InternalServerException$,
  ListExtensions$,
  ListExtensionsCommand,
  ListExtensionsInput$,
  ListExtensionsOutput$,
  ListExtensionVersions$,
  ListExtensionVersionsCommand,
  ListExtensionVersionsInput$,
  ListExtensionVersionsOutput$,
  ListProfileEntries$,
  ListProfileEntriesCommand,
  ListProfileEntriesInput$,
  ListProfileEntriesOutput$,
  ListProfiles$,
  ListProfilesCommand,
  ListProfilesInput$,
  ListProfilesOutput$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceInput$,
  ListTagsForResourceOutput$,
  paginateListExtensions,
  paginateListExtensionVersions,
  paginateListProfileEntries,
  paginateListProfiles,
  ProfileEntrySummary$,
  ProfileSummary$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceStateConflict$,
  RuntimeCredentials$,
  SecretKey$,
  SemanticError$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  Setting$,
  SettingDefinition$,
  StringSetting$,
  TagResource$,
  TagResourceCommand,
  TagResourceInput$,
  TagResourceOutput$,
  ThrottlingException,
  ThrottlingException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceInput$,
  UntagResourceOutput$,
  UpdateProfile$,
  UpdateProfileCommand,
  UpdateProfileEntry$,
  UpdateProfileEntryCommand,
  UpdateProfileEntryInput$,
  UpdateProfileEntryOutput$,
  UpdateProfileInput$,
  UpdateProfileOutput$,
  UpdateStrategy,
  ValidationError$,
  ValidationException,
  ValidationException$,
  ValidationExceptionReason,
  VersionPolicy$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof CloudExtensionsClient === "function");
assert(typeof CloudExtensions === "function");
// commands
assert(typeof CreateProfileCommand === "function");
assert(typeof CreateProfile$ === "object");
assert(typeof CreateProfileEntryCommand === "function");
assert(typeof CreateProfileEntry$ === "object");
assert(typeof DeleteProfileCommand === "function");
assert(typeof DeleteProfile$ === "object");
assert(typeof DeleteProfileEntryCommand === "function");
assert(typeof DeleteProfileEntry$ === "object");
assert(typeof GetExtensionCommand === "function");
assert(typeof GetExtension$ === "object");
assert(typeof GetProfileCommand === "function");
assert(typeof GetProfile$ === "object");
assert(typeof GetProfileEntryCommand === "function");
assert(typeof GetProfileEntry$ === "object");
assert(typeof ListExtensionsCommand === "function");
assert(typeof ListExtensions$ === "object");
assert(typeof ListExtensionVersionsCommand === "function");
assert(typeof ListExtensionVersions$ === "object");
assert(typeof ListProfileEntriesCommand === "function");
assert(typeof ListProfileEntries$ === "object");
assert(typeof ListProfilesCommand === "function");
assert(typeof ListProfiles$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateProfileCommand === "function");
assert(typeof UpdateProfile$ === "object");
assert(typeof UpdateProfileEntryCommand === "function");
assert(typeof UpdateProfileEntry$ === "object");
// structural schemas
assert(typeof ArraySetting$ === "object");
assert(typeof Authentication$ === "object");
assert(typeof AwsServiceCapability$ === "object");
assert(typeof BooleanSetting$ === "object");
assert(typeof Capability$ === "object");
assert(typeof CapabilityDefinition$ === "object");
assert(typeof Conflict$ === "object");
assert(typeof CreateProfileEntryInput$ === "object");
assert(typeof CreateProfileEntryOutput$ === "object");
assert(typeof CreateProfileInput$ === "object");
assert(typeof CreateProfileOutput$ === "object");
assert(typeof DeleteProfileEntryInput$ === "object");
assert(typeof DeleteProfileInput$ === "object");
assert(typeof DependencyStateConflict$ === "object");
assert(typeof DuplicateValueConflict$ === "object");
assert(typeof ExecCapability$ === "object");
assert(typeof ExtensionConfiguration$ === "object");
assert(typeof ExtensionDefaults$ === "object");
assert(typeof ExtensionKey$ === "object");
assert(typeof ExtensionSummary$ === "object");
assert(typeof FieldConstraint$ === "object");
assert(typeof FileSystemCapability$ === "object");
assert(typeof FloatSetting$ === "object");
assert(typeof GetExtensionInput$ === "object");
assert(typeof GetExtensionOutput$ === "object");
assert(typeof GetProfileEntryInput$ === "object");
assert(typeof GetProfileEntryOutput$ === "object");
assert(typeof GetProfileInput$ === "object");
assert(typeof GetProfileOutput$ === "object");
assert(typeof GroupSetting$ === "object");
assert(typeof HttpInterfaceDefaults$ === "object");
assert(typeof HttpInterfaceOptions$ === "object");
assert(typeof IntegerSetting$ === "object");
assert(typeof Interface$ === "object");
assert(typeof InterfaceDefaults$ === "object");
assert(typeof InterfaceOptions$ === "object");
assert(typeof ListExtensionsInput$ === "object");
assert(typeof ListExtensionsOutput$ === "object");
assert(typeof ListExtensionVersionsInput$ === "object");
assert(typeof ListExtensionVersionsOutput$ === "object");
assert(typeof ListProfileEntriesInput$ === "object");
assert(typeof ListProfileEntriesOutput$ === "object");
assert(typeof ListProfilesInput$ === "object");
assert(typeof ListProfilesOutput$ === "object");
assert(typeof ListTagsForResourceInput$ === "object");
assert(typeof ListTagsForResourceOutput$ === "object");
assert(typeof ProfileEntrySummary$ === "object");
assert(typeof ProfileSummary$ === "object");
assert(typeof ResourceStateConflict$ === "object");
assert(typeof RuntimeCredentials$ === "object");
assert(typeof SecretKey$ === "object");
assert(typeof SemanticError$ === "object");
assert(typeof Setting$ === "object");
assert(typeof SettingDefinition$ === "object");
assert(typeof StringSetting$ === "object");
assert(typeof TagResourceInput$ === "object");
assert(typeof TagResourceOutput$ === "object");
assert(typeof UntagResourceInput$ === "object");
assert(typeof UntagResourceOutput$ === "object");
assert(typeof UpdateProfileEntryInput$ === "object");
assert(typeof UpdateProfileEntryOutput$ === "object");
assert(typeof UpdateProfileInput$ === "object");
assert(typeof UpdateProfileOutput$ === "object");
assert(typeof ValidationError$ === "object");
assert(typeof VersionPolicy$ === "object");
// enums
assert(typeof AccessModeType === "object");
assert(typeof CreateModeType === "object");
assert(typeof FormatType === "object");
assert(typeof UpdateStrategy === "object");
assert(typeof ValidationExceptionReason === "object");
// errors
assert(AccessDeniedException.prototype instanceof CloudExtensionsServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof CloudExtensionsServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof CloudExtensionsServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof CloudExtensionsServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof CloudExtensionsServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof CloudExtensionsServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof CloudExtensionsServiceException);
assert(typeof ValidationException$ === "object");
assert(CloudExtensionsServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateListExtensionVersions === "function");
assert(typeof paginateListExtensions === "function");
assert(typeof paginateListProfileEntries === "function");
assert(typeof paginateListProfiles === "function");
console.log(`CloudExtensions index test passed.`);
