// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteAnalyticsWidgetRequest, DeleteAnalyticsWidgetResponse } from "../models/models_1";
import { DeleteAnalyticsWidget$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteAnalyticsWidgetCommand}.
 */
export interface DeleteAnalyticsWidgetCommandInput extends DeleteAnalyticsWidgetRequest {}
/**
 * @public
 *
 * The output of {@link DeleteAnalyticsWidgetCommand}.
 */
export interface DeleteAnalyticsWidgetCommandOutput extends DeleteAnalyticsWidgetResponse, __MetadataBearer {}

/**
 * Deletes an analytics widget from the specified Connect Customer instance. This operation fails with `ResourceInUseException` if the
 * widget is linked from a dashboard.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, DeleteAnalyticsWidgetCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, DeleteAnalyticsWidgetCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // DeleteAnalyticsWidgetRequest
 *   InstanceId: "STRING_VALUE", // required
 *   WidgetId: "STRING_VALUE", // required
 * };
 * const command = new DeleteAnalyticsWidgetCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteAnalyticsWidgetCommandInput - {@link DeleteAnalyticsWidgetCommandInput}
 * @returns {@link DeleteAnalyticsWidgetCommandOutput}
 * @see {@link DeleteAnalyticsWidgetCommandInput} for command's `input` shape.
 * @see {@link DeleteAnalyticsWidgetCommandOutput} for command's `response` shape.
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
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request is not valid.
 *
 * @throws {@link ResourceInUseException} (client fault)
 *
 * That resource is already in use (for example, you're trying to add a record with the same name as an existing record). If you are
 * trying to delete a resource (for example, DeleteHoursOfOperation or DeletePredefinedAttribute), remove its reference from related
 * resources and then try again.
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
export class DeleteAnalyticsWidgetCommand extends command<DeleteAnalyticsWidgetCommandInput, DeleteAnalyticsWidgetCommandOutput>(
  _ep0,
  _mw0,
  "DeleteAnalyticsWidget",
  DeleteAnalyticsWidget$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteAnalyticsWidgetRequest;
      output: {};
    };
    sdk: {
      input: DeleteAnalyticsWidgetCommandInput;
      output: DeleteAnalyticsWidgetCommandOutput;
    };
  };
}
