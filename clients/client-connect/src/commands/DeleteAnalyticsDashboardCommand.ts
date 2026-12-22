// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteAnalyticsDashboardRequest, DeleteAnalyticsDashboardResponse } from "../models/models_1";
import { DeleteAnalyticsDashboard$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteAnalyticsDashboardCommand}.
 */
export interface DeleteAnalyticsDashboardCommandInput extends DeleteAnalyticsDashboardRequest {}
/**
 * @public
 *
 * The output of {@link DeleteAnalyticsDashboardCommand}.
 */
export interface DeleteAnalyticsDashboardCommandOutput extends DeleteAnalyticsDashboardResponse, __MetadataBearer {}

/**
 * Deletes an analytics dashboard from the specified Connect Customer instance.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, DeleteAnalyticsDashboardCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, DeleteAnalyticsDashboardCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // DeleteAnalyticsDashboardRequest
 *   InstanceId: "STRING_VALUE", // required
 *   DashboardId: "STRING_VALUE", // required
 * };
 * const command = new DeleteAnalyticsDashboardCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteAnalyticsDashboardCommandInput - {@link DeleteAnalyticsDashboardCommandInput}
 * @returns {@link DeleteAnalyticsDashboardCommandOutput}
 * @see {@link DeleteAnalyticsDashboardCommandInput} for command's `input` shape.
 * @see {@link DeleteAnalyticsDashboardCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * Request processing failed because of an error or failure with the service.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * One or more of the specified parameters are not valid.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request is not valid.
 *
 * @throws {@link ResourceConflictException} (client fault)
 *
 * A resource already has that name.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The throttling limit has been exceeded.
 *
 * @throws {@link ConnectServiceException}
 *
 * Base exception class for all service exceptions from Connect service.
 *
 * @public
 */
export class DeleteAnalyticsDashboardCommand extends command<DeleteAnalyticsDashboardCommandInput, DeleteAnalyticsDashboardCommandOutput>(
  _ep0,
  _mw0,
  "DeleteAnalyticsDashboard",
  DeleteAnalyticsDashboard$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteAnalyticsDashboardRequest;
      output: {};
    };
    sdk: {
      input: DeleteAnalyticsDashboardCommandInput;
      output: DeleteAnalyticsDashboardCommandOutput;
    };
  };
}
