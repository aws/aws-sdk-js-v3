// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  StartBusinessPlanSubmissionTaskRequest,
  StartBusinessPlanSubmissionTaskResponse,
} from "../models/models_0";
import { StartBusinessPlanSubmissionTask$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartBusinessPlanSubmissionTaskCommand}.
 */
export interface StartBusinessPlanSubmissionTaskCommandInput extends StartBusinessPlanSubmissionTaskRequest {}
/**
 * @public
 *
 * The output of {@link StartBusinessPlanSubmissionTaskCommand}.
 */
export interface StartBusinessPlanSubmissionTaskCommandOutput extends StartBusinessPlanSubmissionTaskResponse, __MetadataBearer {}

/**
 * <p>Submits a business plan in <code>DRAFT</code> status for AWS review. The plan status changes to <code>IN_REVIEW</code>, and the task status is <code>IN_PROGRESS</code>. To get the result of the review, call <code>GetBusinessPlanSubmissionTask</code>.</p> <p>The plan must contain the content that its item schema requires. A plan can have only one open submission task. For more information, see <a href="https://docs.aws.amazon.com/partner-central/latest/developer-guide/working-with-business-plans-api.html">Working with business plans</a> in the <i>AWS Partner Central Developer Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, StartBusinessPlanSubmissionTaskCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, StartBusinessPlanSubmissionTaskCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // StartBusinessPlanSubmissionTaskRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new StartBusinessPlanSubmissionTaskCommand(input);
 * const response = await client.send(command);
 * // { // StartBusinessPlanSubmissionTaskResponse
 * //   Id: "STRING_VALUE", // required
 * //   Arn: "STRING_VALUE", // required
 * //   Catalog: "STRING_VALUE", // required
 * //   TaskId: "STRING_VALUE", // required
 * //   Status: "IN_PROGRESS" || "SUCCEEDED" || "FAILED" || "CANCELED", // required
 * //   StartedAt: new Date("TIMESTAMP"), // required
 * //   EndedAt: new Date("TIMESTAMP"),
 * //   ErrorDetailList: [ // BusinessPlanErrorDetailList
 * //     { // BusinessPlanErrorDetail
 * //       Reason: "INCOMPATIBLE_CONNECTION_INVITATION_REQUEST" || "INCOMPATIBLE_LEGAL_NAME" || "INCOMPATIBLE_KNOW_YOUR_BUSINESS_STATUS" || "INCOMPATIBLE_IDENTITY_VERIFICATION_STATUS" || "INVALID_ACCOUNT_LINKING_STATUS" || "INVALID_ACCOUNT_STATE" || "INCOMPATIBLE_DOMAIN" || "INELIGIBLE_ACCOUNT_TIER" || "MISSING_ACTIVE_SUBSIDIARY_CONNECTION" || "INCOMPATIBLE_SUBSIDIARY_CONNECTION" || "INCOMPATIBLE_PRIMARY_PARTNER" || "QUALIFICATIONS_ASSOCIATION_LIMIT_EXCEEDED" || "QUALIFICATIONS_ASSOCIATION_NOT_FOUND" || "QUALIFICATIONS_ASSOCIATION_EXISTS" || "INCOMPATIBLE_SUBSIDIARY_AUTHORIZATION" || "INCOMPATIBLE_BUSINESS_PLAN_DATE" || "INVALID_VALUE" || "INCOMPATIBLE_CATALOG" || "INCOMPATIBLE_LOCATION" || "INCOMPATIBLE_BUSINESS_PLAN_PARENT_ITEM" || "INCOMPATIBLE_BUSINESS_PLAN_LINKED_ITEM" || "INCOMPATIBLE_BUSINESS_PLAN_ITEM" || "INCOMPATIBLE_ASSOCIATION_RESOURCE" || "INCOMPATIBLE_ANALYSIS_DOCUMENT" || "INCOMPATIBLE_BUSINESS_PLAN_ASSOCIATION" || "INTERNAL_PROCESSING_ERROR" || "REWORK_NEEDED", // required
 * //       Name: "STRING_VALUE",
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param StartBusinessPlanSubmissionTaskCommandInput - {@link StartBusinessPlanSubmissionTaskCommandInput}
 * @returns {@link StartBusinessPlanSubmissionTaskCommandOutput}
 * @see {@link StartBusinessPlanSubmissionTaskCommandInput} for command's `input` shape.
 * @see {@link StartBusinessPlanSubmissionTaskCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request could not be completed due to a conflict with the current state of the resource. This typically occurs when trying to create a resource that already exists or modify a resource that has been changed by another process.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred while processing the request. This is typically a temporary condition and the request may be retried.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource could not be found. This may occur when referencing a resource that does not exist or has been deleted.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled due to too many requests being sent in a short period of time. The client should implement exponential backoff and retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation. One or more input parameters are invalid, missing, or do not meet the required format or constraints.</p>
 *
 * @throws {@link PartnerCentralAccountServiceException}
 * <p>Base exception class for all service exceptions from PartnerCentralAccount service.</p>
 *
 *
 * @example Submit a business plan for AWS review
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   ClientToken: "submit-bp-2026-v2",
 *   PlanIdentifier: "bp-7fkq2mxd4hzna"
 * };
 * const command = new StartBusinessPlanSubmissionTaskCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Arn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *   Catalog: "AWS",
 *   Id: "bp-7fkq2mxd4hzna",
 *   StartedAt: "2026-10-23T09:15:00.000Z",
 *   Status: "IN_PROGRESS",
 *   TaskId: "bptask-7a6b5c4d3e2fg"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StartBusinessPlanSubmissionTaskCommand extends command<StartBusinessPlanSubmissionTaskCommandInput, StartBusinessPlanSubmissionTaskCommandOutput>(
  _ep0,
  _mw0,
  "StartBusinessPlanSubmissionTask",
  StartBusinessPlanSubmissionTask$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartBusinessPlanSubmissionTaskRequest;
      output: StartBusinessPlanSubmissionTaskResponse;
    };
    sdk: {
      input: StartBusinessPlanSubmissionTaskCommandInput;
      output: StartBusinessPlanSubmissionTaskCommandOutput;
    };
  };
}
