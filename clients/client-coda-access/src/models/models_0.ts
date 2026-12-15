// smithy-typescript generated code
/**
 * @public
 */
export interface IssueGrantContextInput {
  /**
   * The ARN of the access group to issue the grant context for.
   *
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * The ARN of the capability grant to issue the grant context for.
   *
   * @public
   */
  CapabilityGrantArn: string | undefined;
}

/**
 * A context assertion and the context provider that issued it. Pass the two values together as an entry of `ProvidedContexts` on
 * AssumeRole, under the same member names.
 *
 * @public
 */
export interface ProvidedContext {
  /**
   * The ARN of the IAM CODA context provider for STS.
   *
   * @public
   */
  ProviderArn: string | undefined;

  /**
   * The signed, opaque assertion. Pass it through unaltered; any change invalidates it.
   *
   * @public
   */
  ContextAssertion: string | undefined;
}

/**
 * The values that you present to the STS AssumeRole operation to assume a capability grant's role, with the role that they are bound to
 * and their expiration time.
 *
 * @public
 */
export interface GrantContext {
  /**
   * The ARN of the role to assume. The grant context is valid only for this role.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The entry to pass in `ProvidedContexts` on AssumeRole.
   *
   * @public
   */
  ProvidedContext: ProvidedContext | undefined;

  /**
   * The date and time when the grant context expires. Present the grant context to AssumeRole before this time.
   *
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * The request ID of the IssueGrantContext call, which is also the `x-amzn-RequestId` response header and the `requestID` of the call's
   * CloudTrail event. Use this value to correlate the AssumeRole call with that event.
   *
   * @public
   */
  RequestId: string | undefined;
}

/**
 * @public
 */
export interface IssueGrantContextOutput {
  /**
   * The issued grant context.
   *
   * @public
   */
  GrantContext: GrantContext | undefined;
}
