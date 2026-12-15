// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type { AccessModeType, CreateModeType, FormatType, UpdateStrategy } from "./enums";

/**
 * Requests permission to call AWS service APIs.
 * @public
 */
export interface AwsServiceCapability {
  /**
   * A map of AWS service names to the list of API operations the extension is allowed to invoke.
   * @public
   */
  services: Record<string, string[]> | undefined;
}

/**
 * Requests permission to execute a host command.
 * @public
 */
export interface ExecCapability {
  /**
   * The command to execute.
   * @public
   */
  command: string | undefined;

  /**
   * Arguments passed to the command.
   * @public
   */
  args?: string[] | undefined;

  /**
   * Maximum time in seconds the command is allowed to run before being terminated.
   * @public
   */
  timeoutInSeconds?: number | undefined;
}

/**
 * Requests access to the host filesystem. The extension can read from or write to specified paths.
 * @public
 */
export interface FileSystemCapability {
  /**
   * A base directory path. If provided, grants access to this directory and its contents.
   * @public
   */
  directory?: string | undefined;

  /**
   * Specific file paths to grant access to. Use when access to individual files is needed rather than an entire directory.
   * @public
   */
  paths?: string[] | undefined;

  /**
   * The level of filesystem access requested.
   * @public
   */
  accessMode: AccessModeType | undefined;

  /**
   * Controls the visibility of files created by the extension. Required when accessMode is READ_WRITE.
   * @public
   */
  createMode?: CreateModeType | undefined;
}

/**
 * The definition for a requested capability. Exactly one member must be set, indicating the capability type.
 * @public
 */
export type CapabilityDefinition =
  | CapabilityDefinition.AwsMember
  | CapabilityDefinition.ExecMember
  | CapabilityDefinition.FilesystemMember
  | CapabilityDefinition.$UnknownMember;

/**
 * @public
 */
export namespace CapabilityDefinition {
  /**
   * Access to the host filesystem.
   * @public
   */
  export interface FilesystemMember {
    filesystem: FileSystemCapability;
    aws?: never;
    exec?: never;
    $unknown?: never;
  }

  /**
   * Permission to call AWS service APIs.
   * @public
   */
  export interface AwsMember {
    filesystem?: never;
    aws: AwsServiceCapability;
    exec?: never;
    $unknown?: never;
  }

  /**
   * Permission to execute a host command.
   * @public
   */
  export interface ExecMember {
    filesystem?: never;
    aws?: never;
    exec: ExecCapability;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    filesystem?: never;
    aws?: never;
    exec?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    filesystem: (value: FileSystemCapability) => T;
    aws: (value: AwsServiceCapability) => T;
    exec: (value: ExecCapability) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Specification for a boolean-typed setting.
 * @public
 */
export interface BooleanSetting {
  /**
   * The default value used when the deployer does not provide one.
   * @public
   */
  default?: boolean | undefined;
}

/**
 * Specification for a floating-point-typed setting.
 * @public
 */
export interface FloatSetting {
  /**
   * The default value used when the deployer does not provide one.
   * @public
   */
  default?: number | undefined;

  /**
   * The smallest allowed value, inclusive.
   * @public
   */
  min?: number | undefined;

  /**
   * The largest allowed value, inclusive. Must be at least min.
   * @public
   */
  max?: number | undefined;
}

/**
 * Declares a host capability that an extension requires. Capabilities must be explicitly approved by the deployer before the extension
 * can use them.
 * @public
 */
export interface Capability {
  /**
   * A unique identifier for this capability within the extension's configuration.
   * @public
   */
  id: string | undefined;

  /**
   * A description of why the extension needs this capability and how it will be used.
   * @public
   */
  purpose: string | undefined;

  /**
   * Whether this capability is mandatory for the extension to function. Defaults to false.
   * @public
   */
  required?: boolean | undefined;

  /**
   * The type-specific details of the requested capability.
   * @public
   */
  definition: CapabilityDefinition | undefined;
}

/**
 * Specification for an integer-typed setting.
 * @public
 */
export interface IntegerSetting {
  /**
   * The default value used when the deployer does not provide one.
   * @public
   */
  default?: number | undefined;

  /**
   * The smallest allowed value, inclusive.
   * @public
   */
  min?: number | undefined;

  /**
   * The largest allowed value, inclusive. Must be at least min.
   * @public
   */
  max?: number | undefined;
}

/**
 * Specification for a string-typed setting.
 * @public
 */
export interface StringSetting {
  /**
   * The default value used when the deployer does not provide one.
   * @public
   */
  default?: string | undefined;

  /**
   * A named format constraint that implies additional validation (e.g. 'arn' or 'filepath').
   * @public
   */
  format?: FormatType | undefined;

  /**
   * A regular expression the value must match.
   * @public
   */
  pattern?: string | undefined;

  /**
   * An explicit list of allowed values. The deployer must choose from this set.
   * @public
   */
  enum?: string[] | undefined;

  /**
   * The shortest length the value may have.
   * @public
   */
  minLength?: number | undefined;

