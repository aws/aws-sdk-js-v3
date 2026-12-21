// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutProviderParametersRequest, PutProviderParametersResponse } from "../models/models_3";
import { PutProviderParameters$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutProviderParametersCommand}.
 */
export interface PutProviderParametersCommandInput extends PutProviderParametersRequest {}
/**
 * @public
 *
 * The output of {@link PutProviderParametersCommand}.
 */
export interface PutProviderParametersCommandOutput extends PutProviderParametersResponse, __MetadataBearer {}

/**
 * Reports the status of a provisioning request to Security Hub, and sends the provider parameters. Security Hub sends a provisioning
 * request to the provider for a provider tenant or a provider deployment. Call this operation to respond to it.
 *
 * Only the provider of an Extended plan product can call this operation, from its registered Amazon Web Services account.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, PutProviderParametersCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, PutProviderParametersCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // PutProviderParametersRequest
 *   MessageId: "STRING_VALUE", // required
 *   CustomerAccountId: "STRING_VALUE", // required
 *   ProvisioningStatus: "ACKNOWLEDGED" || "IN_PROGRESS" || "COMPLETED" || "FAILED", // required
 *   FailedReason: "STRING_VALUE",
 *   ProviderParameters: [ // ProviderParameterList
 *     { // ProviderParameter
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new PutProviderParametersCommand(input);
 * const response = await client.send(command);
 * // { // PutProviderParametersResponse
 * //   MessageId: "STRING_VALUE", // required
 * //   Error: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param PutProviderParametersCommandInput - {@link PutProviderParametersCommandInput}
 * @returns {@link PutProviderParametersCommandOutput}
 * @see {@link PutProviderParametersCommandInput} for command's `input` shape.
 * @see {@link PutProviderParametersCommandOutput} for command's `response` shape.
 * @see {@link SecurityHubClientResolvedConfig | config} for SecurityHubClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform the action specified in the request.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request causes conflict with the current state of the service resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request has failed due to an internal failure of the service.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The limit on the number of requests per second was exceeded.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request has failed validation because it's missing required fields or has invalid inputs.
 *
 * @throws {@link SecurityHubServiceException}
 *
 * Base exception class for all service exceptions from SecurityHub service.
 *
 * @example To report a completed provisioning
 * ```javascript
 * // The following example is a call from a provider. It reports that the provisioning is complete and sends one provider parameter.
 * const input = {
 *   ClientToken: "put-parameters-example-1",
 *   CustomerAccountId: "111122223333",
 *   MessageId: "a1b2c3d4-5678-90ab-cdef-111122223333",
 *   ProviderParameters: [
 *     {
 *       Key: "ProviderEndpoint",
 *       Value: "https://api.example.com"
 *     }
 *   ],
 *   ProvisioningStatus: "COMPLETED"
 * };
 * const command = new PutProviderParametersCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   MessageId: "a1b2c3d4-5678-90ab-cdef-111122223333"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class PutProviderParametersCommand extends command<PutProviderParametersCommandInput, PutProviderParametersCommandOutput>(
  _ep0,
  _mw0,
  "PutProviderParameters",
  PutProviderParameters$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutProviderParametersRequest;
      output: PutProviderParametersResponse;
    };
    sdk: {
      input: PutProviderParametersCommandInput;
      output: PutProviderParametersCommandOutput;
    };
  };
}
