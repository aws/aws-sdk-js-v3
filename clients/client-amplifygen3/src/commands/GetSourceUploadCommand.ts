// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSourceUploadRequest, GetSourceUploadResponse } from "../models/models_0";
import { GetSourceUpload$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSourceUploadCommand}.
 */
export interface GetSourceUploadCommandInput extends GetSourceUploadRequest {}
/**
 * @public
 *
 * The output of {@link GetSourceUploadCommand}.
 */
export interface GetSourceUploadCommandOutput extends GetSourceUploadResponse, __MetadataBearer {}

/**
 * <p>Retrieves a source upload.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetSourceUploadCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetSourceUploadCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetSourceUploadRequest
 *   SourceUploadId: "STRING_VALUE", // required
 * };
 * const command = new GetSourceUploadCommand(input);
 * const response = await client.send(command);
 * // { // GetSourceUploadResponse
 * //   SourceUploadId: "STRING_VALUE", // required
 * //   ZipUpload: { // ZipUpload
 * //     Digest: "STRING_VALUE", // required
 * //     UploadUrl: "STRING_VALUE", // required
 * //     UrlExpiresAt: new Date("TIMESTAMP"), // required
 * //   },
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UploadExpiresAt: new Date("TIMESTAMP"), // required
 * //   SizeInBytes: Number("long"), // required
 * // };
 *
 * ```
 *
 * @param GetSourceUploadCommandInput - {@link GetSourceUploadCommandInput}
 * @returns {@link GetSourceUploadCommandOutput}
 * @see {@link GetSourceUploadCommandInput} for command's `input` shape.
 * @see {@link GetSourceUploadCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class GetSourceUploadCommand extends command<GetSourceUploadCommandInput, GetSourceUploadCommandOutput>(
  _ep0,
  _mw0,
  "GetSourceUpload",
  GetSourceUpload$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSourceUploadRequest;
      output: GetSourceUploadResponse;
    };
    sdk: {
      input: GetSourceUploadCommandInput;
      output: GetSourceUploadCommandOutput;
    };
  };
}
