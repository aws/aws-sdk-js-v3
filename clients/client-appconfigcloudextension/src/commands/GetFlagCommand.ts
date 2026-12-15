// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetFlagRequest, GetFlagResponse } from "../models/models_0";
import { GetFlag$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetFlagCommand}.
 */
export interface GetFlagCommandInput extends GetFlagRequest {}
/**
 * @public
 *
 * The output of {@link GetFlagCommand}.
 */
export interface GetFlagCommandOutput extends GetFlagResponse, __MetadataBearer {}

/**
 * Returns one flag of a feature flag configuration profile from the Extension's local cache. For a
 * profile with variants, the flag's rules are evaluated locally against the request context.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppConfigCloudExtensionClient, GetFlagCommand } from "@aws-sdk/client-appconfigcloudextension"; // ES Modules import
 * // const { AppConfigCloudExtensionClient, GetFlagCommand } = require("@aws-sdk/client-appconfigcloudextension"); // CommonJS import
 * // import type { AppConfigCloudExtensionClientConfig } from "@aws-sdk/client-appconfigcloudextension";
 * const config = {}; // type is AppConfigCloudExtensionClientConfig
 * const client = new AppConfigCloudExtensionClient(config);
 * const input = { // GetFlagRequest
 *   application: "STRING_VALUE", // required
 *   environment: "STRING_VALUE", // required
 *   configuration: "STRING_VALUE", // required
 *   flag: "STRING_VALUE", // required
 *   context: { // RequestContext
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new GetFlagCommand(input);
 * const response = await client.send(command);
 * // { // GetFlagResponse
 * //   enabled: true || false, // required
 * //   variant: "STRING_VALUE",
 * //   attributes: { // FlagAttributes
 * //     "<keys>": { // FlagAttributeValue Union: only one key present
 * //       string: "STRING_VALUE",
 * //       number: Number("double"),
 * //       boolean: true || false,
 * //       stringList: [ // FlagAttributeStringList
 * //         "STRING_VALUE",
 * //       ],
 * //       numberList: [ // FlagAttributeNumberList
 * //         Number("double"),
 * //       ],
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetFlagCommandInput - {@link GetFlagCommandInput}
 * @returns {@link GetFlagCommandOutput}
 * @see {@link GetFlagCommandInput} for command's `input` shape.
 * @see {@link GetFlagCommandOutput} for command's `response` shape.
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
export class GetFlagCommand extends command<GetFlagCommandInput, GetFlagCommandOutput>(
  _ep0,
  _mw0,
  "GetFlag",
  GetFlag$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetFlagRequest;
      output: GetFlagResponse;
    };
    sdk: {
      input: GetFlagCommandInput;
      output: GetFlagCommandOutput;
    };
  };
}
