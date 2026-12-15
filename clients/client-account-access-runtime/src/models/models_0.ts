// smithy-typescript generated code
import type { AccessType } from "./enums";

/**
 * Describes a role that you can access, including the Amazon Web Services account that contains the role and the role's ARN.
 *
 * @public
 */
export interface AccessDetails {
  /**
   * The 12-digit identifier of the Amazon Web Services account that contains the role.
   *
   * @public
   */
  accountId: string | undefined;

  /**
   * The display name of the Amazon Web Services account, if available. This value can be absent when the account name can't be resolved.
   *
   * @public
   */
  accountName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role that you can access.
   *
   * @public
   */
  roleArn: string | undefined;
}

/**
 * @public
 */
export interface GetRoleCredentialsRequest {
  /**
   * The identifier of the tenant that the request applies to. A tenant ID begins with `aa-` and is 3 to 24 characters long. It can contain
   * lowercase letters, numbers, and hyphens.
   *
   * @public
   */
  tenantId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role to retrieve credentials for. You must be entitled to assume this role.
   *
   * @public
   */
  roleArn: string | undefined;

  /**
   * The type of access to request for the role. Specify `PROGRAMMATIC_ACCESS` to receive access key credentials for use with the CLI or an
   * Amazon Web Services SDK.
   *
   * @public
   */
  accessType: AccessType | undefined;

  /**
   * An optional name for the role session. The name can be 2 to 64 characters and can contain alphanumeric characters and the following
   * symbols: plus (+), equal (=), comma (,), period (.), at (@), and hyphen (-). The session name appears in CloudTrail logs for the
   * assumed role session.
   *
   * @public
   */
  sessionName?: string | undefined;

  /**
   * The duration, in seconds, that the returned credentials remain valid. If you don't specify a value, the service uses the default
   * session duration. The maximum value can't exceed the maximum session duration configured for the role.
   *
   * @public
   */
  sessionDuration?: number | undefined;
}

/**
 * A set of temporary Amazon Web Services credentials for programmatic access. Treat these values as sensitive.
 *
 * @public
 */
export interface ProgrammaticAccessDetails {
  /**
   * The access key ID for the temporary credentials.
   *
   * @public
   */
  accessKeyId: string | undefined;

  /**
   * The secret access key for the temporary credentials. Treat this value as a secret.
   *
   * @public
   */
  secretAccessKey: string | undefined;

  /**
   * The session token that you must include along with the access key ID and secret access key when you make requests with the temporary
   * credentials.
   *
   * @public
   */
  sessionToken: string | undefined;

  /**
   * The date and time when the temporary credentials expire, after which they can no longer be used.
   *
   * @public
   */
  expiresAt: Date | undefined;
}

/**
 * The temporary credentials returned for a role. Only one member is set, depending on the type of access that you requested.
 *
 * @public
 */
export type CredentialsDetails =
  | CredentialsDetails.ProgrammaticAccessMember
  | CredentialsDetails.$UnknownMember;

/**
 * @public
 */
export namespace CredentialsDetails {
  /**
   * The access key credentials returned for programmatic access with the CLI or an Amazon Web Services SDK.
   *
   * @public
   */
  export interface ProgrammaticAccessMember {
    programmaticAccess: ProgrammaticAccessDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    programmaticAccess?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    programmaticAccess: (value: ProgrammaticAccessDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetRoleCredentialsResponse {
  /**
   * The temporary credentials that the service returns for the requested role.
   *
   * @public
   */
  credentialsDetails?: CredentialsDetails | undefined;
}

/**
 * @public
 */
export interface ListRolesRequest {
  /**
   * The identifier of the tenant whose roles you want to list. A tenant ID begins with `aa-` and is 3 to 24 characters long. It can contain
   * lowercase letters, numbers, and hyphens.
   *
   * @public
   */
  tenantId: string | undefined;

  /**
   * The maximum number of roles to return in a single response. If more roles are available than the specified value, the response includes
   * a `nextToken` value that you can use to retrieve the next page of results. If you don't specify a value, the service uses a default
   * page size.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token from a previous `ListRoles` response. Use it to retrieve the next page of results. Omit this parameter on the
   * first call.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRolesResponse {
  /**
   * The list of roles that you can access in the tenant. Each entry describes an Amazon Web Services account and a role.
   *
   * @public
   */
  roles: AccessDetails[] | undefined;

  /**
   * The pagination token to include in a subsequent `ListRoles` request to retrieve the next page of results. This value is absent when
   * there are no more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}
