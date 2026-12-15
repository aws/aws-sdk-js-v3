// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListOrganizationEnrollmentConfigurationsRequest,
  ListOrganizationEnrollmentConfigurationsResponse,
} from "../models/models_0";
import { ListOrganizationEnrollmentConfigurations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListOrganizationEnrollmentConfigurationsCommand}.
 */
export interface ListOrganizationEnrollmentConfigurationsCommandInput extends ListOrganizationEnrollmentConfigurationsRequest {}
/**
 * @public
 *
 * The output of {@link ListOrganizationEnrollmentConfigurationsCommand}.
 */
export interface ListOrganizationEnrollmentConfigurationsCommandOutput extends ListOrganizationEnrollmentConfigurationsResponse, __MetadataBearer {}

/**
 * Lists the organization enrollment configurations that are stored directly on accounts, organizational units (OUs), and the organization
 * root.
 *
 * > **Note:** Only the management account or a delegated administrator can perform this action.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ComputeOptimizerAutomationClient, ListOrganizationEnrollmentConfigurationsCommand } from "@aws-sdk/client-compute-optimizer-automation"; // ES Modules import
 * // const { ComputeOptimizerAutomationClient, ListOrganizationEnrollmentConfigurationsCommand } = require("@aws-sdk/client-compute-optimizer-automation"); // CommonJS import
 * // import type { ComputeOptimizerAutomationClientConfig } from "@aws-sdk/client-compute-optimizer-automation";
 * const config = {}; // type is ComputeOptimizerAutomationClientConfig
 * const client = new ComputeOptimizerAutomationClient(config);
 * const input = { // ListOrganizationEnrollmentConfigurationsRequest
 *   targetType: "Account" || "OrganizationalUnit",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListOrganizationEnrollmentConfigurationsCommand(input);
 * const response = await client.send(command);
 * // { // ListOrganizationEnrollmentConfigurationsResponse
 * //   organizationEnrollmentConfigurations: [ // OrganizationEnrollmentConfigurations // required
 * //     { // OrganizationEnrollmentConfiguration
 * //       targetId: "STRING_VALUE", // required
 * //       targetType: "Account" || "OrganizationalUnit", // required
 * //       organizationRuleMode: "AnyAllowed" || "NoneAllowed",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListOrganizationEnrollmentConfigurationsCommandInput - {@link ListOrganizationEnrollmentConfigurationsCommandInput}
 * @returns {@link ListOrganizationEnrollmentConfigurationsCommandOutput}
 * @see {@link ListOrganizationEnrollmentConfigurationsCommandInput} for command's `input` shape.
 * @see {@link ListOrganizationEnrollmentConfigurationsCommandOutput} for command's `response` shape.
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
export class ListOrganizationEnrollmentConfigurationsCommand extends command<ListOrganizationEnrollmentConfigurationsCommandInput, ListOrganizationEnrollmentConfigurationsCommandOutput>(
  _ep0,
  _mw0,
  "ListOrganizationEnrollmentConfigurations",
  ListOrganizationEnrollmentConfigurations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListOrganizationEnrollmentConfigurationsRequest;
      output: ListOrganizationEnrollmentConfigurationsResponse;
    };
    sdk: {
      input: ListOrganizationEnrollmentConfigurationsCommandInput;
      output: ListOrganizationEnrollmentConfigurationsCommandOutput;
    };
  };
}
