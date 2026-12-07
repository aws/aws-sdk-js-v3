// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListBusinessPlanAttachmentsRequest, ListBusinessPlanAttachmentsResponse } from "../models/models_0";
import { ListBusinessPlanAttachments$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListBusinessPlanAttachmentsCommand}.
 */
export interface ListBusinessPlanAttachmentsCommandInput extends ListBusinessPlanAttachmentsRequest {}
/**
 * @public
 *
 * The output of {@link ListBusinessPlanAttachmentsCommand}.
 */
export interface ListBusinessPlanAttachmentsCommandOutput extends ListBusinessPlanAttachmentsResponse, __MetadataBearer {}

/**
 * <p>Lists the attachments of a business plan in file name order. The list includes only attachments whose import task succeeded.</p> <p>A page can contain fewer results than <code>MaxResults</code>, or none, while more results remain. If the response includes <code>NextToken</code>, call the operation again with that token to get the next page. To download a file, call <code>GetBusinessPlanAttachment</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, ListBusinessPlanAttachmentsCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, ListBusinessPlanAttachmentsCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // ListBusinessPlanAttachmentsRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   PlanItemId: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListBusinessPlanAttachmentsCommand(input);
 * const response = await client.send(command);
 * // { // ListBusinessPlanAttachmentsResponse
 * //   AttachmentSummaryList: [ // AttachmentSummaryList // required
 * //     { // AttachmentSummary
 * //       PlanId: "STRING_VALUE",
 * //       PlanArn: "STRING_VALUE",
 * //       Catalog: "STRING_VALUE",
 * //       FileName: "STRING_VALUE", // required
 * //       Source: "AWS" || "PARTNER", // required
 * //       PlanItemId: "STRING_VALUE",
 * //       SizeBytes: Number("long"),
 * //       ContentType: "STRING_VALUE",
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListBusinessPlanAttachmentsCommandInput - {@link ListBusinessPlanAttachmentsCommandInput}
 * @returns {@link ListBusinessPlanAttachmentsCommandOutput}
 * @see {@link ListBusinessPlanAttachmentsCommandInput} for command's `input` shape.
 * @see {@link ListBusinessPlanAttachmentsCommandOutput} for command's `response` shape.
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
 * @example List the attachments of a business plan
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   MaxResults: 10,
 *   PlanIdentifier: "bp-7fkq2mxd4hzna"
 * };
 * const command = new ListBusinessPlanAttachmentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AttachmentSummaryList: [
 *     {
 *       Catalog: "AWS",
 *       ContentType: "application/pdf",
 *       CreatedAt: "2026-10-21T11:02:13.000Z",
 *       FileName: "q3-evidence.pdf",
 *       PlanArn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *       PlanId: "bp-7fkq2mxd4hzna",
 *       SizeBytes: 184320,
 *       Source: "PARTNER"
 *     },
 *     {
 *       Catalog: "AWS",
 *       ContentType: "application/pdf",
 *       CreatedAt: "2026-10-18T08:45:00.000Z",
 *       FileName: "webinar-agenda.pdf",
 *       PlanArn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *       PlanId: "bp-7fkq2mxd4hzna",
 *       PlanItemId: "bpitem-6cudeq4fza7bk",
 *       SizeBytes: 52480,
 *       Source: "PARTNER"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListBusinessPlanAttachmentsCommand extends command<ListBusinessPlanAttachmentsCommandInput, ListBusinessPlanAttachmentsCommandOutput>(
  _ep0,
  _mw0,
  "ListBusinessPlanAttachments",
  ListBusinessPlanAttachments$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListBusinessPlanAttachmentsRequest;
      output: ListBusinessPlanAttachmentsResponse;
    };
    sdk: {
      input: ListBusinessPlanAttachmentsCommandInput;
      output: ListBusinessPlanAttachmentsCommandOutput;
    };
  };
}
