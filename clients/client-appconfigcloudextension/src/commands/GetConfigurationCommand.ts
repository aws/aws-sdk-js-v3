// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetConfigurationRequest, GetConfigurationResponse } from "../models/models_0";
import { GetConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetConfigurationCommand}.
 */
export interface GetConfigurationCommandInput extends GetConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link GetConfigurationCommand}.
 */
export interface GetConfigurationCommandOutput extends GetConfigurationResponse, __MetadataBearer {}

/**
 * Returns the latest deployed configuration for an application, environment, and configuration
 * profile, served from the Extension's local cache. The Extension keeps the cache current by polling
 * AWS AppConfig in the background, so repeated calls don't call AWS AppConfig.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppConfigCloudExtensionClient, GetConfigurationCommand } from "@aws-sdk/client-appconfigcloudextension"; // ES Modules import
 * // const { AppConfigCloudExtensionClient, GetConfigurationCommand } = require("@aws-sdk/client-appconfigcloudextension"); // CommonJS import
 * // import type { AppConfigCloudExtensionClientConfig } from "@aws-sdk/client-appconfigcloudextension";
 * const config = {}; // type is AppConfigCloudExtensionClientConfig
 * const client = new AppConfigCloudExtensionClient(config);
 * const input = { // GetConfigurationRequest
 *   application: "STRING_VALUE", // required
 *   environment: "STRING_VALUE", // required
 *   configuration: "STRING_VALUE", // required
 * };
 * const command = new GetConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // GetConfigurationResponse
 * //   content: new Uint8Array(), // required
 * //   contentType: "STRING_VALUE", // required
 * //   revision: "STRING_VALUE", // required
 * //   versionLabel: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetConfigurationCommandInput - {@link GetConfigurationCommandInput}
 * @returns {@link GetConfigurationCommandOutput}
 * @see {@link GetConfigurationCommandInput} for command's `input` shape.
 * @see {@link GetConfigurationCommandOutput} for command's `response` shape.
 * @see {@link AppConfigCloudExtensionClientResolvedConfig | config} for AppConfigCloudExtensionClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  Access was denied. The reason says whether AWS Cloud Extensions couldn't authenticate the caller, or a
 * service the Extension calls denied it.
 *
 * @throws {@link BadGatewayException} (server fault)
 *  No usable answer came back: from the service AWS Cloud Extensions retrieves its profile from, from the
 * Extension, or from a service the Extension calls. The reason says what to do, such as fixing the profile or
 * role, checking the Extension's settings, or using an earlier version of the Extension.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected internal error occurred. Retry the request.
 *
 * @throws {@link LoopDetectedException} (server fault)
 *  The request is part of a chain of calls that loops back through AWS Cloud Extensions.
 *
 * @throws {@link RequestEntityTooLargeException} (client fault)
 *  The request body is larger than AWS Cloud Extensions accepts.
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *  AWS Cloud Extensions can't serve the request now. Retry it.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The call was throttled. Retry after the time Retry-After gives, when it is set. The reason says what
 * throttled it.
 *
 * @throws {@link UpgradeRequiredException} (client fault)
 *  The Extension needs a newer version of AWS Cloud Extensions. Upgrade it, or use an earlier version of the
 * Extension.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request does not fit the operation's model. The message describes every failure and may change; read
 * reason and errors to act on them.
 *
 * @throws {@link AppConfigCloudExtensionServiceException}
 * <p>Base exception class for all service exceptions from AppConfigCloudExtension service.</p>
 *
 *
 * @public
 */
export class GetConfigurationCommand extends command<GetConfigurationCommandInput, GetConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "GetConfiguration",
  GetConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetConfigurationRequest;
      output: GetConfigurationResponse;
    };
    sdk: {
      input: GetConfigurationCommandInput;
      output: GetConfigurationCommandOutput;
    };
  };
}
