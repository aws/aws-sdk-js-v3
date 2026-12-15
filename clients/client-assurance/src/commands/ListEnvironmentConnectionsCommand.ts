// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListEnvironmentConnectionsInput, ListEnvironmentConnectionsOutput } from "../models/models_0";
import { ListEnvironmentConnections$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListEnvironmentConnectionsCommand}.
 */
export interface ListEnvironmentConnectionsCommandInput extends ListEnvironmentConnectionsInput {}
/**
 * @public
 *
 * The output of {@link ListEnvironmentConnectionsCommand}.
 */
export interface ListEnvironmentConnectionsCommandOutput extends ListEnvironmentConnectionsOutput, __MetadataBearer {}

/**
 * <p>Lists the connections for a governance environment. To return only some connections, specify <code>filters</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListEnvironmentConnectionsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListEnvironmentConnectionsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListEnvironmentConnectionsInput
 *   environmentArn: "STRING_VALUE", // required
 *   filters: [ // ConnectionFilterList
 *     { // ConnectionFilter
 *       name: "connection-type", // required
 *       values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListEnvironmentConnectionsCommand(input);
 * const response = await client.send(command);
 * // { // ListEnvironmentConnectionsOutput
 * //   items: [ // ConnectionList // required
 * //     { // EnvironmentConnectionSummary
 * //       connectionType: "s3" || "github" || "sharepoint", // required
 * //       status: "ACTIVE" || "PENDING", // required
 * //       connectionId: "STRING_VALUE",
 * //       s3: { // S3ConnectionDetails
 * //         sourceUri: "STRING_VALUE", // required
 * //         expectedBucketOwner: "STRING_VALUE",
 * //       },
 * //       github: { // GitHubConnectionDetails
 * //         account: "STRING_VALUE", // required
 * //       },
 * //       sharepoint: { // SharePointConnectionDetails
 * //         tenantId: "STRING_VALUE", // required
 * //         siteUrl: "STRING_VALUE",
 * //         sites: [ // SiteUrlList
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //       createdAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListEnvironmentConnectionsCommandInput - {@link ListEnvironmentConnectionsCommandInput}
 * @returns {@link ListEnvironmentConnectionsCommandOutput}
 * @see {@link ListEnvironmentConnectionsCommandInput} for command's `input` shape.
 * @see {@link ListEnvironmentConnectionsCommandOutput} for command's `response` shape.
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
 * @example List all connections
 * ```javascript
 * // Lists all connections configured for the payments team's governance environment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 * };
 * const command = new ListEnvironmentConnectionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       connectionType: "s3",
 *       createdAt: "2026-03-14T09:30:00Z",
 *       s3: {
 *         sourceUri: "s3://payments-prod-evidence/pci-dss/"
 *       },
 *       status: "ACTIVE"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example List S3 connections only
 * ```javascript
 * // Lists only Amazon S3 connections by filtering on connection-type.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   filters: [
 *     {
 *       name: "connection-type",
 *       values: [
 *         "s3"
 *       ]
 *     }
 *   ]
 * };
 * const command = new ListEnvironmentConnectionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       connectionType: "s3",
 *       createdAt: "2026-03-14T09:30:00Z",
 *       s3: {
 *         sourceUri: "s3://payments-prod-evidence/pci-dss/"
 *       },
 *       status: "ACTIVE"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListEnvironmentConnectionsCommand extends command<ListEnvironmentConnectionsCommandInput, ListEnvironmentConnectionsCommandOutput>(
  _ep0,
  _mw0,
  "ListEnvironmentConnections",
  ListEnvironmentConnections$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListEnvironmentConnectionsInput;
      output: ListEnvironmentConnectionsOutput;
    };
    sdk: {
      input: ListEnvironmentConnectionsCommandInput;
      output: ListEnvironmentConnectionsCommandOutput;
    };
  };
}
