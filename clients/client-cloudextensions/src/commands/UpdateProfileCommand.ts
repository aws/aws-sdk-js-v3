// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateProfileInput, UpdateProfileOutput } from "../models/models_0";
import { UpdateProfile$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateProfileCommand}.
 */
export interface UpdateProfileCommandInput extends UpdateProfileInput {}
/**
 * @public
 *
 * The output of {@link UpdateProfileCommand}.
 */
export interface UpdateProfileCommandOutput extends UpdateProfileOutput, __MetadataBearer {}

/**
 * Updates a profile's mutable properties. Only provided fields are changed; omitted fields remain unchanged.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudExtensionsClient, UpdateProfileCommand } from "@aws-sdk/client-cloudextensions"; // ES Modules import
 * // const { CloudExtensionsClient, UpdateProfileCommand } = require("@aws-sdk/client-cloudextensions"); // CommonJS import
 * // import type { CloudExtensionsClientConfig } from "@aws-sdk/client-cloudextensions";
 * const config = {}; // type is CloudExtensionsClientConfig
 * const client = new CloudExtensionsClient(config);
 * const input = { // UpdateProfileInput
 *   identifier: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   extensionDefaults: { // ExtensionDefaults
 *     executionRole: "STRING_VALUE",
 *     interfaceDefaults: { // InterfaceDefaults
 *       http: { // HttpInterfaceDefaults
 *         authentication: { // Authentication Union: only one key present
 *           none: true || false,
 *           runtimeCredentials: {},
 *           extensionKey: { // ExtensionKey
 *             accessKeyId: "STRING_VALUE",
 *             secretKey: { // SecretKey Union: only one key present
 *               literal: "STRING_VALUE",
 *               reference: "STRING_VALUE",
 *             },
 *           },
 *         },
 *       },
 *     },
 *   },
 * };
 * const command = new UpdateProfileCommand(input);
 * const response = await client.send(command);
 * // { // UpdateProfileOutput
 * //   id: "STRING_VALUE", // required
 * //   name: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   entryCount: Number("int"), // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   description: "STRING_VALUE",
 * //   extensionDefaults: { // ExtensionDefaults
 * //     executionRole: "STRING_VALUE",
 * //     interfaceDefaults: { // InterfaceDefaults
 * //       http: { // HttpInterfaceDefaults
 * //         authentication: { // Authentication Union: only one key present
 * //           none: true || false,
 * //           runtimeCredentials: {},
 * //           extensionKey: { // ExtensionKey
 * //             accessKeyId: "STRING_VALUE",
 * //             secretKey: { // SecretKey Union: only one key present
 * //               literal: "STRING_VALUE",
 * //               reference: "STRING_VALUE",
 * //             },
 * //           },
 * //         },
 * //       },
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateProfileCommandInput - {@link UpdateProfileCommandInput}
 * @returns {@link UpdateProfileCommandOutput}
 * @see {@link UpdateProfileCommandInput} for command's `input` shape.
 * @see {@link UpdateProfileCommandOutput} for command's `response` shape.
 * @see {@link CloudExtensionsClientResolvedConfig | config} for CloudExtensionsClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource does not exist or the caller does not have permission to access it.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request was malformed or contained invalid parameter values.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have permission to perform the operation.
 *
 * @throws {@link InternalServerException} (server fault)
 *  The service couldn't process the request because of an internal error. Retry with capped exponential backoff and jitter.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request rate exceeded a limit. Retry with capped exponential backoff and jitter.
 *
 * @throws {@link CloudExtensionsServiceException}
 * <p>Base exception class for all service exceptions from CloudExtensions service.</p>
 *
 *
 * @public
 */
export class UpdateProfileCommand extends command<UpdateProfileCommandInput, UpdateProfileCommandOutput>(
  _ep0,
  _mw0,
  "UpdateProfile",
  UpdateProfile$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateProfileInput;
      output: UpdateProfileOutput;
    };
    sdk: {
      input: UpdateProfileCommandInput;
      output: UpdateProfileCommandOutput;
    };
  };
}