  /**
   * The longest length the value may have. Must be greater than 0 and at least minLength.
   * @public
   */
  maxLength?: number | undefined;
}

/**
 * A SigV4 secret key, supplied inline or by reference to a Secrets Manager secret. Exactly one member must be set.
 * @public
 */
export type SecretKey =
  | SecretKey.LiteralMember
  | SecretKey.ReferenceMember
  | SecretKey.$UnknownMember;

/**
 * @public
 */
export namespace SecretKey {
  /**
   * The secret key value supplied inline. Returned unmasked only in the create or update response that sets or rotates it; masked
   * everywhere else.
   * @public
   */
  export interface LiteralMember {
    literal: string;
    reference?: never;
    $unknown?: never;
  }

  /**
   * The ARN of a Secrets Manager secret holding the secret key.
   * @public
   */
  export interface ReferenceMember {
    literal?: never;
    reference: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    literal?: never;
    reference?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    literal: (value: string) => T;
    reference: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A SigV4 key clients use to interact with an extension interface.
 * @public
 */
export interface ExtensionKey {
  /**
   * The service-generated SigV4 access key id. Set by the service; a value supplied in a request is ignored.
   * @public
   */
  accessKeyId?: string | undefined;

  /**
   * The SigV4 secret key, supplied inline or by reference to a Secrets Manager secret. If omitted, the service generates a literal; an
   * update that supplies no secret key rotates it.
   * @public
   */
  secretKey?: SecretKey | undefined;
}

/**
 * Verifies clients against the Cloud Extensions Runtime's own AWS credentials. Works only when the credential source returns the same
 * credentials to every process that reads it, such as an instance profile, an ECS task role, a Lambda function's environment, or static
 * keys in a shared credentials file. Credentials minted separately for each reader, such as from an assumed-role, IAM Identity Center, or
 * web identity profile, can't be verified.
 * @public
 */
export interface RuntimeCredentials {}

/**
 * Controls how clients identify themselves when interacting with an extension.
 * @public
 */
export type Authentication =
  | Authentication.ExtensionKeyMember
  | Authentication.NoneMember
  | Authentication.RuntimeCredentialsMember
  | Authentication.$UnknownMember;

/**
 * @public
 */
export namespace Authentication {
  /**
   * Whether clients may interact with the extension interface without authenticating.
   * @public
   */
  export interface NoneMember {
    none: boolean;
    runtimeCredentials?: never;
    extensionKey?: never;
    $unknown?: never;
  }

  /**
   * Clients sign requests with SigV4 using the AWS credentials the Cloud Extensions Runtime gets from its environment.
   * @public
   */
  export interface RuntimeCredentialsMember {
    none?: never;
    runtimeCredentials: RuntimeCredentials;
    extensionKey?: never;
    $unknown?: never;
  }

  /**
   * Clients sign requests with SigV4 using a key the service issues.
   * @public
   */
  export interface ExtensionKeyMember {
    none?: never;
    runtimeCredentials?: never;
    extensionKey: ExtensionKey;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    none?: never;
    runtimeCredentials?: never;
    extensionKey?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    none: (value: boolean) => T;
    runtimeCredentials: (value: RuntimeCredentials) => T;
    extensionKey: (value: ExtensionKey) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A resource the request depends on is in a state that doesn't allow the request.
 * @public
 */
export interface DependencyStateConflict {
  /**
   * The dependency causing the conflict.
   * @public
   */
  dependency?: string | undefined;

  /**
   * An identifier for the conflicting dependency.
   * @public
   */
  identifier?: string | undefined;

  /**
   * The state of the dependency that conflicts with the request.
   * @public
   */
  state?: string | undefined;

  /**
   * The problem caused by the dependency's state.
   * @public
   */
  problem?: string | undefined;
}

/**
 * A field that must be unique has a value another resource already uses.
 * @public
 */
export interface DuplicateValueConflict {
  /**
   * The name of the field causing a conflict.
   * @public
   */
  field: string | undefined;

  /**
   * The value of the conflicting field.
   * @public
   */
  value: string | undefined;

  /**
   * The identifier of the conflicting item.
   * @public
   */
  conflictsWith?: string | undefined;
}

/**
 * The target resource's state doesn't allow the request.
 * @public
 */
export interface ResourceStateConflict {
  /**
   * The state of the resource that conflicts with the request.
   * @public
   */
  state?: string | undefined;

  /**
   * The problem caused by the resource's state.
   * @public
   */
  problem?: string | undefined;
}

/**
 * What a request conflicts with. Exactly one member is set.
 * @public
 */
export type Conflict =
  | Conflict.DependencyStateMember
  | Conflict.DuplicateValueMember
  | Conflict.ResourceStateMember
  | Conflict.$UnknownMember;

/**
 * @public
 */
export namespace Conflict {
  /**
   * Another resource already has the value the request gives a field that must be unique, such as a profile's name.
   * @public
   */
  export interface DuplicateValueMember {
    duplicateValue: DuplicateValueConflict;
    resourceState?: never;
    dependencyState?: never;
    $unknown?: never;
  }

  /**
   * The target resource's state doesn't allow the request.
   * @public
   */
  export interface ResourceStateMember {
    duplicateValue?: never;
    resourceState: ResourceStateConflict;
    dependencyState?: never;
    $unknown?: never;
  }

  /**
   * A resource the request depends on is in a state that doesn't allow the request, such as a draft revised after the caller read its
   * draftRevision.
   * @public
   */
  export interface DependencyStateMember {
    duplicateValue?: never;
    resourceState?: never;
    dependencyState: DependencyStateConflict;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    duplicateValue?: never;
    resourceState?: never;
    dependencyState?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    duplicateValue: (value: DuplicateValueConflict) => T;
    resourceState: (value: ResourceStateConflict) => T;
    dependencyState: (value: DependencyStateConflict) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Identifies the extension and optionally a specific version to retrieve.
 * @public
 */
export interface GetExtensionInput {
  /**
   * The id of the extension, such as aws:secretsmanager.
   * @public
   */
  identifier: string | undefined;

