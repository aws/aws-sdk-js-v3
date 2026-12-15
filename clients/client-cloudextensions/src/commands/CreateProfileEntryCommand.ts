// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateProfileEntryInput, CreateProfileEntryOutput } from "../models/models_0";
import { CreateProfileEntry$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateProfileEntryCommand}.
 */
export interface CreateProfileEntryCommandInput extends CreateProfileEntryInput {}
/**
 * @public
 *
 * The output of {@link CreateProfileEntryCommand}.
 */
export interface CreateProfileEntryCommandOutput extends CreateProfileEntryOutput, __MetadataBearer {}

/**
 * Creates a profile entry that binds an extension to a profile. The extension must exist and the profile must not already have an entry for that extension.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudExtensionsClient, CreateProfileEntryCommand } from "@aws-sdk/client-cloudextensions"; // ES Modules import
 * // const { CloudExtensionsClient, CreateProfileEntryCommand } = require("@aws-sdk/client-cloudextensions"); // CommonJS import
 * // import type { CloudExtensionsClientConfig } from "@aws-sdk/client-cloudextensions";
 * const config = {}; // type is CloudExtensionsClientConfig
 * const client = new CloudExtensionsClient(config);
 * const input = { // CreateProfileEntryInput
 *   profileIdentifier: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   extensionIdentifier: "STRING_VALUE", // required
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
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateProfileEntryCommand(input);
 * const response = await client.send(command);
 * // { // CreateProfileEntryOutput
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
 * @param CreateProfileEntryCommandInput - {@link CreateProfileEntryCommandInput}
 * @returns {@link CreateProfileEntryCommandOutput}
 * @see {@link CreateProfileEntryCommandInput} for command's `input` shape.
 * @see {@link CreateProfileEntryCommandOutput} for command's `response` shape.
 * @see {@link CloudExtensionsClientResolvedConfig | config} for CloudExtensionsClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource does not exist or the caller does not have permission to access it.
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
export class CreateProfileEntryCommand extends command<CreateProfileEntryCommandInput, CreateProfileEntryCommandOutput>(
  _ep0,
  _mw0,
  "CreateProfileEntry",
  CreateProfileEntry$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateProfileEntryInput;
      output: CreateProfileEntryOutput;
    };
    sdk: {
      input: CreateProfileEntryCommandInput;
      output: CreateProfileEntryCommandOutput;
    };
  };
}
