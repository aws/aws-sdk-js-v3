// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateAnalyticsWidgetMetadataRequest, UpdateAnalyticsWidgetMetadataResponse } from "../models/models_3";
import { UpdateAnalyticsWidgetMetadata$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAnalyticsWidgetMetadataCommand}.
 */
export interface UpdateAnalyticsWidgetMetadataCommandInput extends UpdateAnalyticsWidgetMetadataRequest {}
/**
 * @public
 *
 * The output of {@link UpdateAnalyticsWidgetMetadataCommand}.
 */
export interface UpdateAnalyticsWidgetMetadataCommandOutput extends UpdateAnalyticsWidgetMetadataResponse, __MetadataBearer {}

/**
 * Updates the name, description, and status of an analytics widget in the specified Connect Customer instance. To update the presentation
 * or the metrics, use `UpdateAnalyticsWidgetContent`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, UpdateAnalyticsWidgetMetadataCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, UpdateAnalyticsWidgetMetadataCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // UpdateAnalyticsWidgetMetadataRequest
 *   InstanceId: "STRING_VALUE", // required
 *   WidgetId: "STRING_VALUE", // required
 *   Name: "STRING_VALUE",
 *   Description: "STRING_VALUE",
 *   Status: "PUBLISHED" || "SAVED",
 * };
 * const command = new UpdateAnalyticsWidgetMetadataCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateAnalyticsWidgetMetadataCommandInput - {@link UpdateAnalyticsWidgetMetadataCommandInput}
 * @returns {@link UpdateAnalyticsWidgetMetadataCommandOutput}
 * @see {@link UpdateAnalyticsWidgetMetadataCommandInput} for command's `input` shape.
 * @see {@link UpdateAnalyticsWidgetMetadataCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link DuplicateResourceException} (client fault)
 *
 * A resource with the specified name already exists.
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * Request processing failed because of an error or failure with the service.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request is not valid.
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
export class UpdateAnalyticsWidgetMetadataCommand extends command<UpdateAnalyticsWidgetMetadataCommandInput, UpdateAnalyticsWidgetMetadataCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAnalyticsWidgetMetadata",
  UpdateAnalyticsWidgetMetadata$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAnalyticsWidgetMetadataRequest;
      output: {};
    };
    sdk: {
      input: UpdateAnalyticsWidgetMetadataCommandInput;
      output: UpdateAnalyticsWidgetMetadataCommandOutput;
    };
  };
}
