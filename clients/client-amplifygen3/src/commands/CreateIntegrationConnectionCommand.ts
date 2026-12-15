// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateIntegrationConnectionRequest, CreateIntegrationConnectionResponse } from "../models/models_0";
import { CreateIntegrationConnection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateIntegrationConnectionCommand}.
 */
export interface CreateIntegrationConnectionCommandInput extends CreateIntegrationConnectionRequest {}
/**
 * @public
 *
 * The output of {@link CreateIntegrationConnectionCommand}.
 */
export interface CreateIntegrationConnectionCommandOutput extends CreateIntegrationConnectionResponse, __MetadataBearer {}

/**
 * <p>Creates a connection between an integration configuration and an environment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, CreateIntegrationConnectionCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, CreateIntegrationConnectionCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // CreateIntegrationConnectionRequest
 *   IntegrationArn: "STRING_VALUE", // required
 *   EnvironmentArn: "STRING_VALUE", // required
 * };
 * const command = new CreateIntegrationConnectionCommand(input);
 * const response = await client.send(command);
 * // { // CreateIntegrationConnectionResponse
 * //   ConnectionId: "STRING_VALUE", // required
 * //   IntegrationName: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateIntegrationConnectionCommandInput - {@link CreateIntegrationConnectionCommandInput}
 * @returns {@link CreateIntegrationConnectionCommandOutput}
 * @see {@link CreateIntegrationConnectionCommandInput} for command's `input` shape.
 * @see {@link CreateIntegrationConnectionCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota for your account.</p>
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
export class CreateIntegrationConnectionCommand extends command<CreateIntegrationConnectionCommandInput, CreateIntegrationConnectionCommandOutput>(
  _ep0,
  _mw0,
  "CreateIntegrationConnection",
  CreateIntegrationConnection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateIntegrationConnectionRequest;
      output: CreateIntegrationConnectionResponse;
    };
    sdk: {
      input: CreateIntegrationConnectionCommandInput;
      output: CreateIntegrationConnectionCommandOutput;
    };
  };
}
