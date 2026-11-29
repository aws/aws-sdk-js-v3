// smithy-typescript generated code
import type { ByoipCidr } from "./models_0";

/**
 * @public
 */
export interface ValidateSecurityGroupQuotasForInterfaceResult {
  /**
   * <p>Specifies whether the specified security groups can be associated with a single
   *             network interface without exceeding the quotas. If associating the security groups
   *             would exceed a quota, the operation returns an error.</p>
   * @public
   */
  Valid?: boolean | undefined;
}

/**
 * @public
 */
export interface WithdrawByoipCidrRequest {
  /**
   * <p>The address range, in CIDR notation.</p>
   * @public
   */
  Cidr: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request,
   *    and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>.
   *    Otherwise, it is <code>UnauthorizedOperation</code>.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface WithdrawByoipCidrResult {
  /**
   * <p>Information about the address pool.</p>
   * @public
   */
  ByoipCidr?: ByoipCidr | undefined;
}
