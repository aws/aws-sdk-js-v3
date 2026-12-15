// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ExecuteActionRequest, ExecuteActionResponse } from "../models/models_1";
import { ExecuteAction$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ExecuteActionCommand}.
 */
export interface ExecuteActionCommandInput extends ExecuteActionRequest {}
/**
 * @public
 *
 * The output of {@link ExecuteActionCommand}.
 */
export interface ExecuteActionCommandOutput extends ExecuteActionResponse, __MetadataBearer {}

/**
 * Executes an action on a target resource.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IoTSiteWiseClient, ExecuteActionCommand } from "@aws-sdk/client-iotsitewise"; // ES Modules import
 * // const { IoTSiteWiseClient, ExecuteActionCommand } = require("@aws-sdk/client-iotsitewise"); // CommonJS import
 * // import type { IoTSiteWiseClientConfig } from "@aws-sdk/client-iotsitewise";
 * const config = {}; // type is IoTSiteWiseClientConfig
 * const client = new IoTSiteWiseClient(config);
 * const input = { // ExecuteActionRequest
 *   targetResource: { // TargetResource
 *     assetId: "STRING_VALUE",
 *     computationModelId: "STRING_VALUE",
 *   },
 *   actionDefinitionId: "STRING_VALUE", // required
 *   actionPayload: { // ActionPayload
 *     stringValue: "STRING_VALUE", // required
 *   },
 *   clientToken: "STRING_VALUE",
 *   resolveTo: { // ResolveTo
 *     assetId: "STRING_VALUE", // required
 *   },
 * };
 * const command = new ExecuteActionCommand(input);
 * const response = await client.send(command);
 * // { // ExecuteActionResponse
 * //   actionId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param ExecuteActionCommandInput - {@link ExecuteActionCommandInput}
 * @returns {@link ExecuteActionCommandOutput}
 * @see {@link ExecuteActionCommandInput} for command's `input` shape.
 * @see {@link ExecuteActionCommandOutput} for command's `response` shape.
 * @see {@link IoTSiteWiseClientResolvedConfig | config} for IoTSiteWiseClient's `config` shape.
 *
 * @throws {@link ConflictingOperationException} (client fault)
 *
 * Your request has conflicting operations. This can occur if you're trying to perform more than one operation on the same resource at the
 * same time.
 *
 * @throws {@link InternalFailureException} (server fault)
 *
 * IoT SiteWise can't process your request right now. Try again later.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request isn't valid. This can occur if your request contains malformed JSON or unsupported characters. Check your request and try
 * again.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * You've reached the quota for a resource. For example, this can occur if you're trying to associate more than the allowed number of
 * child assets or attempting to create more than the allowed number of properties for an asset model.
 *
 * For more information, see [Quotas](https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html) in the *IoT SiteWise User
 * Guide*.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource can't be found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * Your request exceeded a rate limit. For example, you might have exceeded the number of IoT SiteWise assets that can be created per
 * second, the allowed number of messages per second, and so on.
 *
 * For more information, see [Quotas](https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html) in the *IoT SiteWise User
 * Guide*.
 *
 * @throws {@link IoTSiteWiseServiceException}
 *
 * Base exception class for all service exceptions from IoTSiteWise service.
 *
 * @public
 */
export class ExecuteActionCommand extends command<ExecuteActionCommandInput, ExecuteActionCommandOutput>(
  _ep0,
  _mw0,
  "ExecuteAction",
  ExecuteAction$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ExecuteActionRequest;
      output: ExecuteActionResponse;
    };
    sdk: {
      input: ExecuteActionCommandInput;
      output: ExecuteActionCommandOutput;
    };
  };
}