  /**
   * The version to retrieve. Omit it to retrieve the latest release.
   * @public
   */
  extensionVersion?: string | undefined;
}

/**
 * Declares an HTTP interface that an extension serves to clients.
 * @public
 */
export interface Interface {
  /**
   * A unique identifier for this interface within the extension's configuration.
   * @public
   */
  id: string | undefined;
}

/**
 * A field whose value failed a constraint.
 * @public
 */
export interface FieldConstraint {
  /**
   * The path of the field that failed validation, with nested members joined by dots, such as `versionPolicy.versionSelector`.
   * @public
   */
  field?: string | undefined;

  /**
   * The value the constraint evaluated: the field's value, or its length when the constraint is len.
   * @public
   */
  value?: string | undefined;

  /**
   * The reason why the field's value is invalid.
   * @public
   */
  constraint?: string | undefined;

  /**
   * Where each of the constraint's values came from, when any was read from another field. Each entry is the path of that field, or a
   * \{label\} such as \{account.maxExtensionSize\} for a value the caller doesn't set.
   * @public
   */
  constraintValuesFrom?: string[] | undefined;
}

/**
 * A problem with the request that a single field constraint doesn't describe.
 * @public
 */
export interface SemanticError {
  /**
   * An uppercase code naming the problem, such as `UNKNOWN_CAPABILITY` or `REQUIRES_EXACTLY_ONE_MEMBER`.
   * @public
   */
  problem: string | undefined;

  /**
   * The field or item the problem applies to, such as `approve` or `nextToken`.
   * @public
   */
  item?: string | undefined;

  /**
   * The value that caused the problem, when there is one.
   * @public
   */
  value?: string | undefined;
}

/**
 * One reason a request failed validation. Exactly one member is set.
 * @public
 */
export type ValidationError =
  | ValidationError.FieldConstraintMember
  | ValidationError.SemanticErrorMember
  | ValidationError.$UnknownMember;

/**
 * @public
 */
export namespace ValidationError {
  /**
   * A field's value failed a constraint, such as a length limit or a pattern.
   * @public
   */
  export interface FieldConstraintMember {
    fieldConstraint: FieldConstraint;
    semanticError?: never;
    $unknown?: never;
  }

  /**
   * The request has a problem that a single constraint doesn't describe, such as an approve entry that names no capability, or an expired
   * nextToken.
   * @public
   */
  export interface SemanticErrorMember {
    fieldConstraint?: never;
    semanticError: SemanticError;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    fieldConstraint?: never;
    semanticError?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    fieldConstraint: (value: FieldConstraint) => T;
    semanticError: (value: SemanticError) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Pagination parameters.
 * @public
 */
export interface ListExtensionsInput {
  /**
   * The maximum number of extensions to return in one page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token returned by a previous call, to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary view of a released extension, returned in list operations.
 * @public
 */
export interface ExtensionSummary {
  /**
   * The extension's id, in the form namespace:name, such as aws:secretsmanager.
   * @public
   */
  id: string | undefined;

  /**
   * The extension's display name.
   * @public
   */
  displayName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the extension.
   * @public
   */
  arn: string | undefined;

  /**
   * The semantic version of this release.
   * @public
   */
  version: string | undefined;

  /**
   * A short summary of what the extension does, suitable for a catalog listing.
   * @public
   */
  overview?: string | undefined;

  /**
   * A link to external documentation for this extension.
   * @public
   */
  documentationLink?: string | undefined;

  /**
   * Author-provided notes describing what changed in this release.
   * @public
   */
  releaseNotes?: string | undefined;

  /**
   * The timestamp when this version was released.
   * @public
   */
  releasedAt: Date | undefined;
}

/**
 * A page of extensions.
 * @public
 */
export interface ListExtensionsOutput {
  /**
   * The latest version of each extension in this page of results.
   * @public
   */
  items: ExtensionSummary[] | undefined;

  /**
   * A token to retrieve the next page of results. Absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The extension whose versions to list, with an optional filter and pagination parameters.
 * @public
 */
export interface ListExtensionVersionsInput {
  /**
   * The id of the extension whose versions to list.
   * @public
   */
  identifier: string | undefined;

  /**
   * Optional selector that limits the results to matching versions, such as `1.x.x`.
   * @public
   */
  versionSelector?: string | undefined;

  /**
   * The maximum number of versions to return in one page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token returned by a previous call, to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A page of extension versions.
 * @public
 */
export interface ListExtensionVersionsOutput {
  /**
   * The versions in this page of results, newest first.
   * @public
   */
  items: ExtensionSummary[] | undefined;

