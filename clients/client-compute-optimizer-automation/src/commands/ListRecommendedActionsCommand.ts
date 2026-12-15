// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListRecommendedActionsRequest, ListRecommendedActionsResponse } from "../models/models_0";
import { ListRecommendedActions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListRecommendedActionsCommand}.
 */
export interface ListRecommendedActionsCommandInput extends ListRecommendedActionsRequest {}
/**
 * @public
 *
 * The output of {@link ListRecommendedActionsCommand}.
 */
export interface ListRecommendedActionsCommandOutput extends ListRecommendedActionsResponse, __MetadataBearer {}

/**
 * Lists the recommended actions that match the specified filters.
 *
 * > **Note:** Management accounts and delegated administrators can retrieve recommended actions for member accounts that are associated
 * > using `AssociateAccounts` or have an applicable organization enrollment configuration with `organizationRuleMode` set to
 * > `AnyAllowed`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ComputeOptimizerAutomationClient, ListRecommendedActionsCommand } from "@aws-sdk/client-compute-optimizer-automation"; // ES Modules import
 * // const { ComputeOptimizerAutomationClient, ListRecommendedActionsCommand } = require("@aws-sdk/client-compute-optimizer-automation"); // CommonJS import
 * // import type { ComputeOptimizerAutomationClientConfig } from "@aws-sdk/client-compute-optimizer-automation";
 * const config = {}; // type is ComputeOptimizerAutomationClientConfig
 * const client = new ComputeOptimizerAutomationClient(config);
 * const input = { // ListRecommendedActionsRequest
 *   filters: [ // RecommendedActionFilterList
 *     { // RecommendedActionFilter
 *       name: "STRING_VALUE", // required
 *       values: [ // FilterValues // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   organizationalUnitIds: [ // OrganizationalUnitIds
 *     "STRING_VALUE",
 *   ],
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListRecommendedActionsCommand(input);
 * const response = await client.send(command);
 * // { // ListRecommendedActionsResponse
 * //   recommendedActions: [ // RecommendedActions
 * //     { // RecommendedAction
 * //       recommendedActionId: "STRING_VALUE",
 * //       resourceArn: "STRING_VALUE",
 * //       resourceId: "STRING_VALUE",
 * //       accountId: "STRING_VALUE",
 * //       region: "STRING_VALUE",
 * //       resourceType: "EbsVolume",
 * //       lookBackPeriodInDays: Number("int"),
 * //       recommendedActionType: "SnapshotAndDeleteUnattachedEbsVolume" || "UpgradeEbsVolumeType",
 * //       currentResourceSummary: "STRING_VALUE",
 * //       currentResourceDetails: { // ResourceDetails Union: only one key present
 * //         ebsVolume: { // EbsVolume
 * //           configuration: { // EbsVolumeConfiguration
 * //             type: "STRING_VALUE",
 * //             sizeInGib: Number("int"),
 * //             iops: Number("int"),
 * //             throughput: Number("int"),
 * //           },
 * //         },
 * //       },
 * //       recommendedResourceSummary: "STRING_VALUE",
 * //       recommendedResourceDetails: {//  Union: only one key present
 * //         ebsVolume: {
 * //           configuration: {
 * //             type: "STRING_VALUE",
 * //             sizeInGib: Number("int"),
 * //             iops: Number("int"),
 * //             throughput: Number("int"),
 * //           },
 * //         },
 * //       },
 * //       restartNeeded: true || false,
 * //       estimatedMonthlySavings: { // EstimatedMonthlySavings
 * //         currency: "STRING_VALUE", // required
 * //         beforeDiscountSavings: Number("double"), // required
 * //         afterDiscountSavings: Number("double"), // required
 * //         savingsEstimationMode: "BeforeDiscount" || "AfterDiscount", // required
 * //       },
 * //       resourceTags: [ // TagList
 * //         { // Tag
 * //           key: "STRING_VALUE", // required
 * //           value: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListRecommendedActionsCommandInput - {@link ListRecommendedActionsCommandInput}
 * @returns {@link ListRecommendedActionsCommandOutput}
 * @see {@link ListRecommendedActionsCommandInput} for command's `input` shape.
 * @see {@link ListRecommendedActionsCommandOutput} for command's `response` shape.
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
export class ListRecommendedActionsCommand extends command<ListRecommendedActionsCommandInput, ListRecommendedActionsCommandOutput>(
  _ep0,
  _mw0,
  "ListRecommendedActions",
  ListRecommendedActions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListRecommendedActionsRequest;
      output: ListRecommendedActionsResponse;
    };
    sdk: {
      input: ListRecommendedActionsCommandInput;
      output: ListRecommendedActionsCommandOutput;
    };
  };
}
