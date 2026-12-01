// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListConnectionsRequest, ListConnectionsResponse } from "../models/models_0";
import { ListConnections$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListConnectionsCommand}.
 */
export interface ListConnectionsCommandInput extends ListConnectionsRequest {}
/**
 * @public
 *
 * The output of {@link ListConnectionsCommand}.
 */
export interface ListConnectionsCommandOutput extends ListConnectionsResponse, __MetadataBearer {}

/**
 * <p>Lists the connections in your account, most recently updated first.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, ListConnectionsCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, ListConnectionsCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // ListConnectionsRequest
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListConnectionsCommand(input);
 * const response = await client.send(command);
 * // { // ListConnectionsResponse
 * //   items: [ // ConnectionSummaryList // required
 * //     { // ConnectionSummary
 * //       id: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE",
 * //       name: "STRING_VALUE",
 * //       type: "GLUE_DATA_CATALOG" || "BEDROCK_KNOWLEDGE_BASE" || "DATABRICKS" || "SNOWFLAKE",
 * //       status: "CREATING" || "ACTIVE" || "UPDATING" || "DELETING" || "FAILED",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       updatedAt: new Date("TIMESTAMP"),
 * //       dataSource: { // DataSourceReference
 * //         type: "GLUE_DATA_CATALOG" || "BEDROCK_KNOWLEDGE_BASE" || "DATABRICKS" || "SNOWFLAKE", // required
 * //         location: { // DataSourceLocation
 * //           arn: "STRING_VALUE", // required
 * //         },
 * //       },
 * //       scope: { // DataSourceScope
 * //         selectors: [ // ResourceSelectorList
 * //           { // ResourceSelector
 * //             path: [ // PathSegmentList // required
 * //               { // PathSegment
 * //                 level: "STRING_VALUE", // required
 * //                 id: "STRING_VALUE", // required
 * //               },
 * //             ],
 * //           },
 * //         ],
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListConnectionsCommandInput - {@link ListConnectionsCommandInput}
 * @returns {@link ListConnectionsCommandOutput}
 * @see {@link ListConnectionsCommandInput} for command's `input` shape.
 * @see {@link ListConnectionsCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an internal error. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a request rate quota. Wait, then retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.</p>
 *
 * @throws {@link ContextServiceException}
 * <p>Base exception class for all service exceptions from Context service.</p>
 *
 *
 * @example List connections
 * ```javascript
 * // The following example lists the connections in the account, most recently updated first.
 * const input = {
 *   maxResults: 10
 * };
 * const command = new ListConnectionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       arn: "arn:aws:context:us-east-1:111122223333:connection/conn-e5f6a7b8c9d04e1f8a2b3c4d5e6f7a8b",
 *       createdAt: "2026-11-02T17:30:00Z",
 *       dataSource: {
 *         location: {
 *           arn: "arn:aws:glue:us-east-1:111122223333:catalog"
 *         },
 *         type: "GLUE_DATA_CATALOG"
 *       },
 *       id: "conn-e5f6a7b8c9d04e1f8a2b3c4d5e6f7a8b",
 *       name: "sales-analytics",
 *       scope: {
 *         selectors: [
 *           {
 *             path: [
 *               {
 *                 id: "arn:aws:glue:us-east-1:111122223333:catalog",
 *                 level: "glueCatalog"
 *               },
 *               {
 *                 id: "sales_db",
 *                 level: "glueDatabase"
 *               }
 *             ]
 *           }
 *         ]
 *       },
 *       status: "ACTIVE",
 *       type: "GLUE_DATA_CATALOG",
 *       updatedAt: "2026-11-02T17:30:00Z"
 *     },
 *     {
 *       arn: "arn:aws:context:us-east-1:111122223333:connection/conn-c9d0e1f2a3b44c5d9e6f7a8b9c0d1e2f",
 *       createdAt: "2026-10-20T09:15:00Z",
 *       dataSource: {
 *         location: {
 *           arn: "arn:aws:bedrock:us-east-1:111122223333:knowledge-base/KBEXAMPLE1"
 *         },
 *         type: "BEDROCK_KNOWLEDGE_BASE"
 *       },
 *       id: "conn-c9d0e1f2a3b44c5d9e6f7a8b9c0d1e2f",
 *       name: "support-knowledge-base",
 *       status: "ACTIVE",
 *       type: "BEDROCK_KNOWLEDGE_BASE",
 *       updatedAt: "2026-10-20T09:15:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListConnectionsCommand extends command<ListConnectionsCommandInput, ListConnectionsCommandOutput>(
  _ep0,
  _mw0,
  "ListConnections",
  ListConnections$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListConnectionsRequest;
      output: ListConnectionsResponse;
    };
    sdk: {
      input: ListConnectionsCommandInput;
      output: ListConnectionsCommandOutput;
    };
  };
}
