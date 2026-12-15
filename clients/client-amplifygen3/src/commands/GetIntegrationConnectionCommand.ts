// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetIntegrationConnectionRequest, GetIntegrationConnectionResponse } from "../models/models_0";
import { GetIntegrationConnection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetIntegrationConnectionCommand}.
 */
export interface GetIntegrationConnectionCommandInput extends GetIntegrationConnectionRequest {}
/**
 * @public
 *
 * The output of {@link GetIntegrationConnectionCommand}.
 */
export interface GetIntegrationConnectionCommandOutput extends GetIntegrationConnectionResponse, __MetadataBearer {}

/**
 * Retrieves an integration connection.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetIntegrationConnectionCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetIntegrationConnectionCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetIntegrationConnectionRequest
 *   ConnectionId: "STRING_VALUE", // required
 * };
 * const command = new GetIntegrationConnectionCommand(input);
 * const response = await client.send(command);
 * // { // GetIntegrationConnectionResponse
 * //   ConnectionId: "STRING_VALUE", // required
 * //   IntegrationName: "STRING_VALUE", // required
 * //   IntegrationArn: "STRING_VALUE", // required
 * //   EnvironmentArn: "STRING_VALUE", // required
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetIntegrationConnectionCommandInput - {@link GetIntegrationConnectionCommandInput}
 * @returns {@link GetIntegrationConnectionCommandOutput}
 * @see {@link GetIntegrationConnectionCommandInput} for command's `input` shape.
 * @see {@link GetIntegrationConnectionCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error occurred. Retry the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the request rate exceeds the allowed limit.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request contains invalid parameters or is otherwise malformed.
 *
 * @throws {@link AmplifyGen3ServiceException}
 *
 * Base exception class for all service exceptions from AmplifyGen3 service.
 *
 * @public
 */
export class GetIntegrationConnectionCommand extends command<GetIntegrationConnectionCommandInput, GetIntegrationConnectionCommandOutput>(
  _ep0,
  _mw0,
  "GetIntegrationConnection",
  GetIntegrationConnection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetIntegrationConnectionRequest;
      output: GetIntegrationConnectionResponse;
    };
    sdk: {
      input: GetIntegrationConnectionCommandInput;
      output: GetIntegrationConnectionCommandOutput;
    };
  };
}
