// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetConnectionRequest, GetConnectionResponse } from "../models/models_0";
import { GetConnection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetConnectionCommand}.
 */
export interface GetConnectionCommandInput extends GetConnectionRequest {}
/**
 * @public
 *
 * The output of {@link GetConnectionCommand}.
 */
export interface GetConnectionCommandOutput extends GetConnectionResponse, __MetadataBearer {}

/**
 * <p>Returns a connection's configuration and status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, GetConnectionCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, GetConnectionCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // GetConnectionRequest
 *   connectionId: "STRING_VALUE", // required
 * };
 * const command = new GetConnectionCommand(input);
 * const response = await client.send(command);
 * // { // GetConnectionResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   name: "STRING_VALUE", // required
 * //   dataSource: { // DataSourceReference
 * //     type: "GLUE_DATA_CATALOG" || "BEDROCK_KNOWLEDGE_BASE" || "DATABRICKS" || "SNOWFLAKE", // required
 * //     location: { // DataSourceLocation
 * //       arn: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   scope: { // DataSourceScope
 * //     selectors: [ // ResourceSelectorList
 * //       { // ResourceSelector
 * //         path: [ // PathSegmentList // required
 * //           { // PathSegment
 * //             level: "STRING_VALUE", // required
 * //             id: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //       },
 * //     ],
 * //   },
 * //   accessConfig: { // AccessConfig Union: only one key present
 * //     iamRole: { // IamRoleAccess
 * //       roleArn: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   syncSchedule: { // SyncSchedule Union: only one key present
 * //     frequency: "HOURLY" || "DAILY" || "WEEKLY" || "MONTHLY",
 * //     cronExpression: "STRING_VALUE",
 * //   },
 * //   ingestionConfig: { // IngestionConfig
 * //     roleArn: "STRING_VALUE", // required
 * //   },
 * //   glueConnectionMappings: [ // GlueConnectionMappingList
 * //     { // GlueConnectionMapping
 * //       path: [ // required
 * //         {
 * //           level: "STRING_VALUE", // required
 * //           id: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       glueConnectionArn: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   status: "CREATING" || "ACTIVE" || "UPDATING" || "DELETING" || "FAILED", // required
 * //   failure: { // ConnectionFailure
 * //     code: "GLUE_CONNECTION_UNAVAILABLE", // required
 * //     message: "STRING_VALUE", // required
 * //   },
 * //   subStatus: "GLUE_CONNECTION_CREATED" || "GLUE_CONNECTION_VALIDATED" || "SYNC_JOB_CREATED",
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetConnectionCommandInput - {@link GetConnectionCommandInput}
 * @returns {@link GetConnectionCommandOutput}
 * @see {@link GetConnectionCommandInput} for command's `input` shape.
 * @see {@link GetConnectionCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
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
 * @example Get a connection
 * ```javascript
 * // The following example returns the configuration and status of the connection conn-e5f6a7b8c9d04e1f8a2b3c4d5e6f7a8b.
 * const input = {
 *   connectionId: "conn-e5f6a7b8c9d04e1f8a2b3c4d5e6f7a8b"
 * };
 * const command = new GetConnectionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   accessConfig: {
 *     iamRole: {
 *       roleArn: "arn:aws:iam::111122223333:role/ContextGlueReadRole"
 *     }
 *   },
 *   arn: "arn:aws:context:us-east-1:111122223333:connection/conn-e5f6a7b8c9d04e1f8a2b3c4d5e6f7a8b",
 *   createdAt: "2026-11-02T17:30:00Z",
 *   dataSource: {
 *     location: {
 *       arn: "arn:aws:glue:us-east-1:111122223333:catalog"
 *     },
 *     type: "GLUE_DATA_CATALOG"
 *   },
 *   id: "conn-e5f6a7b8c9d04e1f8a2b3c4d5e6f7a8b",
 *   ingestionConfig: {
 *     roleArn: "arn:aws:iam::111122223333:role/ContextIngestionRole"
 *   },
 *   name: "sales-analytics",
 *   scope: {
 *     selectors: [
 *       {
 *         path: [
 *           {
 *             id: "arn:aws:glue:us-east-1:111122223333:catalog",
 *             level: "glueCatalog"
 *           },
 *           {
 *             id: "sales_db",
 *             level: "glueDatabase"
 *           }
 *         ]
 *       }
 *     ]
 *   },
 *   status: "ACTIVE",
 *   updatedAt: "2026-11-02T17:30:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetConnectionCommand extends command<GetConnectionCommandInput, GetConnectionCommandOutput>(
  _ep0,
  _mw0,
  "GetConnection",
  GetConnection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetConnectionRequest;
      output: GetConnectionResponse;
    };
    sdk: {
      input: GetConnectionCommandInput;
      output: GetConnectionCommandOutput;
    };
  };
}
