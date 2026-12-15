// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDashboardRequest, CreateDashboardResponse } from "../models/models_0";
import { CreateDashboard$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDashboardCommand}.
 */
export interface CreateDashboardCommandInput extends CreateDashboardRequest {}
/**
 * @public
 *
 * The output of {@link CreateDashboardCommand}.
 */
export interface CreateDashboardCommandOutput extends CreateDashboardResponse, __MetadataBearer {}

/**
 * > **Important:** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like
 * > to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal.
 * > For more information, see [IoT SiteWise Monitor availability
 * > change](https://docs.aws.amazon.com/iot-sitewise/latest/appguide/iotsitewise-monitor-availability-change.html).
 *
 * Creates a dashboard in an IoT SiteWise Monitor project.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IoTSiteWiseClient, CreateDashboardCommand } from "@aws-sdk/client-iotsitewise"; // ES Modules import
 * // const { IoTSiteWiseClient, CreateDashboardCommand } = require("@aws-sdk/client-iotsitewise"); // CommonJS import
 * // import type { IoTSiteWiseClientConfig } from "@aws-sdk/client-iotsitewise";
 * const config = {}; // type is IoTSiteWiseClientConfig
 * const client = new IoTSiteWiseClient(config);
 * const input = { // CreateDashboardRequest
 *   projectId: "STRING_VALUE", // required
 *   dashboardName: "STRING_VALUE", // required
 *   dashboardDescription: "STRING_VALUE",
 *   dashboardDefinition: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateDashboardCommand(input);
 * const response = await client.send(command);
 * // { // CreateDashboardResponse
 * //   dashboardId: "STRING_VALUE", // required
 * //   dashboardArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateDashboardCommandInput - {@link CreateDashboardCommandInput}
 * @returns {@link CreateDashboardCommandOutput}
 * @see {@link CreateDashboardCommandInput} for command's `input` shape.
 * @see {@link CreateDashboardCommandOutput} for command's `response` shape.
 * @see {@link IoTSiteWiseClientResolvedConfig | config} for IoTSiteWiseClient's `config` shape.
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
export class CreateDashboardCommand extends command<CreateDashboardCommandInput, CreateDashboardCommandOutput>(
  _ep0,
  _mw0,
  "CreateDashboard",
  CreateDashboard$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDashboardRequest;
      output: CreateDashboardResponse;
    };
    sdk: {
      input: CreateDashboardCommandInput;
      output: CreateDashboardCommandOutput;
    };
  };
}
