// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteIntentDefinitionRequest, DeleteIntentDefinitionResponse } from "../models/models_0";
import { DeleteIntentDefinition$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteIntentDefinitionCommand}.
 */
export interface DeleteIntentDefinitionCommandInput extends DeleteIntentDefinitionRequest {}
/**
 * @public
 *
 * The output of {@link DeleteIntentDefinitionCommand}.
 */
export interface DeleteIntentDefinitionCommandOutput extends DeleteIntentDefinitionResponse, __MetadataBearer {}

/**
 * Deletes the intent definition for an intent domain in a domain.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CustomerProfilesClient, DeleteIntentDefinitionCommand } from "@aws-sdk/client-customer-profiles"; // ES Modules import
 * // const { CustomerProfilesClient, DeleteIntentDefinitionCommand } = require("@aws-sdk/client-customer-profiles"); // CommonJS import
 * // import type { CustomerProfilesClientConfig } from "@aws-sdk/client-customer-profiles";
 * const config = {}; // type is CustomerProfilesClientConfig
 * const client = new CustomerProfilesClient(config);
 * const input = { // DeleteIntentDefinitionRequest
 *   DomainName: "STRING_VALUE", // required
 *   IntentDomain: "DEFAULT", // required
 * };
 * const command = new DeleteIntentDefinitionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteIntentDefinitionCommandInput - {@link DeleteIntentDefinitionCommandInput}
 * @returns {@link DeleteIntentDefinitionCommandOutput}
 * @see {@link DeleteIntentDefinitionCommandInput} for command's `input` shape.
 * @see {@link DeleteIntentDefinitionCommandOutput} for command's `response` shape.
 * @see {@link CustomerProfilesClientResolvedConfig | config} for CustomerProfilesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal service error occurred.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource does not exist, or access was denied.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * You exceeded the maximum number of requests.
 *
 * @throws {@link CustomerProfilesServiceException}
 *
 * Base exception class for all service exceptions from CustomerProfiles service.
 *
 * @public
 */
export class DeleteIntentDefinitionCommand extends command<DeleteIntentDefinitionCommandInput, DeleteIntentDefinitionCommandOutput>(
  _ep0,
  _mw0,
  "DeleteIntentDefinition",
  DeleteIntentDefinition$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteIntentDefinitionRequest;
      output: {};
    };
    sdk: {
      input: DeleteIntentDefinitionCommandInput;
      output: DeleteIntentDefinitionCommandOutput;
    };
  };
}
