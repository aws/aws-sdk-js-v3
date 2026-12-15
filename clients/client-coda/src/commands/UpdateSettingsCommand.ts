// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateSettingsInput, UpdateSettingsOutput } from "../models/models_0";
import { UpdateSettings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateSettingsCommand}.
 */
export interface UpdateSettingsCommandInput extends UpdateSettingsInput {}
/**
 * @public
 *
 * The output of {@link UpdateSettingsCommand}.
 */
export interface UpdateSettingsCommandOutput extends UpdateSettingsOutput, __MetadataBearer {}

/**
 * <p>Replaces the session context mapping of your service provider account. The operation replaces the entire mapping.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, UpdateSettingsCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, UpdateSettingsCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // UpdateSettingsInput
 *   ClientToken: "STRING_VALUE",
 *   SessionContextMapping: { // SessionContextMapping
 *     OperatorEntity: "STRING_VALUE", // required
 *     OperatorDepartment: "STRING_VALUE",
 *     OperatorTeam: "STRING_VALUE",
 *     Operator: "STRING_VALUE", // required
 *   },
 * };
 * const command = new UpdateSettingsCommand(input);
 * const response = await client.send(command);
 * // { // UpdateSettingsOutput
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
 * @param UpdateSettingsCommandInput - {@link UpdateSettingsCommandInput}
 * @returns {@link UpdateSettingsCommandOutput}
 * @see {@link UpdateSettingsCommandInput} for command's `input` shape.
 * @see {@link UpdateSettingsCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request was rejected because it conflicts with the current state of the resource.</p>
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
export class UpdateSettingsCommand extends command<UpdateSettingsCommandInput, UpdateSettingsCommandOutput>(
  _ep0,
  _mw0,
  "UpdateSettings",
  UpdateSettings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateSettingsInput;
      output: UpdateSettingsOutput;
    };
    sdk: {
      input: UpdateSettingsCommandInput;
      output: UpdateSettingsCommandOutput;
    };
  };
}
