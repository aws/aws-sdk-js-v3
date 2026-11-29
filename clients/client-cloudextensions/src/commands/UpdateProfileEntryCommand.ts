// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateProfileEntryInput, UpdateProfileEntryOutput } from "../models/models_0";
import { UpdateProfileEntry$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateProfileEntryCommand}.
 */
export interface UpdateProfileEntryCommandInput extends UpdateProfileEntryInput {}
/**
 * @public
 *
 * The output of {@link UpdateProfileEntryCommand}.
 */
export interface UpdateProfileEntryCommandOutput extends UpdateProfileEntryOutput, __MetadataBearer {}

/**
 * Updates a profile entry's configuration. Only provided fields are changed; omitted fields remain unchanged.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudExtensionsClient, UpdateProfileEntryCommand } from "@aws-sdk/client-cloudextensions"; // ES Modules import
 * // const { CloudExtensionsClient, UpdateProfileEntryCommand } = require("@aws-sdk/client-cloudextensions"); // CommonJS import
 * // import type { CloudExtensionsClientConfig } from "@aws-sdk/client-cloudextensions";
 * const config = {}; // type is CloudExtensionsClientConfig
 * const client = new CloudExtensionsClient(config);
 * const input = { // UpdateProfileEntryInput
 *   identifier: "STRING_VALUE", // required
 *   profileIdentifier: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   interfaces: { // InterfaceOptionsMap
 *     "<keys>": { // InterfaceOptions Union: only one key present
 *       http: { // HttpInterfaceOptions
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
 *         basePath: "STRING_VALUE",
 *       },
 *     },
 *   },
 *   executionRole: "STRING_VALUE",
 *   versionPolicy: { // VersionPolicy
 *     updateStrategy: "AUTOMATIC" || "MANUAL",
 *     versionSelector: "STRING_VALUE",
 *   },
 *   settings: "DOCUMENT_VALUE",
 *   approve: [ // CapabilityPathList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new UpdateProfileEntryCommand(input);
 * const response = await client.send(command);
 * // { // UpdateProfileEntryOutput
 * //   id: "STRING_VALUE", // required
 * //   name: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   profileId: "STRING_VALUE", // required
 * //   profileName: "STRING_VALUE", // required
 * //   extensionId: "STRING_VALUE", // required
 * //   extensionDisplayName: "STRING_VALUE", // required
 * //   versionPolicy: { // VersionPolicy
 * //     updateStrategy: "AUTOMATIC" || "MANUAL",
 * //     versionSelector: "STRING_VALUE",
 * //   },
 * //   resolvedVersion: "STRING_VALUE",
 * //   latestVersion: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   executionRole: "STRING_VALUE",
 * //   description: "STRING_VALUE",
 * //   effectiveSettings: "DOCUMENT_VALUE",
 * //   approvedCapabilities: { // ApprovedCapabilities
 * //     "<keys>": { // CapabilityDefinition Union: only one key present
 * //       filesystem: { // FileSystemCapability
 * //         directory: "STRING_VALUE",
 * //         paths: [ // PathList
 * //           "STRING_VALUE",
 * //         ],
 * //         accessMode: "READ_ONLY" || "READ_WRITE", // required
 * //         createMode: "PRIVATE" || "PUBLIC",
 * //       },
 * //       aws: { // AwsServiceCapability
 * //         services: { // MapServiceToOperationList // required
 * //           "<keys>": [ // OperationList
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       },
 * //       exec: { // ExecCapability
 * //         command: "STRING_VALUE", // required
 * //         args: [ // ArgList
 * //           "STRING_VALUE",
 * //         ],
 * //         timeoutInSeconds: Number("int"),
 * //       },
 * //     },
 * //   },
 * //   inherited: { // ExtensionDefaults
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
 * //   interfaces: { // InterfaceOptionsMap
 * //     "<keys>": { // InterfaceOptions Union: only one key present
 * //       http: { // HttpInterfaceOptions
 * //         authentication: {//  Union: only one key present
 * //           none: true || false,
 * //           runtimeCredentials: {},
 * //           extensionKey: {
 * //             accessKeyId: "STRING_VALUE",
 * //             secretKey: {//  Union: only one key present
 * //               literal: "STRING_VALUE",
 * //               reference: "STRING_VALUE",
 * //             },
 * //           },
 * //         },
 * //         basePath: "STRING_VALUE",
 * //       },
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateProfileEntryCommandInput - {@link UpdateProfileEntryCommandInput}
 * @returns {@link UpdateProfileEntryCommandOutput}
 * @see {@link UpdateProfileEntryCommandInput} for command's `input` shape.
 * @see {@link UpdateProfileEntryCommandOutput} for command's `response` shape.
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
export class UpdateProfileEntryCommand extends command<UpdateProfileEntryCommandInput, UpdateProfileEntryCommandOutput>(
  _ep0,
  _mw0,
  "UpdateProfileEntry",
  UpdateProfileEntry$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateProfileEntryInput;
      output: UpdateProfileEntryOutput;
    };
    sdk: {
      input: UpdateProfileEntryCommandInput;
      output: UpdateProfileEntryCommandOutput;
    };
  };
}