  /**
   * A token to retrieve the next page of results. Absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * The ARN of the profile or profile entry whose tags to list.
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * The resource's tags.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Default options for the HTTP interfaces of the extensions in this profile.
 * @public
 */
export interface HttpInterfaceDefaults {
  /**
   * The default authentication for clients calling an HTTP interface. Applies unless the profile entry sets authentication in that
   * interface's options.
   * @public
   */
  authentication?: Authentication | undefined;
}

/**
 * Default interface options, with one member per interface type. Each member applies to every interface of that type unless the profile
 * entry sets the same option in that interface's options.
 * @public
 */
export interface InterfaceDefaults {
  /**
   * Default options for HTTP interfaces.
   * @public
   */
  http?: HttpInterfaceDefaults | undefined;
}

/**
 * Default runtime settings for the profile entries in this profile.
 * @public
 */
export interface ExtensionDefaults {
  /**
   * The IAM role an extension should assume when calling AWS services. This role must be assumable by the Cloud Extensions Runtime's
   * principal. On update, an empty string removes the default role.
   * @public
   */
  executionRole?: string | undefined;

  /**
   * Default options for the interfaces of the extensions in this profile, by interface type.
   * @public
   */
  interfaceDefaults?: InterfaceDefaults | undefined;
}

/**
 * The properties for the new profile.
 * @public
 */
export interface CreateProfileInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the request is processed at most once.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The name of the profile. Must be unique within the account.
   * @public
   */
  name: string | undefined;

  /**
   * A human-readable description of the profile's purpose or target environment.
   * @public
   */
  description?: string | undefined;

  /**
   * Default values used by the extensions in this profile. These can be overridden at the profile entry level.
   * @public
   */
  extensionDefaults?: ExtensionDefaults | undefined;

  /**
   * Tags to assign to the profile.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * A profile represents a deployment target — the configuration context in which extensions run. Profiles own profile entries that bind
 * specific extensions to the profile's execution environment.
 * @public
 */
export interface CreateProfileOutput {
  /**
   * The service-generated id of the profile.
   * @public
   */
  id: string | undefined;

  /**
   * The name of the profile.
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the profile.
   * @public
   */
  arn: string | undefined;

  /**
   * The number of entries in this profile.
   * @public
   */
  entryCount: number | undefined;

  /**
   * When the profile was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the profile was last updated. Equal to createdAt until the first update.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * A human-readable description of this profile's purpose or target environment.
   * @public
   */
  description?: string | undefined;

  /**
   * Default values used by the extensions in this profile. These can be overridden at the profile entry level.
   * @public
   */
  extensionDefaults?: ExtensionDefaults | undefined;
}

/**
 * Identifies the profile to delete.
 * @public
 */
export interface DeleteProfileInput {
  /**
   * The identifier (id or name) of the profile to delete.
   * @public
   */
  identifier: string | undefined;
}

/**
 * Identifies the profile to retrieve.
 * @public
 */
export interface GetProfileInput {
  /**
   * The identifier (id or name) of the profile.
   * @public
   */
  identifier: string | undefined;
}

/**
 * A profile represents a deployment target — the configuration context in which extensions run. Profiles own profile entries that bind
 * specific extensions to the profile's execution environment.
 * @public
 */
export interface GetProfileOutput {
  /**
   * The service-generated id of the profile.
   * @public
   */
  id: string | undefined;

  /**
   * The name of the profile.
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the profile.
   * @public
   */
  arn: string | undefined;

  /**
   * The number of entries in this profile.
   * @public
   */
  entryCount: number | undefined;

  /**
   * When the profile was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the profile was last updated. Equal to createdAt until the first update.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * A human-readable description of this profile's purpose or target environment.
   * @public
   */
  description?: string | undefined;

  /**
   * Default values used by the extensions in this profile. These can be overridden at the profile entry level.
   * @public
   */
  extensionDefaults?: ExtensionDefaults | undefined;
}

/**
 * Optional filters and pagination parameters.
 * @public
 */
export interface ListProfilesInput {
  /**
   * Optional filter to match profiles by name.
   * @public
   */
  name?: string | undefined;

  /**
   * The maximum number of profiles to return in one page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token returned by a previous call, to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary view of a profile, returned in list operations.
 * @public
 */
export interface ProfileSummary {
  /**
   * The service-generated id of the profile.
   * @public
   */
  id: string | undefined;

  /**
   * The name of the profile.
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the profile.
   * @public
   */
  arn: string | undefined;

  /**
   * The number of entries in this profile.
   * @public
   */
  entryCount: number | undefined;

  /**
   * When the profile was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the profile was last updated. Equal to createdAt until the first update.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * A page of profiles.
 * @public
 */
export interface ListProfilesOutput {
  /**
   * The profiles in this page of results.
   * @public
   */
  items: ProfileSummary[] | undefined;

  /**
   * A token to retrieve the next page of results. Absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Options for an HTTP interface of an extension.
 * @public
 */
export interface HttpInterfaceOptions {
  /**
   * How clients authenticate when calling this interface. Overrides the authentication in the profile's interfaceDefaults.
   * @public
   */
  authentication?: Authentication | undefined;

  /**
   * The path prefix under which this interface is served. Set by the service; a request that sets it is rejected.
   * @public
   */
  basePath?: string | undefined;
}

/**
 * Options for one interface of an extension. Exactly one member must be set.
 * @public
 */
export type InterfaceOptions =
  | InterfaceOptions.HttpMember
  | InterfaceOptions.$UnknownMember;

/**
 * @public
 */
export namespace InterfaceOptions {
  /**
   * Options for an HTTP interface.
   * @public
   */
  export interface HttpMember {
    http: HttpInterfaceOptions;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    http?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    http: (value: HttpInterfaceOptions) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Specifies how a profile entry selects which extension version to use.
 * @public
 */
export interface VersionPolicy {
  /**
   * The update strategy to use when a new extension version is available.
   * @public
   */
  updateStrategy?: UpdateStrategy | undefined;

