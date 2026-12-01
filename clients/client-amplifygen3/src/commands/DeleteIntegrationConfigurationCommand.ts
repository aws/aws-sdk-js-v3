// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteIntegrationConfigurationRequest, DeleteIntegrationConfigurationResponse } from "../models/models_0";
import { DeleteIntegrationConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteIntegrationConfigurationCommand}.
 */
export interface DeleteIntegrationConfigurationCommandInput extends DeleteIntegrationConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link DeleteIntegrationConfigurationCommand}.
 */
export interface DeleteIntegrationConfigurationCommandOutput extends DeleteIntegrationConfigurationResponse, __MetadataBearer {}

/**
 * <p>Deletes an integration configuration.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, DeleteIntegrationConfigurationCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, DeleteIntegrationConfigurationCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // DeleteIntegrationConfigurationRequest
 *   IntegrationName: "STRING_VALUE", // required
 * };
 * const command = new DeleteIntegrationConfigurationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteIntegrationConfigurationCommandInput - {@link DeleteIntegrationConfigurationCommandInput}
 * @returns {@link DeleteIntegrationConfigurationCommandOutput}
 * @see {@link DeleteIntegrationConfigurationCommandInput} for command's `input` shape.
 * @see {@link DeleteIntegrationConfigurationCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class DeleteIntegrationConfigurationCommand extends command<DeleteIntegrationConfigurationCommandInput, DeleteIntegrationConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "DeleteIntegrationConfiguration",
  DeleteIntegrationConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteIntegrationConfigurationRequest;
      output: {};
    };
    sdk: {
      input: DeleteIntegrationConfigurationCommandInput;
      output: DeleteIntegrationConfigurationCommandOutput;
    };
  };
}
