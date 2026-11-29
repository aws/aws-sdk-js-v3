// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateProfileInput, CreateProfileOutput } from "../models/models_0";
import { CreateProfile$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateProfileCommand}.
 */
export interface CreateProfileCommandInput extends CreateProfileInput {}
/**
 * @public
 *
 * The output of {@link CreateProfileCommand}.
 */
export interface CreateProfileCommandOutput extends CreateProfileOutput, __MetadataBearer {}

/**
 * Creates a new profile. The profile name must be unique within the account.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudExtensionsClient, CreateProfileCommand } from "@aws-sdk/client-cloudextensions"; // ES Modules import
 * // const { CloudExtensionsClient, CreateProfileCommand } = require("@aws-sdk/client-cloudextensions"); // CommonJS import
 * // import type { CloudExtensionsClientConfig } from "@aws-sdk/client-cloudextensions";
 * const config = {}; // type is CloudExtensionsClientConfig
 * const client = new CloudExtensionsClient(config);
 * const input = { // CreateProfileInput
 *   clientToken: "STRING_VALUE",
 *   name: "STRING_VALUE", // required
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
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateProfileCommand(input);
 * const response = await client.send(command);
 * // { // CreateProfileOutput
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
 * @param CreateProfileCommandInput - {@link CreateProfileCommandInput}
 * @returns {@link CreateProfileCommandOutput}
 * @see {@link CreateProfileCommandInput} for command's `input` shape.
 * @see {@link CreateProfileCommandOutput} for command's `response` shape.
 * @see {@link CloudExtensionsClientResolvedConfig | config} for CloudExtensionsClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  The request would exceed a service quota for the account.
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
export class CreateProfileCommand extends command<CreateProfileCommandInput, CreateProfileCommandOutput>(
  _ep0,
  _mw0,
  "CreateProfile",
  CreateProfile$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateProfileInput;
      output: CreateProfileOutput;
    };
    sdk: {
      input: CreateProfileCommandInput;
      output: CreateProfileCommandOutput;
    };
  };
}