  /**
   * An optional version selector that constrains which versions are eligible. If the strategy is AUTOMATIC, this allows limiting updates to
   * patches within a minor version. When MANUAL, the value must correspond to a specific Extension version
   * @public
   */
  versionSelector?: string | undefined;
}

/**
 * The profile, extension, and configuration for the new entry.
 * @public
 */
export interface CreateProfileEntryInput {
  /**
   * The identifier (id or name) of the profile to bind the extension to.
   * @public
   */
  profileIdentifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the request is processed at most once.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The id of the extension to bind, such as aws:secretsmanager.
   * @public
   */
  extensionIdentifier: string | undefined;

  /**
   * The entry's name, unique within the profile. Defaults to the name in the extension's id.
   * @public
   */
  name?: string | undefined;

  /**
   * A description of the entry's purpose.
   * @public
   */
  description?: string | undefined;

  /**
   * Per-interface options, keyed by the id of an interface the extension declares.
   * @public
   */
  interfaces?: Record<string, InterfaceOptions> | undefined;

  /**
   * The IAM role an extension assumes when calling AWS services. The role must be assumable by the Cloud Extensions Runtime's principal.
   * @public
   */
  executionRole?: string | undefined;

  /**
   * Controls which extension version this entry tracks and how it adopts new releases.
   * @public
   */
  versionPolicy?: VersionPolicy | undefined;

  /**
   * The setting values to use for this extension, as free-form JSON. Keys are the extension's setting ids and the values are validated
   * against the extension's settings definitions. A setting that is omitted or null takes its default, if it has one. A null inside an
   * array is rejected.
   * @public
   */
  settings?: __DocumentType | undefined;

  /**
   * A list of capability paths to approve. Each path must correspond to a capability instance declared by the extension.
   * @public
   */
  approve?: string[] | undefined;

  /**
   * Tags to assign to the profile entry.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * A profile entry binds an extension to a profile, defining which version to track and how the extension is configured for that
 * deployment context. Each profile can have one entry per extension.
 * @public
 */
export interface CreateProfileEntryOutput {
  /**
   * The service-generated id of the profile entry.
   * @public
   */
  id: string | undefined;

  /**
   * The name of the profile entry, unique within the profile. Defaults to the name in the extension's id.
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the profile entry.
   * @public
   */
  arn: string | undefined;

  /**
   * The id of the profile this entry belongs to.
   * @public
   */
  profileId: string | undefined;

  /**
   * The name of the profile this entry belongs to.
   * @public
   */
  profileName: string | undefined;

  /**
   * The id of the extension this entry references, such as aws:secretsmanager.
   * @public
   */
  extensionId: string | undefined;

  /**
   * The display name of the extension this entry references.
   * @public
   */
  extensionDisplayName: string | undefined;

  /**
   * Controls which extension version this entry tracks and how it adopts new releases.
   * @public
   */
  versionPolicy?: VersionPolicy | undefined;

  /**
   * The extension version the entry's version policy selects, which the Cloud Extensions Runtime runs.
   * @public
   */
  resolvedVersion?: string | undefined;

  /**
   * The extension's latest released version, whether or not the entry's version policy selects it.
   * @public
   */
  latestVersion?: string | undefined;

  /**
   * When the profile entry was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the profile entry was last updated. Equal to createdAt until the first update.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The IAM role an extension assumes when calling AWS services. The role must be assumable by the Cloud Extensions Runtime's principal.
   * @public
   */
  executionRole?: string | undefined;

  /**
   * A description of the entry's purpose.
   * @public
   */
  description?: string | undefined;

  /**
   * The setting values to use for this extension, including any applied default values. The settings will be validated against the
   * extension's settings' definitions.
   * @public
   */
  effectiveSettings?: __DocumentType | undefined;

  /**
   * A map of capability paths to their approved specifications. Capabilities must be explicitly approved before the extension can use them.
   * @public
   */
  approvedCapabilities?: Record<string, CapabilityDefinition> | undefined;

  /**
   * The profile's extension defaults. An option set in an entry's interfaces overrides the same option in the inherited interfaceDefaults.
   * @public
   */
  inherited?: ExtensionDefaults | undefined;

  /**
   * Per-interface options for this entry, keyed by the id of an interface the extension declares.
   * @public
   */
  interfaces?: Record<string, InterfaceOptions> | undefined;
}

/**
 * Identifies the profile entry to delete.
 * @public
 */
export interface DeleteProfileEntryInput {
  /**
   * The identifier of the profile entry.
   * @public
   */
  identifier: string | undefined;

  /**
   * The identifier of the owning profile.
   * @public
   */
  profileIdentifier: string | undefined;
}

/**
 * Identifies the profile entry to retrieve.
 * @public
 */
export interface GetProfileEntryInput {
  /**
   * The identifier (id or name) of the profile entry.
   * @public
   */
  identifier: string | undefined;

  /**
   * The identifier of the owning profile.
   * @public
   */
  profileIdentifier: string | undefined;
}

/**
 * A profile entry binds an extension to a profile, defining which version to track and how the extension is configured for that
 * deployment context. Each profile can have one entry per extension.
 * @public
 */
export interface GetProfileEntryOutput {
  /**
   * The service-generated id of the profile entry.
   * @public
   */
  id: string | undefined;

