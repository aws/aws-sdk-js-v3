// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteEnvironmentConnectionInput, DeleteEnvironmentConnectionOutput } from "../models/models_0";
import { DeleteEnvironmentConnection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteEnvironmentConnectionCommand}.
 */
export interface DeleteEnvironmentConnectionCommandInput extends DeleteEnvironmentConnectionInput {}
/**
 * @public
 *
 * The output of {@link DeleteEnvironmentConnectionCommand}.
 */
export interface DeleteEnvironmentConnectionCommandOutput extends DeleteEnvironmentConnectionOutput, __MetadataBearer {}

/**
 * <p>Deletes a connection from a governance environment. Specify the connection in <code>providerConfig</code>. Deleting a connection doesn't delete any evidence.</p> <p>If the connection doesn't exist, the operation succeeds without returning an error.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, DeleteEnvironmentConnectionCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, DeleteEnvironmentConnectionCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // DeleteEnvironmentConnectionInput
 *   environmentArn: "STRING_VALUE", // required
 *   connectionId: "STRING_VALUE",
 *   providerConfig: { // ConnectionProviderKey Union: only one key present
 *     s3: { // S3ConnectionKey
 *       sourceUri: "STRING_VALUE", // required
 *     },
 *     github: { // GitHubConnectionKey
 *       account: "STRING_VALUE", // required
 *     },
 *     sharepoint: { // SharePointConnectionKey
 *       tenantId: "STRING_VALUE", // required
 *     },
 *   },
 * };
 * const command = new DeleteEnvironmentConnectionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteEnvironmentConnectionCommandInput - {@link DeleteEnvironmentConnectionCommandInput}
 * @returns {@link DeleteEnvironmentConnectionCommandOutput}
 * @see {@link DeleteEnvironmentConnectionCommandInput} for command's `input` shape.
 * @see {@link DeleteEnvironmentConnectionCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example Delete an S3 evidence connection
 * ```javascript
 * // Removes the Amazon S3 evidence connection from the payments team's governance environment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   providerConfig: {
 *     s3: {
 *       sourceUri: "s3://payments-prod-evidence/pci-dss/"
 *     }
 *   }
 * };
 * const command = new DeleteEnvironmentConnectionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteEnvironmentConnectionCommand extends command<DeleteEnvironmentConnectionCommandInput, DeleteEnvironmentConnectionCommandOutput>(
  _ep0,
  _mw0,
  "DeleteEnvironmentConnection",
  DeleteEnvironmentConnection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteEnvironmentConnectionInput;
      output: {};
    };
    sdk: {
      input: DeleteEnvironmentConnectionCommandInput;
      output: DeleteEnvironmentConnectionCommandOutput;
    };
  };
}
