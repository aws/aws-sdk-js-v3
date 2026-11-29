// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateSystemTableRequest, UpdateSystemTableResponse } from "../models/models_3";
import { UpdateSystemTable$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateSystemTableCommand}.
 */
export interface UpdateSystemTableCommandInput extends UpdateSystemTableRequest {}
/**
 * @public
 *
 * The output of {@link UpdateSystemTableCommand}.
 */
export interface UpdateSystemTableCommandOutput extends UpdateSystemTableResponse, __MetadataBearer {}

/**
 * <p>Updates the status of a single Glue system table for the account in the current Region. Provisioning happens asynchronously; use <code>GetSystemTable</code> to retrieve the resulting state of the table.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { GlueClient, UpdateSystemTableCommand } from "@aws-sdk/client-glue"; // ES Modules import
 * // const { GlueClient, UpdateSystemTableCommand } = require("@aws-sdk/client-glue"); // CommonJS import
 * // import type { GlueClientConfig } from "@aws-sdk/client-glue";
 * const config = {}; // type is GlueClientConfig
 * const client = new GlueClient(config);
 * const input = { // UpdateSystemTableRequest
 *   SystemTableType: "STRING_VALUE", // required
 *   Action: "STRING_VALUE", // required
 *   EncryptionConfiguration: { // SystemTableEncryptionConfiguration
 *     EncryptionType: "STRING_VALUE", // required
 *     KmsKeyArn: "STRING_VALUE",
 *   },
 *   AdditionalConfiguration: { // SystemTablesConfigurationMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new UpdateSystemTableCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateSystemTableCommandInput - {@link UpdateSystemTableCommandInput}
 * @returns {@link UpdateSystemTableCommandOutput}
 * @see {@link UpdateSystemTableCommandInput} for command's `input` shape.
 * @see {@link UpdateSystemTableCommandOutput} for command's `response` shape.
 * @see {@link GlueClientResolvedConfig | config} for GlueClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access to a resource was denied.</p>
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *  <p>Two processes are trying to modify a resource simultaneously.</p>
 *
 * @throws {@link InternalServiceException} (server fault)
 *  <p>An internal service error occurred.</p>
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The input provided was not valid.</p>
 *
 * @throws {@link OperationNotSupportedException} (client fault)
 *  <p>The operation is not available in the region.</p>
 *
 * @throws {@link OperationTimeoutException} (client fault)
 *  <p>The operation timed out.</p>
 *
 * @throws {@link ResourceNumberLimitExceededException} (client fault)
 *  <p>A resource numerical limit was exceeded.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The throttling threshhold was exceeded.</p>
 *
 * @throws {@link GlueServiceException}
 * <p>Base exception class for all service exceptions from Glue service.</p>
 *
 *
 * @public
 */
export class UpdateSystemTableCommand extends command<UpdateSystemTableCommandInput, UpdateSystemTableCommandOutput>(
  _ep0,
  _mw0,
  "UpdateSystemTable",
  UpdateSystemTable$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateSystemTableRequest;
      output: {};
    };
    sdk: {
      input: UpdateSystemTableCommandInput;
      output: UpdateSystemTableCommandOutput;
    };
  };
}