  /**
   * The name of the profile entry, unique within the profile. Defaults to the name in the extension's id.
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the profile entry.
   * @public
   */
  arn: string | undefined;

  /**
   * The id of the profile this entry belongs to.
   * @public
   */
  profileId: string | undefined;

  /**
   * The name of the profile this entry belongs to.
   * @public
   */
  profileName: string | undefined;

  /**
   * The id of the extension this entry references, such as aws:secretsmanager.
   * @public
   */
  extensionId: string | undefined;

  /**
   * The display name of the extension this entry references.
   * @public
   */
  extensionDisplayName: string | undefined;

  /**
   * Controls which extension version this entry tracks and how it adopts new releases.
   * @public
   */
  versionPolicy?: VersionPolicy | undefined;

  /**
   * The extension version the entry's version policy selects, which the Cloud Extensions Runtime runs.
   * @public
   */
  resolvedVersion?: string | undefined;

  /**
   * The extension's latest released version, whether or not the entry's version policy selects it.
   * @public
   */
  latestVersion?: string | undefined;

  /**
   * When the profile entry was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the profile entry was last updated. Equal to createdAt until the first update.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The IAM role an extension assumes when calling AWS services. The role must be assumable by the Cloud Extensions Runtime's principal.
   * @public
   */
  executionRole?: string | undefined;

  /**
   * A description of the entry's purpose.
   * @public
   */
  description?: string | undefined;

  /**
   * The setting values to use for this extension, including any applied default values. The settings will be validated against the
   * extension's settings' definitions.
   * @public
   */
  effectiveSettings?: __DocumentType | undefined;

  /**
   * A map of capability paths to their approved specifications. Capabilities must be explicitly approved before the extension can use them.
   * @public
   */
  approvedCapabilities?: Record<string, CapabilityDefinition> | undefined;

  /**
   * The profile's extension defaults. An option set in an entry's interfaces overrides the same option in the inherited interfaceDefaults.
   * @public
   */
  inherited?: ExtensionDefaults | undefined;

  /**
   * Per-interface options for this entry, keyed by the id of an interface the extension declares.
   * @public
   */
  interfaces?: Record<string, InterfaceOptions> | undefined;
}

/**
 * The profile whose entries to list, with pagination parameters.
 * @public
 */
export interface ListProfileEntriesInput {
  /**
   * The identifier of the profile whose entries to list.
   * @public
   */
  profileIdentifier: string | undefined;

  /**
   * The maximum number of profile entries to return in one page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token returned by a previous call, to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary view of a profile entry.
 * @public
 */
export interface ProfileEntrySummary {
  /**
   * The service-generated id of the profile entry.
   * @public
   */
  id: string | undefined;

  /**
   * The name of the profile entry, unique within the profile. Defaults to the name in the extension's id.
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the profile entry.
   * @public
   */
  arn: string | undefined;

  /**
   * The id of the profile this entry belongs to.
   * @public
   */
  profileId: string | undefined;

  /**
   * The name of the profile this entry belongs to.
   * @public
   */
  profileName: string | undefined;

  /**
   * The id of the extension this entry references, such as aws:secretsmanager.
   * @public
   */
  extensionId: string | undefined;

  /**
   * The display name of the extension this entry references.
   * @public
   */
  extensionDisplayName: string | undefined;

  /**
   * Controls which extension version this entry tracks and how it adopts new releases.
   * @public
   */
  versionPolicy?: VersionPolicy | undefined;

  /**
   * The extension version the entry's version policy selects, which the Cloud Extensions Runtime runs.
   * @public
   */
  resolvedVersion?: string | undefined;

  /**
   * The extension's latest released version, whether or not the entry's version policy selects it.
   * @public
   */
  latestVersion?: string | undefined;

  /**
   * When the profile entry was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the profile entry was last updated. Equal to createdAt until the first update.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * A page of profile entries.
 * @public
 */
export interface ListProfileEntriesOutput {
  /**
   * The profile entries in this page of results.
   * @public
   */
  items: ProfileEntrySummary[] | undefined;

  /**
   * A token to retrieve the next page of results. Absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The identifier of the profile entry to update and the fields to change.
 * @public
 */
export interface UpdateProfileEntryInput {
  /**
   * The identifier of the profile entry
   * @public
   */
  identifier: string | undefined;

  /**
   * The identifier of the owning profile.
   * @public
   */
  profileIdentifier: string | undefined;

  /**
   * A new name for the entry, unique within the profile.
   * @public
   */
  name?: string | undefined;

  /**
   * A new description of the entry's purpose. An empty string removes the description.
   * @public
   */
  description?: string | undefined;

  /**
   * Per-interface options, keyed by the id of an interface the extension declares.
   * @public
   */
  interfaces?: Record<string, InterfaceOptions> | undefined;

  /**
   * The IAM role an extension assumes when calling AWS services. The role must be assumable by the Cloud Extensions Runtime's principal. An
   * empty string removes the entry's role, so the profile's default applies.
   * @public
   */
  executionRole?: string | undefined;

  /**
   * Controls which extension version this entry tracks and how it adopts new releases.
   * @public
   */
  versionPolicy?: VersionPolicy | undefined;

