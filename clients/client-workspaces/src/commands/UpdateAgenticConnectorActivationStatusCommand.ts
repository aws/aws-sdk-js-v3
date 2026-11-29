// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  UpdateAgenticConnectorActivationStatusRequest,
  UpdateAgenticConnectorActivationStatusResult,
} from "../models/models_1";
import { UpdateAgenticConnectorActivationStatus$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAgenticConnectorActivationStatusCommand}.
 */
export interface UpdateAgenticConnectorActivationStatusCommandInput extends UpdateAgenticConnectorActivationStatusRequest {}
/**
 * @public
 *
 * The output of {@link UpdateAgenticConnectorActivationStatusCommand}.
 */
export interface UpdateAgenticConnectorActivationStatusCommandOutput extends UpdateAgenticConnectorActivationStatusResult, __MetadataBearer {}

/**
 * <p>Activates or deactivates an agentic connector for your account. Your account setup must be <code>READY</code> first. The change is asynchronous. To track it, check the connector's <code>ActivationStatus</code>. You can repeat the same change safely. An account can have up to 25 activated connectors. If activating a connector would exceed this limit, the operation returns <code>ServiceQuotaExceededException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, UpdateAgenticConnectorActivationStatusCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, UpdateAgenticConnectorActivationStatusCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // UpdateAgenticConnectorActivationStatusRequest
 *   AgenticConnectorId: "STRING_VALUE", // required
 *   ActivationStatus: "ACTIVATED" || "DEACTIVATED", // required
 * };
 * const command = new UpdateAgenticConnectorActivationStatusCommand(input);
 * const response = await client.send(command);
 * // { // UpdateAgenticConnectorActivationStatusResult
 * //   AgenticConnector: { // AgenticConnector
 * //     Id: "STRING_VALUE", // required
 * //     Name: "STRING_VALUE", // required
 * //     Description: "STRING_VALUE",
 * //     ServerType: "HOSTED" || "LOCAL", // required
 * //     Url: "STRING_VALUE",
 * //     Command: "STRING_VALUE",
 * //     Args: [ // AgenticConnectorArguments
 * //       "STRING_VALUE",
 * //     ],
 * //     AuthType: "OAUTH" || "API_KEY" || "NONE", // required
 * //     OAuthConfig: { // AgenticConnectorOAuthConfig
 * //       ClientId: "STRING_VALUE",
 * //       ClientSecretArn: "STRING_VALUE",
 * //       Scopes: [ // OAuthScopes
 * //         "STRING_VALUE",
 * //       ],
 * //       AuthorizationUrl: "STRING_VALUE",
 * //       TokenUrl: "STRING_VALUE",
 * //     },
 * //     ApiKeySecretArn: "STRING_VALUE",
 * //     AllowedTools: [ // AgenticConnectorToolNames
 * //       "STRING_VALUE",
 * //     ],
 * //     BlockedTools: [
 * //       "STRING_VALUE",
 * //     ],
 * //     CreatedAt: new Date("TIMESTAMP"),
 * //     UpdatedAt: new Date("TIMESTAMP"),
 * //     ActivationStatus: "ACTIVATED" || "DEACTIVATED" || "PENDING" || "PENDING_DELETE" || "ACTIVATION_ERROR" || "DEACTIVATION_ERROR", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateAgenticConnectorActivationStatusCommandInput - {@link UpdateAgenticConnectorActivationStatusCommandInput}
 * @returns {@link UpdateAgenticConnectorActivationStatusCommandOutput}
 * @see {@link UpdateAgenticConnectorActivationStatusCommandInput} for command's `input` shape.
 * @see {@link UpdateAgenticConnectorActivationStatusCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of a resource, for example because a name is already in use or the resource is still in use. Resolve the conflict, and then retry your request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource could not be found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota. Request a quota increase or reduce the number of resources in your request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled. Retry the request with exponential backoff.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Your request failed validation. Check the error message for the parameter that isn't valid.</p>
 *
 * @throws {@link WorkSpacesServiceException}
 * <p>Base exception class for all service exceptions from WorkSpaces service.</p>
 *
 *
 * @example Example – Activating a connector
 * ```javascript
 * // The following example activates a connector so that it can be associated with WorkSpaces and persona configurations.
 * const input = {
 *   ActivationStatus: "ACTIVATED",
 *   AgenticConnectorId: "wsacn-github"
 * };
 * const command = new UpdateAgenticConnectorActivationStatusCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticConnector: {
 *     ActivationStatus: "PENDING",
 *     AuthType: "OAUTH",
 *     Id: "wsacn-github",
 *     Name: "github",
 *     ServerType: "HOSTED"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateAgenticConnectorActivationStatusCommand extends command<UpdateAgenticConnectorActivationStatusCommandInput, UpdateAgenticConnectorActivationStatusCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAgenticConnectorActivationStatus",
  UpdateAgenticConnectorActivationStatus$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAgenticConnectorActivationStatusRequest;
      output: UpdateAgenticConnectorActivationStatusResult;
    };
    sdk: {
      input: UpdateAgenticConnectorActivationStatusCommandInput;
      output: UpdateAgenticConnectorActivationStatusCommandOutput;
    };
  };
}
