// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetExtensionInput, GetExtensionOutput } from "../models/models_0";
import { GetExtension$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetExtensionCommand}.
 */
export interface GetExtensionCommandInput extends GetExtensionInput {}
/**
 * @public
 *
 * The output of {@link GetExtensionCommand}.
 */
export interface GetExtensionCommandOutput extends GetExtensionOutput, __MetadataBearer {}

/**
 * Retrieves a released extension by its id. By default returns the latest version; use the version parameter to retrieve a specific release.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudExtensionsClient, GetExtensionCommand } from "@aws-sdk/client-cloudextensions"; // ES Modules import
 * // const { CloudExtensionsClient, GetExtensionCommand } = require("@aws-sdk/client-cloudextensions"); // CommonJS import
 * // import type { CloudExtensionsClientConfig } from "@aws-sdk/client-cloudextensions";
 * const config = {}; // type is CloudExtensionsClientConfig
 * const client = new CloudExtensionsClient(config);
 * const input = { // GetExtensionInput
 *   identifier: "STRING_VALUE", // required
 *   extensionVersion: "STRING_VALUE",
 * };
 * const command = new GetExtensionCommand(input);
 * const response = await client.send(command);
 * // { // GetExtensionOutput
 * //   id: "STRING_VALUE", // required
 * //   displayName: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   version: "STRING_VALUE", // required
 * //   overview: "STRING_VALUE",
 * //   documentationLink: "STRING_VALUE",
 * //   releaseNotes: "STRING_VALUE",
 * //   releasedAt: new Date("TIMESTAMP"), // required
 * //   description: "STRING_VALUE",
 * //   configuration: { // ExtensionConfiguration
 * //     settings: [ // SettingList
 * //       { // Setting
 * //         id: "STRING_VALUE", // required
 * //         displayName: "STRING_VALUE", // required
 * //         description: "STRING_VALUE", // required
 * //         required: true || false,
 * //         activeWhen: "STRING_VALUE",
 * //         definition: { // SettingDefinition Union: only one key present
 * //           string: { // StringSetting
 * //             default: "STRING_VALUE",
 * //             format: "arn" || "filepath",
 * //             pattern: "STRING_VALUE",
 * //             enum: [ // StringEnumList
 * //               "STRING_VALUE",
 * //             ],
 * //             minLength: Number("int"),
 * //             maxLength: Number("int"),
 * //           },
 * //           integer: { // IntegerSetting
 * //             default: Number("long"),
 * //             min: Number("long"),
 * //             max: Number("long"),
 * //           },
 * //           float: { // FloatSetting
 * //             default: Number("double"),
 * //             min: Number("double"),
 * //             max: Number("double"),
 * //           },
 * //           boolean: { // BooleanSetting
 * //             default: true || false,
 * //           },
 * //           array: { // ArraySetting
 * //             minLength: Number("int"),
 * //             maxLength: Number("int"),
 * //             itemDefinition: {//  Union: only one key present
 * //               string: {
 * //                 default: "STRING_VALUE",
 * //                 format: "arn" || "filepath",
 * //                 pattern: "STRING_VALUE",
 * //                 enum: [
 * //                   "STRING_VALUE",
 * //                 ],
 * //                 minLength: Number("int"),
 * //                 maxLength: Number("int"),
 * //               },
 * //               integer: {
 * //                 default: Number("long"),
 * //                 min: Number("long"),
 * //                 max: Number("long"),
 * //               },
 * //               float: {
 * //                 default: Number("double"),
 * //                 min: Number("double"),
 * //                 max: Number("double"),
 * //               },
 * //               boolean: {
 * //                 default: true || false,
 * //               },
 * //               array: {
 * //                 minLength: Number("int"),
 * //                 maxLength: Number("int"),
 * //                 itemDefinition: "<SettingDefinition>", // required
 * //               },
 * //               group: { // GroupSetting
 * //                 settings: [ // required
 * //                   {
 * //                     id: "STRING_VALUE", // required
 * //                     displayName: "STRING_VALUE", // required
 * //                     description: "STRING_VALUE", // required
 * //                     required: true || false,
 * //                     activeWhen: "STRING_VALUE",
 * //                     definition: "<SettingDefinition>", // required
 * //                   },
 * //                 ],
 * //                 capabilities: [ // CapabilityList
 * //                   { // Capability
 * //                     id: "STRING_VALUE", // required
 * //                     purpose: "STRING_VALUE", // required
 * //                     required: true || false,
 * //                     definition: { // CapabilityDefinition Union: only one key present
 * //                       filesystem: { // FileSystemCapability
 * //                         directory: "STRING_VALUE",
 * //                         paths: [ // PathList
 * //                           "STRING_VALUE",
 * //                         ],
 * //                         accessMode: "READ_ONLY" || "READ_WRITE", // required
 * //                         createMode: "PRIVATE" || "PUBLIC",
 * //                       },
 * //                       aws: { // AwsServiceCapability
 * //                         services: { // MapServiceToOperationList // required
 * //                           "<keys>": [ // OperationList
 * //                             "STRING_VALUE",
 * //                           ],
 * //                         },
 * //                       },
 * //                       exec: { // ExecCapability
 * //                         command: "STRING_VALUE", // required
 * //                         args: [ // ArgList
 * //                           "STRING_VALUE",
 * //                         ],
 * //                         timeoutInSeconds: Number("int"),
 * //                       },
 * //                     },
 * //                   },
 * //                 ],
 * //               },
 * //             },
 * //           },
 * //           group: {
 * //             settings: "<SettingList>", // required
 * //             capabilities: [
 * //               {
 * //                 id: "STRING_VALUE", // required
 * //                 purpose: "STRING_VALUE", // required
 * //                 required: true || false,
 * //                 definition: {//  Union: only one key present
 * //                   filesystem: {
 * //                     directory: "STRING_VALUE",
 * //                     paths: [
 * //                       "STRING_VALUE",
 * //                     ],
 * //                     accessMode: "READ_ONLY" || "READ_WRITE", // required
 * //                     createMode: "PRIVATE" || "PUBLIC",
 * //                   },
 * //                   aws: {
 * //                     services: { // required
 * //                       "<keys>": [
 * //                         "STRING_VALUE",
 * //                       ],
 * //                     },
 * //                   },
 * //                   exec: {
 * //                     command: "STRING_VALUE", // required
 * //                     args: [
 * //                       "STRING_VALUE",
 * //                     ],
 * //                     timeoutInSeconds: Number("int"),
 * //                   },
 * //                 },
 * //               },
 * //             ],
 * //           },
 * //         },
 * //       },
 * //     ],
 * //     capabilities: "<CapabilityList>",
 * //     interfaces: [ // InterfaceList
 * //       { // Interface
 * //         id: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param GetExtensionCommandInput - {@link GetExtensionCommandInput}
 * @returns {@link GetExtensionCommandOutput}
 * @see {@link GetExtensionCommandInput} for command's `input` shape.
 * @see {@link GetExtensionCommandOutput} for command's `response` shape.
 * @see {@link CloudExtensionsClientResolvedConfig | config} for CloudExtensionsClient's `config` shape.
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
export class GetExtensionCommand extends command<GetExtensionCommandInput, GetExtensionCommandOutput>(
  _ep0,
  _mw0,
  "GetExtension",
  GetExtension$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetExtensionInput;
      output: GetExtensionOutput;
    };
    sdk: {
      input: GetExtensionCommandInput;
      output: GetExtensionCommandOutput;
    };
  };
}
