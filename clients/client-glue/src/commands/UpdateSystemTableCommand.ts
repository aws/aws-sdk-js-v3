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
 * Updates the status of a single Glue system table for the account in the current Region. Provisioning happens asynchronously; use
 * `GetSystemTable` to retrieve the resulting state of the table.
 *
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
 *
 * Access to a resource was denied.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *
 * Two processes are trying to modify a resource simultaneously.
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * An internal service error occurred.
 *
 * @throws {@link InvalidInputException} (client fault)
 *
 * The input provided was not valid.
 *
 * @throws {@link OperationNotSupportedException} (client fault)
 *
 * The operation is not available in the region.
 *
 * @throws {@link OperationTimeoutException} (client fault)
 *
 * The operation timed out.
 *
 * @throws {@link ResourceNumberLimitExceededException} (client fault)
 *
 * A resource numerical limit was exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The throttling threshhold was exceeded.
 *
 * @throws {@link GlueServiceException}
 *
 * Base exception class for all service exceptions from Glue service.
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
