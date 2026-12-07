// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteBusinessPlanAttachmentRequest, DeleteBusinessPlanAttachmentResponse } from "../models/models_0";
import { DeleteBusinessPlanAttachment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteBusinessPlanAttachmentCommand}.
 */
export interface DeleteBusinessPlanAttachmentCommandInput extends DeleteBusinessPlanAttachmentRequest {}
/**
 * @public
 *
 * The output of {@link DeleteBusinessPlanAttachmentCommand}.
 */
export interface DeleteBusinessPlanAttachmentCommandOutput extends DeleteBusinessPlanAttachmentResponse, __MetadataBearer {}

/**
 * <p>Deletes an attachment from a business plan and returns the details of the deleted attachment. The plan must be in <code>DRAFT</code> or <code>ACTIVE</code> status. You can't delete an attachment while an attachment import task for it is in progress.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, DeleteBusinessPlanAttachmentCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, DeleteBusinessPlanAttachmentCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // DeleteBusinessPlanAttachmentRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   FileName: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new DeleteBusinessPlanAttachmentCommand(input);
 * const response = await client.send(command);
 * // { // DeleteBusinessPlanAttachmentResponse
 * //   Id: "STRING_VALUE", // required
 * //   Arn: "STRING_VALUE", // required
 * //   Catalog: "STRING_VALUE", // required
 * //   Attachment: { // AttachmentSummary
 * //     PlanId: "STRING_VALUE",
 * //     PlanArn: "STRING_VALUE",
 * //     Catalog: "STRING_VALUE",
 * //     FileName: "STRING_VALUE", // required
 * //     Source: "AWS" || "PARTNER", // required
 * //     PlanItemId: "STRING_VALUE",
 * //     SizeBytes: Number("long"),
 * //     ContentType: "STRING_VALUE",
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param DeleteBusinessPlanAttachmentCommandInput - {@link DeleteBusinessPlanAttachmentCommandInput}
 * @returns {@link DeleteBusinessPlanAttachmentCommandOutput}
 * @see {@link DeleteBusinessPlanAttachmentCommandInput} for command's `input` shape.
 * @see {@link DeleteBusinessPlanAttachmentCommandOutput} for command's `response` shape.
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
 * @example Delete an attachment
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   ClientToken: "delete-q3-evidence-v1",
 *   FileName: "q3-evidence.pdf",
 *   PlanIdentifier: "bp-7fkq2mxd4hzna"
 * };
 * const command = new DeleteBusinessPlanAttachmentCommand(input);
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
 *   Id: "bp-7fkq2mxd4hzna"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteBusinessPlanAttachmentCommand extends command<DeleteBusinessPlanAttachmentCommandInput, DeleteBusinessPlanAttachmentCommandOutput>(
  _ep0,
  _mw0,
  "DeleteBusinessPlanAttachment",
  DeleteBusinessPlanAttachment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteBusinessPlanAttachmentRequest;
      output: DeleteBusinessPlanAttachmentResponse;
    };
    sdk: {
      input: DeleteBusinessPlanAttachmentCommandInput;
      output: DeleteBusinessPlanAttachmentCommandOutput;
    };
  };
}
