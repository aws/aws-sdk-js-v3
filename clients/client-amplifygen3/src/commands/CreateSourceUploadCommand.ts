// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateSourceUploadRequest, CreateSourceUploadResponse } from "../models/models_0";
import { CreateSourceUpload$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateSourceUploadCommand}.
 */
export interface CreateSourceUploadCommandInput extends CreateSourceUploadRequest {}
/**
 * @public
 *
 * The output of {@link CreateSourceUploadCommand}.
 */
export interface CreateSourceUploadCommandOutput extends CreateSourceUploadResponse, __MetadataBearer {}

/**
 * <p>Creates a source upload and returns a presigned URL for uploading application source artifacts from .zip files.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, CreateSourceUploadCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, CreateSourceUploadCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // CreateSourceUploadRequest
 *   ZipUpload: { // ZipUploadRequest
 *     Digest: "STRING_VALUE", // required
 *   },
 * };
 * const command = new CreateSourceUploadCommand(input);
 * const response = await client.send(command);
 * // { // CreateSourceUploadResponse
 * //   SourceUploadId: "STRING_VALUE", // required
 * //   ZipUpload: { // ZipUpload
 * //     Digest: "STRING_VALUE", // required
 * //     UploadUrl: "STRING_VALUE", // required
 * //     UrlExpiresAt: new Date("TIMESTAMP"), // required
 * //   },
 * //   UploadExpiresAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param CreateSourceUploadCommandInput - {@link CreateSourceUploadCommandInput}
 * @returns {@link CreateSourceUploadCommandOutput}
 * @see {@link CreateSourceUploadCommandInput} for command's `input` shape.
 * @see {@link CreateSourceUploadCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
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
export class CreateSourceUploadCommand extends command<CreateSourceUploadCommandInput, CreateSourceUploadCommandOutput>(
  _ep0,
  _mw0,
  "CreateSourceUpload",
  CreateSourceUpload$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateSourceUploadRequest;
      output: CreateSourceUploadResponse;
    };
    sdk: {
      input: CreateSourceUploadCommandInput;
      output: CreateSourceUploadCommandOutput;
    };
  };
}
