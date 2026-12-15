// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  StartBusinessPlanAttachmentImportTaskRequest,
  StartBusinessPlanAttachmentImportTaskResponse,
} from "../models/models_0";
import { StartBusinessPlanAttachmentImportTask$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartBusinessPlanAttachmentImportTaskCommand}.
 */
export interface StartBusinessPlanAttachmentImportTaskCommandInput extends StartBusinessPlanAttachmentImportTaskRequest {}
/**
 * @public
 *
 * The output of {@link StartBusinessPlanAttachmentImportTaskCommand}.
 */
export interface StartBusinessPlanAttachmentImportTaskCommandOutput extends StartBusinessPlanAttachmentImportTaskResponse, __MetadataBearer {}

/**
 * <p>Starts a task that attaches a file to a business plan. In <code>FileUrl</code>, provide an HTTPS URL for the file. The plan must be in <code>DRAFT</code> or <code>ACTIVE</code> status.</p> <p>The attachment's file name is the last segment of the URL path. If the plan already has an attachment with that name, the new file replaces it. To check whether the file was attached, call <code>GetBusinessPlanAttachmentImportTask</code>. The <i>Attachments per business plan</i> quota limits how many attachments a plan can contain, including imports in progress. For more information, see <a href="https://docs.aws.amazon.com/partner-central/latest/developer-guide/account-quotas.html">Quotas for the AWS Partner Central Account API</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, StartBusinessPlanAttachmentImportTaskCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, StartBusinessPlanAttachmentImportTaskCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // StartBusinessPlanAttachmentImportTaskRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   FileUrl: "STRING_VALUE", // required
 *   PlanItemId: "STRING_VALUE",
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new StartBusinessPlanAttachmentImportTaskCommand(input);
 * const response = await client.send(command);
 * // { // StartBusinessPlanAttachmentImportTaskResponse
 * //   Id: "STRING_VALUE", // required
 * //   Arn: "STRING_VALUE", // required
 * //   Catalog: "STRING_VALUE", // required
 * //   TaskId: "STRING_VALUE", // required
 * //   Status: "IN_PROGRESS" || "SUCCEEDED" || "FAILED" || "CANCELED", // required
 * //   FileName: "STRING_VALUE", // required
 * //   PlanItemId: "STRING_VALUE",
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
 * @param StartBusinessPlanAttachmentImportTaskCommandInput - {@link StartBusinessPlanAttachmentImportTaskCommandInput}
 * @returns {@link StartBusinessPlanAttachmentImportTaskCommandOutput}
 * @see {@link StartBusinessPlanAttachmentImportTaskCommandInput} for command's `input` shape.
 * @see {@link StartBusinessPlanAttachmentImportTaskCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request was rejected because it would exceed a service quota or limit. This may occur when trying to create more resources than allowed by the service limits.</p>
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
 * @example Start importing a staged file as a business plan attachment
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   ClientToken: "import-q3-evidence-v1",
 *   FileUrl: "arn:aws:s3:::amzn-s3-demo-bucket/123456789012/q3-evidence.pdf?versionId=EXAMPLEK4x9",
 *   PlanIdentifier: "bp-7fkq2mxd4hzna"
 * };
 * const command = new StartBusinessPlanAttachmentImportTaskCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Arn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *   Catalog: "AWS",
 *   FileName: "q3-evidence.pdf",
 *   Id: "bp-7fkq2mxd4hzna",
 *   StartedAt: "2026-10-21T11:01:31.000Z",
 *   Status: "IN_PROGRESS",
 *   TaskId: "bptask-3kr7mq6xz2abc"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StartBusinessPlanAttachmentImportTaskCommand extends command<StartBusinessPlanAttachmentImportTaskCommandInput, StartBusinessPlanAttachmentImportTaskCommandOutput>(
  _ep0,
  _mw0,
  "StartBusinessPlanAttachmentImportTask",
  StartBusinessPlanAttachmentImportTask$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartBusinessPlanAttachmentImportTaskRequest;
      output: StartBusinessPlanAttachmentImportTaskResponse;
    };
    sdk: {
      input: StartBusinessPlanAttachmentImportTaskCommandInput;
      output: StartBusinessPlanAttachmentImportTaskCommandOutput;
    };
  };
}
