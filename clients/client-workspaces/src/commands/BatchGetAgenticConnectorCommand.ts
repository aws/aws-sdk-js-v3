// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetAgenticConnectorRequest, BatchGetAgenticConnectorResult } from "../models/models_0";
import { BatchGetAgenticConnector$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetAgenticConnectorCommand}.
 */
export interface BatchGetAgenticConnectorCommandInput extends BatchGetAgenticConnectorRequest {}
/**
 * @public
 *
 * The output of {@link BatchGetAgenticConnectorCommand}.
 */
export interface BatchGetAgenticConnectorCommandOutput extends BatchGetAgenticConnectorResult, __MetadataBearer {}

/**
 * <p>Describes the specified agentic connectors.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, BatchGetAgenticConnectorCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, BatchGetAgenticConnectorCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // BatchGetAgenticConnectorRequest
 *   AgenticConnectorIds: [ // AgenticConnectorLookupIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchGetAgenticConnectorCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetAgenticConnectorResult
 * //   Connectors: [ // AgenticConnectorDetailList // required
 * //     { // AgenticConnector
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       ServerType: "HOSTED" || "LOCAL", // required
 * //       Url: "STRING_VALUE",
 * //       Command: "STRING_VALUE",
 * //       Args: [ // AgenticConnectorArguments
 * //         "STRING_VALUE",
 * //       ],
 * //       AuthType: "OAUTH" || "API_KEY" || "NONE", // required
 * //       OAuthConfig: { // AgenticConnectorOAuthConfig
 * //         ClientId: "STRING_VALUE",
 * //         ClientSecretArn: "STRING_VALUE",
 * //         Scopes: [ // OAuthScopes
 * //           "STRING_VALUE",
 * //         ],
 * //         AuthorizationUrl: "STRING_VALUE",
 * //         TokenUrl: "STRING_VALUE",
 * //       },
 * //       ApiKeySecretArn: "STRING_VALUE",
 * //       AllowedTools: [ // AgenticConnectorToolNames
 * //         "STRING_VALUE",
 * //       ],
 * //       BlockedTools: [
 * //         "STRING_VALUE",
 * //       ],
 * //       CreatedAt: new Date("TIMESTAMP"),
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //       ActivationStatus: "ACTIVATED" || "DEACTIVATED" || "PENDING" || "PENDING_DELETE" || "ACTIVATION_ERROR" || "DEACTIVATION_ERROR", // required
 * //     },
 * //   ],
 * //   Errors: [ // AgenticConnectorErrorList // required
 * //     { // AgenticConnectorError
 * //       AgenticConnectorId: "STRING_VALUE", // required
 * //       ErrorCode: "NOT_FOUND", // required
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetAgenticConnectorCommandInput - {@link BatchGetAgenticConnectorCommandInput}
 * @returns {@link BatchGetAgenticConnectorCommandOutput}
 * @see {@link BatchGetAgenticConnectorCommandInput} for command's `input` shape.
 * @see {@link BatchGetAgenticConnectorCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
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
 * @example Example – Getting details for a connector
 * ```javascript
 * // The following example gets the configuration of a connector.
 * const input = {
 *   AgenticConnectorIds: [
 *     "wsacn-github"
 *   ]
 * };
 * const command = new BatchGetAgenticConnectorCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Connectors: [
 *     {
 *       ActivationStatus: "ACTIVATED",
 *       AuthType: "OAUTH",
 *       CreatedAt: "2026-11-01T17:00:00Z",
 *       Description: "Repositories, issues and pull requests on github.com.",
 *       Id: "wsacn-github",
 *       Name: "github",
 *       ServerType: "HOSTED",
 *       UpdatedAt: "2026-11-02T09:30:00Z",
 *       Url: "https://api.githubcopilot.com/mcp/"
 *     }
 *   ],
 *   Errors:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetAgenticConnectorCommand extends command<BatchGetAgenticConnectorCommandInput, BatchGetAgenticConnectorCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetAgenticConnector",
  BatchGetAgenticConnector$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetAgenticConnectorRequest;
      output: BatchGetAgenticConnectorResult;
    };
    sdk: {
      input: BatchGetAgenticConnectorCommandInput;
      output: BatchGetAgenticConnectorCommandOutput;
    };
  };
}
