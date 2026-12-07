// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListBusinessPlanSubmissionTasksRequest,
  ListBusinessPlanSubmissionTasksResponse,
} from "../models/models_0";
import { ListBusinessPlanSubmissionTasks$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListBusinessPlanSubmissionTasksCommand}.
 */
export interface ListBusinessPlanSubmissionTasksCommandInput extends ListBusinessPlanSubmissionTasksRequest {}
/**
 * @public
 *
 * The output of {@link ListBusinessPlanSubmissionTasksCommand}.
 */
export interface ListBusinessPlanSubmissionTasksCommandOutput extends ListBusinessPlanSubmissionTasksResponse, __MetadataBearer {}

/**
 * <p>Lists the submission tasks of a business plan, newest first. The list includes every time that the plan was submitted for review. If the response includes <code>NextToken</code>, call the operation again with that token to get the next page.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, ListBusinessPlanSubmissionTasksCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, ListBusinessPlanSubmissionTasksCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // ListBusinessPlanSubmissionTasksRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListBusinessPlanSubmissionTasksCommand(input);
 * const response = await client.send(command);
 * // { // ListBusinessPlanSubmissionTasksResponse
 * //   Tasks: [ // BusinessPlanSubmissionTaskList // required
 * //     { // BusinessPlanSubmissionTask
 * //       Id: "STRING_VALUE", // required
 * //       Arn: "STRING_VALUE", // required
 * //       Catalog: "STRING_VALUE", // required
 * //       TaskId: "STRING_VALUE", // required
 * //       Status: "IN_PROGRESS" || "SUCCEEDED" || "FAILED" || "CANCELED", // required
 * //       StartedAt: new Date("TIMESTAMP"), // required
 * //       EndedAt: new Date("TIMESTAMP"),
 * //       ErrorDetailList: [ // BusinessPlanErrorDetailList
 * //         { // BusinessPlanErrorDetail
 * //           Reason: "INCOMPATIBLE_CONNECTION_INVITATION_REQUEST" || "INCOMPATIBLE_LEGAL_NAME" || "INCOMPATIBLE_KNOW_YOUR_BUSINESS_STATUS" || "INCOMPATIBLE_IDENTITY_VERIFICATION_STATUS" || "INVALID_ACCOUNT_LINKING_STATUS" || "INVALID_ACCOUNT_STATE" || "INCOMPATIBLE_DOMAIN" || "INELIGIBLE_ACCOUNT_TIER" || "MISSING_ACTIVE_SUBSIDIARY_CONNECTION" || "INCOMPATIBLE_SUBSIDIARY_CONNECTION" || "INCOMPATIBLE_PRIMARY_PARTNER" || "QUALIFICATIONS_ASSOCIATION_LIMIT_EXCEEDED" || "QUALIFICATIONS_ASSOCIATION_NOT_FOUND" || "QUALIFICATIONS_ASSOCIATION_EXISTS" || "INCOMPATIBLE_SUBSIDIARY_AUTHORIZATION" || "INCOMPATIBLE_BUSINESS_PLAN_DATE" || "INVALID_VALUE" || "INCOMPATIBLE_CATALOG" || "INCOMPATIBLE_LOCATION" || "INCOMPATIBLE_BUSINESS_PLAN_PARENT_ITEM" || "INCOMPATIBLE_BUSINESS_PLAN_LINKED_ITEM" || "INCOMPATIBLE_BUSINESS_PLAN_ITEM" || "INCOMPATIBLE_ASSOCIATION_RESOURCE" || "INCOMPATIBLE_ANALYSIS_DOCUMENT" || "INCOMPATIBLE_BUSINESS_PLAN_ASSOCIATION" || "INTERNAL_PROCESSING_ERROR" || "REWORK_NEEDED", // required
 * //           Name: "STRING_VALUE",
 * //           Message: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListBusinessPlanSubmissionTasksCommandInput - {@link ListBusinessPlanSubmissionTasksCommandInput}
 * @returns {@link ListBusinessPlanSubmissionTasksCommandOutput}
 * @see {@link ListBusinessPlanSubmissionTasksCommandInput} for command's `input` shape.
 * @see {@link ListBusinessPlanSubmissionTasksCommandOutput} for command's `response` shape.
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
 * @example List the submission tasks of a business plan
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   MaxResults: 10,
 *   PlanIdentifier: "bp-7fkq2mxd4hzna"
 * };
 * const command = new ListBusinessPlanSubmissionTasksCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Tasks: [
 *     {
 *       Arn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *       Catalog: "AWS",
 *       EndedAt: "2026-10-24T10:30:45.000Z",
 *       ErrorDetailList: [
 *         {
 *           Message: "AWS is working on the business plan.",
 *           Reason: "REWORK_NEEDED"
 *         }
 *       ],
 *       Id: "bp-7fkq2mxd4hzna",
 *       StartedAt: "2026-10-23T09:15:00.000Z",
 *       Status: "FAILED",
 *       TaskId: "bptask-7a6b5c4d3e2fg"
 *     },
 *     {
 *       Arn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *       Catalog: "AWS",
 *       EndedAt: "2026-10-20T11:05:00.000Z",
 *       Id: "bp-7fkq2mxd4hzna",
 *       StartedAt: "2026-10-20T09:20:00.000Z",
 *       Status: "CANCELED",
 *       TaskId: "bptask-2a3b4c5d6e7fh"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListBusinessPlanSubmissionTasksCommand extends command<ListBusinessPlanSubmissionTasksCommandInput, ListBusinessPlanSubmissionTasksCommandOutput>(
  _ep0,
  _mw0,
  "ListBusinessPlanSubmissionTasks",
  ListBusinessPlanSubmissionTasks$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListBusinessPlanSubmissionTasksRequest;
      output: ListBusinessPlanSubmissionTasksResponse;
    };
    sdk: {
      input: ListBusinessPlanSubmissionTasksCommandInput;
      output: ListBusinessPlanSubmissionTasksCommandOutput;
    };
  };
}