  /**
   * Changes to the entry's setting values, applied as a JSON merge patch (RFC 7396). An omitted setting is unchanged, null removes a
   * setting so it takes its default if it has one, an object merges into a group's stored values, and any other value replaces the stored
   * one. An array replaces the whole stored array, and a null inside an array is rejected. Keys are the extension's setting ids and the
   * merged values are validated against the extension's settings definitions.
   * @public
   */
  settings?: __DocumentType | undefined;

  /**
   * The complete list of capability paths to approve, replacing the entry's current approvals. A capability left out of the list is no
   * longer approved. Omit approve to keep the current approvals.
   * @public
   */
  approve?: string[] | undefined;
}

/**
 * A profile entry binds an extension to a profile, defining which version to track and how the extension is configured for that
 * deployment context. Each profile can have one entry per extension.
 * @public
 */
export interface UpdateProfileEntryOutput {
  /**
   * The service-generated id of the profile entry.
   * @public
   */
  id: string | undefined;

  /**
   * The name of the profile entry, unique within the profile. Defaults to the name in the extension's id.
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the profile entry.
   * @public
   */
  arn: string | undefined;

  /**
   * The id of the profile this entry belongs to.
   * @public
   */
  profileId: string | undefined;

  /**
   * The name of the profile this entry belongs to.
   * @public
   */
  profileName: string | undefined;

  /**
   * The id of the extension this entry references, such as aws:secretsmanager.
   * @public
   */
  extensionId: string | undefined;

  /**
   * The display name of the extension this entry references.
   * @public
   */
  extensionDisplayName: string | undefined;

  /**
   * Controls which extension version this entry tracks and how it adopts new releases.
   * @public
   */
  versionPolicy?: VersionPolicy | undefined;

  /**
   * The extension version the entry's version policy selects, which the Cloud Extensions Runtime runs.
   * @public
   */
  resolvedVersion?: string | undefined;

  /**
   * The extension's latest released version, whether or not the entry's version policy selects it.
   * @public
   */
  latestVersion?: string | undefined;

  /**
   * When the profile entry was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the profile entry was last updated. Equal to createdAt until the first update.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The IAM role an extension assumes when calling AWS services. The role must be assumable by the Cloud Extensions Runtime's principal.
   * @public
   */
  executionRole?: string | undefined;

  /**
   * A description of the entry's purpose.
   * @public
   */
  description?: string | undefined;

  /**
   * The setting values to use for this extension, including any applied default values. The settings will be validated against the
   * extension's settings' definitions.
   * @public
   */
  effectiveSettings?: __DocumentType | undefined;

  /**
   * A map of capability paths to their approved specifications. Capabilities must be explicitly approved before the extension can use them.
   * @public
   */
  approvedCapabilities?: Record<string, CapabilityDefinition> | undefined;

  /**
   * The profile's extension defaults. An option set in an entry's interfaces overrides the same option in the inherited interfaceDefaults.
   * @public
   */
  inherited?: ExtensionDefaults | undefined;

  /**
   * Per-interface options for this entry, keyed by the id of an interface the extension declares.
   * @public
   */
  interfaces?: Record<string, InterfaceOptions> | undefined;
}

/**
 * The identifier of the profile to update and the fields to change.
 * @public
 */
export interface UpdateProfileInput {
  /**
   * The identifier (id or name) of the profile to update.
   * @public
   */
  identifier: string | undefined;

  /**
   * The new name of the profile. Must be unique within the account.
   * @public
   */
  name?: string | undefined;

  /**
   * A human-readable description of the profile's purpose or target environment. An empty string removes the description.
   * @public
   */
  description?: string | undefined;

  /**
   * Default values used by the extensions in this profile. These can be overridden at the profile entry level.
   * @public
   */
  extensionDefaults?: ExtensionDefaults | undefined;
}

/**
 * A profile represents a deployment target — the configuration context in which extensions run. Profiles own profile entries that bind
 * specific extensions to the profile's execution environment.
 * @public
 */
export interface UpdateProfileOutput {
  /**
   * The service-generated id of the profile.
   * @public
   */
  id: string | undefined;

  /**
   * The name of the profile.
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the profile.
   * @public
   */
  arn: string | undefined;

  /**
   * The number of entries in this profile.
   * @public
   */
  entryCount: number | undefined;

  /**
   * When the profile was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the profile was last updated. Equal to createdAt until the first update.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * A human-readable description of this profile's purpose or target environment.
   * @public
   */
  description?: string | undefined;

  /**
   * Default values used by the extensions in this profile. These can be overridden at the profile entry level.
   * @public
   */
  extensionDefaults?: ExtensionDefaults | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * The ARN of the profile or profile entry to tag.
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags to add or replace.
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceOutput {}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * The ARN of the profile or profile entry to remove tags from.
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The keys of the tags to remove.
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceOutput {}

/**
 * Defines the data type and validation constraints for a setting value. Exactly one member must be set.
 * @public
 */
export type SettingDefinition =
  | SettingDefinition.ArrayMember
  | SettingDefinition.BooleanMember
  | SettingDefinition.FloatMember
  | SettingDefinition.GroupMember
  | SettingDefinition.IntegerMember
  | SettingDefinition.StringMember
  | SettingDefinition.$UnknownMember;

/**
 * @public
 */
export namespace SettingDefinition {
  /**
   * The setting's value is a string.
   * @public
   */
  export interface StringMember {
    string: StringSetting;
    integer?: never;
    float?: never;
    boolean?: never;
    array?: never;
    group?: never;
    $unknown?: never;
  }

