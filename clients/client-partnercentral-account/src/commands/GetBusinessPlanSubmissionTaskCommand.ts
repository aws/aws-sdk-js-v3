// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetBusinessPlanSubmissionTaskRequest, GetBusinessPlanSubmissionTaskResponse } from "../models/models_0";
import { GetBusinessPlanSubmissionTask$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetBusinessPlanSubmissionTaskCommand}.
 */
export interface GetBusinessPlanSubmissionTaskCommandInput extends GetBusinessPlanSubmissionTaskRequest {}
/**
 * @public
 *
 * The output of {@link GetBusinessPlanSubmissionTaskCommand}.
 */
export interface GetBusinessPlanSubmissionTaskCommandOutput extends GetBusinessPlanSubmissionTaskResponse, __MetadataBearer {}

/**
 * <p>Returns the details of a submission task. When AWS approves the plan, the task status is <code>SUCCEEDED</code> and the plan status is <code>ACTIVE</code>. When AWS asks for changes, the task status is <code>FAILED</code>, <code>ErrorDetailList</code> contains the reason <code>REWORK_NEEDED</code>, and the plan returns to <code>DRAFT</code> status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, GetBusinessPlanSubmissionTaskCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, GetBusinessPlanSubmissionTaskCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // GetBusinessPlanSubmissionTaskRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   TaskId: "STRING_VALUE", // required
 * };
 * const command = new GetBusinessPlanSubmissionTaskCommand(input);
 * const response = await client.send(command);
 * // { // GetBusinessPlanSubmissionTaskResponse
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
 * @param GetBusinessPlanSubmissionTaskCommandInput - {@link GetBusinessPlanSubmissionTaskCommandInput}
 * @returns {@link GetBusinessPlanSubmissionTaskCommandOutput}
 * @see {@link GetBusinessPlanSubmissionTaskCommandInput} for command's `input` shape.
 * @see {@link GetBusinessPlanSubmissionTaskCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.</p>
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
 * @example Get a submission task that AWS sent back for rework
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   PlanIdentifier: "bp-7fkq2mxd4hzna",
 *   TaskId: "bptask-7a6b5c4d3e2fg"
 * };
 * const command = new GetBusinessPlanSubmissionTaskCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Arn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *   Catalog: "AWS",
 *   EndedAt: "2026-10-24T10:30:45.000Z",
 *   ErrorDetailList: [
 *     {
 *       Message: "AWS is working on the business plan.",
 *       Reason: "REWORK_NEEDED"
 *     }
 *   ],
 *   Id: "bp-7fkq2mxd4hzna",
 *   StartedAt: "2026-10-23T09:15:00.000Z",
 *   Status: "FAILED",
 *   TaskId: "bptask-7a6b5c4d3e2fg"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetBusinessPlanSubmissionTaskCommand extends command<GetBusinessPlanSubmissionTaskCommandInput, GetBusinessPlanSubmissionTaskCommandOutput>(
  _ep0,
  _mw0,
  "GetBusinessPlanSubmissionTask",
  GetBusinessPlanSubmissionTask$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetBusinessPlanSubmissionTaskRequest;
      output: GetBusinessPlanSubmissionTaskResponse;
    };
    sdk: {
      input: GetBusinessPlanSubmissionTaskCommandInput;
      output: GetBusinessPlanSubmissionTaskCommandOutput;
    };
  };
}
