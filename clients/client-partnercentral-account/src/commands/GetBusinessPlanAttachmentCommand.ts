// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetBusinessPlanAttachmentRequest, GetBusinessPlanAttachmentResponse } from "../models/models_0";
import { GetBusinessPlanAttachment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetBusinessPlanAttachmentCommand}.
 */
export interface GetBusinessPlanAttachmentCommandInput extends GetBusinessPlanAttachmentRequest {}
/**
 * @public
 *
 * The output of {@link GetBusinessPlanAttachmentCommand}.
 */
export interface GetBusinessPlanAttachmentCommandOutput extends GetBusinessPlanAttachmentResponse, __MetadataBearer {}

/**
 * <p>Returns the details of an attachment in a business plan and a presigned URL that you can use to download the file. You can get an attachment only after its attachment import task succeeds.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, GetBusinessPlanAttachmentCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, GetBusinessPlanAttachmentCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // GetBusinessPlanAttachmentRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   FileName: "STRING_VALUE", // required
 * };
 * const command = new GetBusinessPlanAttachmentCommand(input);
 * const response = await client.send(command);
 * // { // GetBusinessPlanAttachmentResponse
 * //   Id: "STRING_VALUE", // required
 * //   Arn: "STRING_VALUE", // required
 * //   Catalog: "STRING_VALUE", // required
 * //   Attachment: { // AttachmentDetail
 * //     FileName: "STRING_VALUE", // required
 * //     Source: "AWS" || "PARTNER", // required
 * //     PlanItemId: "STRING_VALUE",
 * //     SizeBytes: Number("long"),
 * //     ContentType: "STRING_VALUE",
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * //   DownloadUrl: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetBusinessPlanAttachmentCommandInput - {@link GetBusinessPlanAttachmentCommandInput}
 * @returns {@link GetBusinessPlanAttachmentCommandOutput}
 * @see {@link GetBusinessPlanAttachmentCommandInput} for command's `input` shape.
 * @see {@link GetBusinessPlanAttachmentCommandOutput} for command's `response` shape.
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
 * @example Get an attachment and its download URL
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   FileName: "q3-evidence.pdf",
 *   PlanIdentifier: "bp-7fkq2mxd4hzna"
 * };
 * const command = new GetBusinessPlanAttachmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Arn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *   Attachment: {
 *     ContentType: "application/pdf",
 *     CreatedAt: "2026-10-21T11:02:13.000Z",
 *     FileName: "q3-evidence.pdf",
 *     SizeBytes: 184320,
 *     Source: "PARTNER"
 *   },
 *   Catalog: "AWS",
 *   DownloadUrl: "https://amzn-s3-demo-bucket.s3.us-east-1.amazonaws.com/bp-7fkq2mxd4hzna/q3-evidence.pdf?X-Amz-Credential=AKIAIOSFODNN7EXAMPLE%2F20261024%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Signature=EXAMPLE1234567890abcdef",
 *   Id: "bp-7fkq2mxd4hzna"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetBusinessPlanAttachmentCommand extends command<GetBusinessPlanAttachmentCommandInput, GetBusinessPlanAttachmentCommandOutput>(
  _ep0,
  _mw0,
  "GetBusinessPlanAttachment",
  GetBusinessPlanAttachment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetBusinessPlanAttachmentRequest;
      output: GetBusinessPlanAttachmentResponse;
    };
    sdk: {
      input: GetBusinessPlanAttachmentCommandInput;
      output: GetBusinessPlanAttachmentCommandOutput;
    };
  };
}