  /**
   * The setting's value is a whole number.
   * @public
   */
  export interface IntegerMember {
    string?: never;
    integer: IntegerSetting;
    float?: never;
    boolean?: never;
    array?: never;
    group?: never;
    $unknown?: never;
  }

  /**
   * The setting's value is a number that may have a fractional part.
   * @public
   */
  export interface FloatMember {
    string?: never;
    integer?: never;
    float: FloatSetting;
    boolean?: never;
    array?: never;
    group?: never;
    $unknown?: never;
  }

  /**
   * The setting's value is true or false.
   * @public
   */
  export interface BooleanMember {
    string?: never;
    integer?: never;
    float?: never;
    boolean: BooleanSetting;
    array?: never;
    group?: never;
    $unknown?: never;
  }

  /**
   * The setting's value is a JSON array whose items share one definition.
   * @public
   */
  export interface ArrayMember {
    string?: never;
    integer?: never;
    float?: never;
    boolean?: never;
    array: ArraySetting;
    group?: never;
    $unknown?: never;
  }

  /**
   * The setting's value is a JSON object holding a nested set of settings.
   * @public
   */
  export interface GroupMember {
    string?: never;
    integer?: never;
    float?: never;
    boolean?: never;
    array?: never;
    group: GroupSetting;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    string?: never;
    integer?: never;
    float?: never;
    boolean?: never;
    array?: never;
    group?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    string: (value: StringSetting) => T;
    integer: (value: IntegerSetting) => T;
    float: (value: FloatSetting) => T;
    boolean: (value: BooleanSetting) => T;
    array: (value: ArraySetting) => T;
    group: (value: GroupSetting) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Specification for an array-typed setting. The element type is described in the itemDefinition.
 * @public
 */
export interface ArraySetting {
  /**
   * The fewest items the array may hold.
   * @public
   */
  minLength?: number | undefined;

  /**
   * The most items the array may hold, between 1 and 100. Must be at least minLength.
   * @public
   */
  maxLength?: number | undefined;

  /**
   * The definition for each element in the array.
   * @public
   */
  itemDefinition: SettingDefinition | undefined;
}

/**
 * Defines a configurable setting that an extension exposes to deployers. Settings are part of an extension's declared configuration
 * schema.
 * @public
 */
export interface Setting {
  /**
   * A unique identifier for this setting within the extension's configuration.
   * @public
   */
  id: string | undefined;

  /**
   * A short, human-readable label for this setting, suitable for display in a UI.
   * @public
   */
  displayName: string | undefined;

  /**
   * A description of what this setting controls and how it affects the extension's behavior.
   * @public
   */
  description: string | undefined;

  /**
   * Whether the deployer must provide a value for this setting. Defaults to false.
   * @public
   */
  required?: boolean | undefined;

  /**
   * A conditional expression referencing another setting's id. When specified, this setting is only active (visible and applicable) when
   * the referenced condition is met.
   * @public
   */
  activeWhen?: string | undefined;

  /**
   * The type and constraints for this setting's value.
   * @public
   */
  definition: SettingDefinition | undefined;
}

/**
 * Specification for a group-typed setting. A group is a nested configuration block containing its own settings and optional capabilities,
 * enabling hierarchical configuration.
 * @public
 */
export interface GroupSetting {
  /**
   * The settings within this group.
   * @public
   */
  settings: Setting[] | undefined;

  /**
   * Optional capabilities scoped to this group.
   * @public
   */
  capabilities?: Capability[] | undefined;
}

/**
 * The configuration schema declared by an extension, defining settings the deployer can customize and capabilities the extension requires
 * from the host environment.
 * @public
 */
export interface ExtensionConfiguration {
  /**
   * The configurable settings exposed by this extension.
   * @public
   */
  settings?: Setting[] | undefined;

  /**
   * The host capabilities this extension requires to function (filesystem access, AWS service calls, exec permissions).
   * @public
   */
  capabilities?: Capability[] | undefined;

  /**
   * The interfaces this extension serves to clients.
   * @public
   */
  interfaces?: Interface[] | undefined;
}

/**
 * A released, immutable extension package. Represents a versioned unit of compute that can be deployed to profiles via profile entries.
 * Each extension version is a published snapshot of an extension draft.
 * @public
 */
export interface GetExtensionOutput {
  /**
   * The extension's id, in the form namespace:name, such as aws:secretsmanager.
   * @public
   */
  id: string | undefined;

  /**
   * The extension's display name.
   * @public
   */
  displayName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the extension.
   * @public
   */
  arn: string | undefined;

  /**
   * The semantic version of this release.
   * @public
   */
  version: string | undefined;

  /**
   * A short summary of what the extension does, suitable for a catalog listing.
   * @public
   */
  overview?: string | undefined;

  /**
   * A link to external documentation for this extension.
   * @public
   */
  documentationLink?: string | undefined;

  /**
   * Author-provided notes describing what changed in this release.
   * @public
   */
  releaseNotes?: string | undefined;

  /**
   * The timestamp when this version was released.
   * @public
   */
  releasedAt: Date | undefined;

  /**
   * A full description of the extension's purpose and functionality.
   * @public
   */
  description?: string | undefined;

  /**
   * The settings, capabilities and interfaces declared by this extension version.
   * @public
   */
  configuration?: ExtensionConfiguration | undefined;
}
