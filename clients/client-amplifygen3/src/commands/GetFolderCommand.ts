// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetFolderRequest, GetFolderResponse } from "../models/models_0";
import { GetFolder$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetFolderCommand}.
 */
export interface GetFolderCommandInput extends GetFolderRequest {}
/**
 * @public
 *
 * The output of {@link GetFolderCommand}.
 */
export interface GetFolderCommandOutput extends GetFolderResponse, __MetadataBearer {}

/**
 * <p>Lists the files and subfolders directly inside a folder of a repository branch. The AWS Management Console uses this operation when you create an app from a repository. To browse a repository in detail, use your Git provider.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetFolderCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetFolderCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetFolderRequest
 *   Provider: "GITHUB" || "GITLAB", // required
 *   Owner: "STRING_VALUE", // required
 *   RepositoryName: "STRING_VALUE",
 *   RepositoryPath: "STRING_VALUE", // required
 *   FolderPath: "STRING_VALUE", // required
 *   Branch: "STRING_VALUE", // required
 * };
 * const command = new GetFolderCommand(input);
 * const response = await client.send(command);
 * // { // GetFolderResponse
 * //   FolderPath: "STRING_VALUE", // required
 * //   SubFolders: [ // FolderReferenceList // required
 * //     { // FolderReference
 * //       AbsolutePath: "STRING_VALUE", // required
 * //       RelativePath: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   Files: [ // FileReferenceList // required
 * //     { // FileReference
 * //       AbsolutePath: "STRING_VALUE", // required
 * //       RelativePath: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetFolderCommandInput - {@link GetFolderCommandInput}
 * @returns {@link GetFolderCommandOutput}
 * @see {@link GetFolderCommandInput} for command's `input` shape.
 * @see {@link GetFolderCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link GitConnectionDisconnectedException} (client fault)
 *  <p>The Git connection doesn't exist, or the Git provider no longer accepts its access. For example, the app was uninstalled or access was revoked. Reconnect the Git provider account, and then try again.</p>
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
export class GetFolderCommand extends command<GetFolderCommandInput, GetFolderCommandOutput>(
  _ep0,
  _mw0,
  "GetFolder",
  GetFolder$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetFolderRequest;
      output: GetFolderResponse;
    };
    sdk: {
      input: GetFolderCommandInput;
      output: GetFolderCommandOutput;
    };
  };
}
