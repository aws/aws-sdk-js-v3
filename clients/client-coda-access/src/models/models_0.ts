// smithy-typescript generated code
/**
 * @public
 */
export interface IssueGrantContextInput {
  /**
   * <p>The ARN of the access group to issue the grant context for.</p>
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * <p>The ARN of the capability grant to issue the grant context for.</p>
   * @public
   */
  CapabilityGrantArn: string | undefined;
}

/**
 * <p>A context assertion and the context provider that issued it. Pass the two values together as an entry of <code>ProvidedContexts</code> on AssumeRole, under the same member names.</p>
 * @public
 */
export interface ProvidedContext {
  /**
   * <p>The ARN of the IAM CODA context provider for STS.</p>
   * @public
   */
  ProviderArn: string | undefined;

  /**
   * <p>The signed, opaque assertion. Pass it through unaltered; any change invalidates it.</p>
   * @public
   */
  ContextAssertion: string | undefined;
}

/**
 * <p>The values that you present to the STS AssumeRole operation to assume a capability grant's role, with the role that they are bound to and their expiration time.</p>
 * @public
 */
export interface GrantContext {
  /**
   * <p>The ARN of the role to assume. The grant context is valid only for this role.</p>
   * @public
   */
  RoleArn: string | undefined;

  /**
   * <p>The entry to pass in <code>ProvidedContexts</code> on AssumeRole.</p>
   * @public
   */
  ProvidedContext: ProvidedContext | undefined;

  /**
   * <p>The date and time when the grant context expires. Present the grant context to AssumeRole before this time.</p>
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * <p>The request ID of the IssueGrantContext call, which is also the <code>x-amzn-RequestId</code> response header and the <code>requestID</code> of the call's CloudTrail event. Use this value to correlate the AssumeRole call with that event.</p>
   * @public
   */
  RequestId: string | undefined;
}

/**
 * @public
 */
export interface IssueGrantContextOutput {
  /**
   * <p>The issued grant context.</p>
   * @public
   */
  GrantContext: GrantContext | undefined;
}
