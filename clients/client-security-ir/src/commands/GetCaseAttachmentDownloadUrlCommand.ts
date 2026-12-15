// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCaseAttachmentDownloadUrlRequest, GetCaseAttachmentDownloadUrlResponse } from "../models/models_0";
import { GetCaseAttachmentDownloadUrl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCaseAttachmentDownloadUrlCommand}.
 */
export interface GetCaseAttachmentDownloadUrlCommandInput extends GetCaseAttachmentDownloadUrlRequest {}
/**
 * @public
 *
 * The output of {@link GetCaseAttachmentDownloadUrlCommand}.
 */
export interface GetCaseAttachmentDownloadUrlCommandOutput extends GetCaseAttachmentDownloadUrlResponse, __MetadataBearer {}

/**
 * Returns a Pre-Signed URL for uploading attachments into a case.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityIRClient, GetCaseAttachmentDownloadUrlCommand } from "@aws-sdk/client-security-ir"; // ES Modules import
 * // const { SecurityIRClient, GetCaseAttachmentDownloadUrlCommand } = require("@aws-sdk/client-security-ir"); // CommonJS import
 * // import type { SecurityIRClientConfig } from "@aws-sdk/client-security-ir";
 * const config = {}; // type is SecurityIRClientConfig
 * const client = new SecurityIRClient(config);
 * const input = { // GetCaseAttachmentDownloadUrlRequest
 *   caseId: "STRING_VALUE", // required
 *   attachmentId: "STRING_VALUE", // required
 * };
 * const command = new GetCaseAttachmentDownloadUrlCommand(input);
 * const response = await client.send(command);
 * // { // GetCaseAttachmentDownloadUrlResponse
 * //   attachmentPresignedUrl: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetCaseAttachmentDownloadUrlCommandInput - {@link GetCaseAttachmentDownloadUrlCommandInput}
 * @returns {@link GetCaseAttachmentDownloadUrlCommandOutput}
 * @see {@link GetCaseAttachmentDownloadUrlCommandInput} for command's `input` shape.
 * @see {@link GetCaseAttachmentDownloadUrlCommandOutput} for command's `response` shape.
 * @see {@link SecurityIRClientResolvedConfig | config} for SecurityIRClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * @throws {@link ConflictException} (client fault)
 *
 * Returned when there is a conflict with the current state of the resource.
 *
 * For UpdateResolverType, this error may occur when attempting to change an AWS-supported case to Self-managed, which is not supported.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * @throws {@link InvalidTokenException} (client fault)
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * @throws {@link SecurityIncidentResponseNotActiveException} (client fault)
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Returned when the request contains invalid parameters.
 *
 * For UpdateResolverType, this error may occur when attempting an unsupported resolver type transition.
 *
 * @throws {@link SecurityIRServiceException}
 *
 * Base exception class for all service exceptions from SecurityIR service.
 *
 * @example Invoke GetCaseAttachmentDownloadUrl
 * ```javascript
 * //
 * const input = {
 *   attachmentId: "3C5A6B89-1DEF-4C2D-A5B6-123456789ABC",
 *   caseId: "8403556009"
 * };
 * const command = new GetCaseAttachmentDownloadUrlCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   attachmentPresignedUrl: "https://presignedurl.com"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetCaseAttachmentDownloadUrlCommand extends command<GetCaseAttachmentDownloadUrlCommandInput, GetCaseAttachmentDownloadUrlCommandOutput>(
  _ep0,
  _mw0,
  "GetCaseAttachmentDownloadUrl",
  GetCaseAttachmentDownloadUrl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCaseAttachmentDownloadUrlRequest;
      output: GetCaseAttachmentDownloadUrlResponse;
    };
    sdk: {
      input: GetCaseAttachmentDownloadUrlCommandInput;
      output: GetCaseAttachmentDownloadUrlCommandOutput;
    };
  };
}
