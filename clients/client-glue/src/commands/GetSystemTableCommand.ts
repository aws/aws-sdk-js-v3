// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSystemTableRequest, GetSystemTableResponse } from "../models/models_2";
import { GetSystemTable$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSystemTableCommand}.
 */
export interface GetSystemTableCommandInput extends GetSystemTableRequest {}
/**
 * @public
 *
 * The output of {@link GetSystemTableCommand}.
 */
export interface GetSystemTableCommandOutput extends GetSystemTableResponse, __MetadataBearer {}

/**
 * <p>Retrieves the status and configuration of a single Glue system table for the account in the current Region.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { GlueClient, GetSystemTableCommand } from "@aws-sdk/client-glue"; // ES Modules import
 * // const { GlueClient, GetSystemTableCommand } = require("@aws-sdk/client-glue"); // CommonJS import
 * // import type { GlueClientConfig } from "@aws-sdk/client-glue";
 * const config = {}; // type is GlueClientConfig
 * const client = new GlueClient(config);
 * const input = { // GetSystemTableRequest
 *   SystemTableType: "STRING_VALUE", // required
 * };
 * const command = new GetSystemTableCommand(input);
 * const response = await client.send(command);
 * // { // GetSystemTableResponse
 * //   SystemTableType: "STRING_VALUE",
 * //   Status: "STRING_VALUE",
 * //   TableArn: "STRING_VALUE",
 * //   StatusDetails: "STRING_VALUE",
 * //   EncryptionConfiguration: { // SystemTableEncryptionConfiguration
 * //     EncryptionType: "STRING_VALUE", // required
 * //     KmsKeyArn: "STRING_VALUE",
 * //   },
 * //   AdditionalConfiguration: { // SystemTablesConfigurationMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetSystemTableCommandInput - {@link GetSystemTableCommandInput}
 * @returns {@link GetSystemTableCommandOutput}
 * @see {@link GetSystemTableCommandInput} for command's `input` shape.
 * @see {@link GetSystemTableCommandOutput} for command's `response` shape.
 * @see {@link GlueClientResolvedConfig | config} for GlueClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access to a resource was denied.</p>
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
 * @throws {@link GlueServiceException}
 * <p>Base exception class for all service exceptions from Glue service.</p>
 *
 *
 * @public
 */
export class GetSystemTableCommand extends command<GetSystemTableCommandInput, GetSystemTableCommandOutput>(
  _ep0,
  _mw0,
  "GetSystemTable",
  GetSystemTable$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSystemTableRequest;
      output: GetSystemTableResponse;
    };
    sdk: {
      input: GetSystemTableCommandInput;
      output: GetSystemTableCommandOutput;
    };
  };
}
