// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSettingsInput, GetSettingsOutput } from "../models/models_0";
import { GetSettings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSettingsCommand}.
 */
export interface GetSettingsCommandInput extends GetSettingsInput {}
/**
 * @public
 *
 * The output of {@link GetSettingsCommand}.
 */
export interface GetSettingsCommandOutput extends GetSettingsOutput, __MetadataBearer {}

/**
 * <p>Returns the settings of your service provider account, including the session context mapping.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, GetSettingsCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, GetSettingsCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = {};
 * const command = new GetSettingsCommand(input);
 * const response = await client.send(command);
 * // { // GetSettingsOutput
 * //   Settings: { // SettingsDetail
 * //     SessionContextMapping: { // SessionContextMapping
 * //       OperatorEntity: "STRING_VALUE", // required
 * //       OperatorDepartment: "STRING_VALUE",
 * //       OperatorTeam: "STRING_VALUE",
 * //       Operator: "STRING_VALUE", // required
 * //     },
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     UpdatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param GetSettingsCommandInput - {@link GetSettingsCommandInput}
 * @returns {@link GetSettingsCommandOutput}
 * @see {@link GetSettingsCommandInput} for command's `input` shape.
 * @see {@link GetSettingsCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected server-side error.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was rejected because of throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request was rejected because the input is not valid.</p>
 *
 * @throws {@link CODAServiceException}
 * <p>Base exception class for all service exceptions from CODA service.</p>
 *
 *
 * @public
 */
export class GetSettingsCommand extends command<GetSettingsCommandInput, GetSettingsCommandOutput>(
  _ep0,
  _mw0,
  "GetSettings",
  GetSettings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetSettingsOutput;
    };
    sdk: {
      input: GetSettingsCommandInput;
      output: GetSettingsCommandOutput;
    };
  };
}
