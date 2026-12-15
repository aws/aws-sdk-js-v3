// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  PutOrganizationEnrollmentConfigurationRequest,
  PutOrganizationEnrollmentConfigurationResponse,
} from "../models/models_0";
import { PutOrganizationEnrollmentConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutOrganizationEnrollmentConfigurationCommand}.
 */
export interface PutOrganizationEnrollmentConfigurationCommandInput extends PutOrganizationEnrollmentConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link PutOrganizationEnrollmentConfigurationCommand}.
 */
export interface PutOrganizationEnrollmentConfigurationCommandOutput extends PutOrganizationEnrollmentConfigurationResponse, __MetadataBearer {}

/**
 * Creates or updates an organization enrollment configuration. The organization enrollment configuration sets the organization rule mode
 * on the specified account, organizational unit (OU), or organization root and enables Automation for affected member accounts that have
 * opted in to Compute Optimizer, including accounts that join later. Changes on an OU or the organization root can take up to 5 minutes.
 * Organization enrollment configurations take precedence over settings made by `AssociateAccounts` and `DisassociateAccounts`. You must
 * specify at least one configuration in the request.
 *
 * > **Note:**
 * >
 * > Only the management account or a delegated administrator can perform this action.
 * >
 * > Organization enrollment configurations can't be created for the management account.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ComputeOptimizerAutomationClient, PutOrganizationEnrollmentConfigurationCommand } from "@aws-sdk/client-compute-optimizer-automation"; // ES Modules import
 * // const { ComputeOptimizerAutomationClient, PutOrganizationEnrollmentConfigurationCommand } = require("@aws-sdk/client-compute-optimizer-automation"); // CommonJS import
 * // import type { ComputeOptimizerAutomationClientConfig } from "@aws-sdk/client-compute-optimizer-automation";
 * const config = {}; // type is ComputeOptimizerAutomationClientConfig
 * const client = new ComputeOptimizerAutomationClient(config);
 * const input = { // PutOrganizationEnrollmentConfigurationRequest
 *   target: { // OrganizationTarget Union: only one key present
 *     accountId: "STRING_VALUE",
 *     organizationalUnitId: "STRING_VALUE",
 *   },
 *   organizationRuleMode: "AnyAllowed" || "NoneAllowed",
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new PutOrganizationEnrollmentConfigurationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutOrganizationEnrollmentConfigurationCommandInput - {@link PutOrganizationEnrollmentConfigurationCommandInput}
 * @returns {@link PutOrganizationEnrollmentConfigurationCommandOutput}
 * @see {@link PutOrganizationEnrollmentConfigurationCommandInput} for command's `input` shape.
 * @see {@link PutOrganizationEnrollmentConfigurationCommandOutput} for command's `response` shape.
 * @see {@link ComputeOptimizerAutomationClientResolvedConfig | config} for ComputeOptimizerAutomationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with a concurrent change to the same resource. Retry the request.
 *
 * @throws {@link ForbiddenException} (client fault)
 *
 * You are not authorized to perform this action.
 *
 * @throws {@link IdempotencyTokenInUseException} (client fault)
 *
 * The specified client token is already in use.
 *
 * @throws {@link IdempotentParameterMismatchException} (client fault)
 *
 * Exception thrown when the same client token is used with different parameters, indicating a mismatch in idempotent request parameters.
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
export class PutOrganizationEnrollmentConfigurationCommand extends command<PutOrganizationEnrollmentConfigurationCommandInput, PutOrganizationEnrollmentConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "PutOrganizationEnrollmentConfiguration",
  PutOrganizationEnrollmentConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutOrganizationEnrollmentConfigurationRequest;
      output: {};
    };
    sdk: {
      input: PutOrganizationEnrollmentConfigurationCommandInput;
      output: PutOrganizationEnrollmentConfigurationCommandOutput;
    };
  };
}
