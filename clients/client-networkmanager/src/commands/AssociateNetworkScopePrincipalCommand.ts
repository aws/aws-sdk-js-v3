// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep1, _mw0, command } from "../commandBuilder";
import type { AssociateNetworkScopePrincipalRequest, AssociateNetworkScopePrincipalResponse } from "../models/models_0";
import { AssociateNetworkScopePrincipal$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateNetworkScopePrincipalCommand}.
 */
export interface AssociateNetworkScopePrincipalCommandInput extends AssociateNetworkScopePrincipalRequest {}
/**
 * @public
 *
 * The output of {@link AssociateNetworkScopePrincipalCommand}.
 */
export interface AssociateNetworkScopePrincipalCommandOutput extends AssociateNetworkScopePrincipalResponse, __MetadataBearer {}

/**
 * <p>Associates an AWS account with a network scope as a principal. The network scope must be in the <code>AVAILABLE</code> state, and the account can't already be a principal of the network scope in any state. To associate a principal again, disassociate it and wait until <code>ListNetworkScopePrincipals</code> no longer returns it. The principal is returned in a transitional state. To track it, call <code>ListNetworkScopePrincipals</code>. An association becomes <code>ASSOCIATED</code> or <code>FAILED</code>. A disassociated principal is removed and is no longer returned.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, AssociateNetworkScopePrincipalCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, AssociateNetworkScopePrincipalCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // AssociateNetworkScopePrincipalRequest
 *   NetworkScopeId: "STRING_VALUE", // required
 *   Principal: "STRING_VALUE", // required
 * };
 * const command = new AssociateNetworkScopePrincipalCommand(input);
 * const response = await client.send(command);
 * // { // AssociateNetworkScopePrincipalResponse
 * //   NetworkScopeId: "STRING_VALUE", // required
 * //   Principal: "STRING_VALUE", // required
 * //   PrincipalRegions: [ // NetworkScopeRegionList // required
 * //     "STRING_VALUE",
 * //   ],
 * //   State: "ASSOCIATING" || "ASSOCIATED" || "FAILED" || "DISASSOCIATING" || "DISASSOCIATED" || "INACTIVE", // required
 * //   StateReason: { // NetworkScopePrincipalStateReason
 * //     Code: "ORGANIZATION_ACCESS_LOST" || "SCOPE_OWNER_NOT_ORGANIZATION_MEMBER" || "NETWORK_MANAGER_SERVICE_ACCESS_NOT_ENABLED" || "SCOPE_OWNER_NOT_NETWORK_MANAGER_DELEGATED_ADMINISTRATOR" || "NOT_IN_OWNER_ORGANIZATION" || "ORGANIZATIONAL_UNIT_DELETED" || "NETWORK_MANAGER_SERVICE_LINKED_ROLE_NOT_ASSUMABLE" || "REGION_NOT_ENABLED" || "NETWORK_SECURITY_ANALYSIS_POLICY_MANAGEMENT_NOT_DELEGATED" || "NETWORK_SECURITY_ANALYSIS_POLICY_ATTACHMENT_LIMIT_EXCEEDED",
 * //     Message: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param AssociateNetworkScopePrincipalCommandInput - {@link AssociateNetworkScopePrincipalCommandInput}
 * @returns {@link AssociateNetworkScopePrincipalCommandOutput}
 * @see {@link AssociateNetworkScopePrincipalCommandInput} for command's `input` shape.
 * @see {@link AssociateNetworkScopePrincipalCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There was a conflict processing the request. Updating or deleting the resource can
 *             cause an inconsistent state.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request has failed due to an internal error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource could not be found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>A service limit was exceeded.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints.</p>
 *
 * @throws {@link NetworkManagerServiceException}
 * <p>Base exception class for all service exceptions from NetworkManager service.</p>
 *
 *
 * @example Example – Associating an account with a network scope
 * ```javascript
 * //
 * const input = {
 *   NetworkScopeId: "network-scope-0123456789abcdef0",
 *   Principal: "444455556666"
 * };
 * const command = new AssociateNetworkScopePrincipalCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   NetworkScopeId: "network-scope-0123456789abcdef0",
 *   Principal: "444455556666",
 *   PrincipalRegions: [
 *     "us-east-1",
 *     "us-west-2"
 *   ],
 *   State: "ASSOCIATING"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class AssociateNetworkScopePrincipalCommand extends command<AssociateNetworkScopePrincipalCommandInput, AssociateNetworkScopePrincipalCommandOutput>(
  _ep1,
  _mw0,
  "AssociateNetworkScopePrincipal",
  AssociateNetworkScopePrincipal$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateNetworkScopePrincipalRequest;
      output: AssociateNetworkScopePrincipalResponse;
    };
    sdk: {
      input: AssociateNetworkScopePrincipalCommandInput;
      output: AssociateNetworkScopePrincipalCommandOutput;
    };
  };
}
