// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListOrganizationalUnitsRequest, ListOrganizationalUnitsResponse } from "../models/models_0";
import { ListOrganizationalUnits$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListOrganizationalUnitsCommand}.
 */
export interface ListOrganizationalUnitsCommandInput extends ListOrganizationalUnitsRequest {}
/**
 * @public
 *
 * The output of {@link ListOrganizationalUnitsCommand}.
 */
export interface ListOrganizationalUnitsCommandOutput extends ListOrganizationalUnitsResponse, __MetadataBearer {}

/**
 * Lists the organization root and organizational units (OUs), including whether an applicable organization enrollment configuration
 * enables Automation for member accounts and the effective organization rule mode for each root or OU.
 *
 * > **Note:** Only the management account or a delegated administrator can perform this action.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ComputeOptimizerAutomationClient, ListOrganizationalUnitsCommand } from "@aws-sdk/client-compute-optimizer-automation"; // ES Modules import
 * // const { ComputeOptimizerAutomationClient, ListOrganizationalUnitsCommand } = require("@aws-sdk/client-compute-optimizer-automation"); // CommonJS import
 * // import type { ComputeOptimizerAutomationClientConfig } from "@aws-sdk/client-compute-optimizer-automation";
 * const config = {}; // type is ComputeOptimizerAutomationClientConfig
 * const client = new ComputeOptimizerAutomationClient(config);
 * const input = { // ListOrganizationalUnitsRequest
 *   organizationalUnitIds: [ // OrganizationalUnitIds
 *     "STRING_VALUE",
 *   ],
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListOrganizationalUnitsCommand(input);
 * const response = await client.send(command);
 * // { // ListOrganizationalUnitsResponse
 * //   organizationalUnits: [ // OrganizationalUnitInfoList // required
 * //     { // OrganizationalUnitInfo
 * //       organizationalUnitId: "STRING_VALUE", // required
 * //       autoEnrollMemberAccounts: "All" || "None", // required
 * //       organizationRuleMode: "AnyAllowed" || "NoneAllowed", // required
 * //       organizationRuleModeSource: { // OrganizationRuleModeSource
 * //         sourceType: "Applied" || "Inherited" || "Direct" || "Default", // required
 * //         sourceTargetId: "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListOrganizationalUnitsCommandInput - {@link ListOrganizationalUnitsCommandInput}
 * @returns {@link ListOrganizationalUnitsCommandOutput}
 * @see {@link ListOrganizationalUnitsCommandInput} for command's `input` shape.
 * @see {@link ListOrganizationalUnitsCommandOutput} for command's `response` shape.
 * @see {@link ComputeOptimizerAutomationClientResolvedConfig | config} for ComputeOptimizerAutomationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link ForbiddenException} (client fault)
 *
 * You are not authorized to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error occurred while processing the request.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *
 * One or more parameter values are not valid.
 *
 * @throws {@link OptInRequiredException} (client fault)
 *
 * The account must be opted in to Compute Optimizer Automation before performing this action.
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *
 * The service is temporarily unavailable.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ComputeOptimizerAutomationServiceException}
 *
 * Base exception class for all service exceptions from ComputeOptimizerAutomation service.
 *
 * @public
 */
export class ListOrganizationalUnitsCommand extends command<ListOrganizationalUnitsCommandInput, ListOrganizationalUnitsCommandOutput>(
  _ep0,
  _mw0,
  "ListOrganizationalUnits",
  ListOrganizationalUnits$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListOrganizationalUnitsRequest;
      output: ListOrganizationalUnitsResponse;
    };
    sdk: {
      input: ListOrganizationalUnitsCommandInput;
      output: ListOrganizationalUnitsCommandOutput;
    };
  };
}
