// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateConnectionRequest, UpdateConnectionResponse } from "../models/models_0";
import { UpdateConnection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateConnectionCommand}.
 */
export interface UpdateConnectionCommandInput extends UpdateConnectionRequest {}
/**
 * @public
 *
 * The output of {@link UpdateConnectionCommand}.
 */
export interface UpdateConnectionCommandOutput extends UpdateConnectionResponse, __MetadataBearer {}

/**
 * <p>Updates a connection's configuration.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, UpdateConnectionCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, UpdateConnectionCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // UpdateConnectionRequest
 *   connectionId: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   scope: { // DataSourceScope
 *     selectors: [ // ResourceSelectorList
 *       { // ResourceSelector
 *         path: [ // PathSegmentList // required
 *           { // PathSegment
 *             level: "STRING_VALUE", // required
 *             id: "STRING_VALUE", // required
 *           },
 *         ],
 *       },
 *     ],
 *   },
 *   accessConfig: { // AccessConfig Union: only one key present
 *     iamRole: { // IamRoleAccess
 *       roleArn: "STRING_VALUE", // required
 *     },
 *   },
 *   syncSchedule: { // SyncSchedule Union: only one key present
 *     frequency: "HOURLY" || "DAILY" || "WEEKLY" || "MONTHLY",
 *     cronExpression: "STRING_VALUE",
 *   },
 *   ingestionConfig: { // IngestionConfig
 *     roleArn: "STRING_VALUE", // required
 *   },
 *   glueConnectionMappings: [ // GlueConnectionMappingList
 *     { // GlueConnectionMapping
 *       path: [ // required
 *         {
 *           level: "STRING_VALUE", // required
 *           id: "STRING_VALUE", // required
 *         },
 *       ],
 *       glueConnectionArn: "STRING_VALUE", // required
 *     },
 *   ],
 *   publish: true || false,
 * };
 * const command = new UpdateConnectionCommand(input);
 * const response = await client.send(command);
 * // { // UpdateConnectionResponse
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
 * @param UpdateConnectionCommandInput - {@link UpdateConnectionCommandInput}
 * @returns {@link UpdateConnectionCommandOutput}
 * @see {@link UpdateConnectionCommandInput} for command's `input` shape.
 * @see {@link UpdateConnectionCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota. Check the quota that <code>quotaCode</code> names, reduce your usage, and then retry the request.</p>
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
 * @example Update the scope of a connection
 * ```javascript
 * // The following example adds the marketing_db database to the scope of the connection conn-e5f6a7b8c9d04e1f8a2b3c4d5e6f7a8b and keeps its ingestion role, which every update must specify.
 * const input = {
 *   connectionId: "conn-e5f6a7b8c9d04e1f8a2b3c4d5e6f7a8b",
 *   ingestionConfig: {
 *     roleArn: "arn:aws:iam::111122223333:role/ContextIngestionRole"
 *   },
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
 *       },
 *       {
 *         path: [
 *           {
 *             id: "arn:aws:glue:us-east-1:111122223333:catalog",
 *             level: "glueCatalog"
 *           },
 *           {
 *             id: "marketing_db",
 *             level: "glueDatabase"
 *           }
 *         ]
 *       }
 *     ]
 *   }
 * };
 * const command = new UpdateConnectionCommand(input);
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
 *       },
 *       {
 *         path: [
 *           {
 *             id: "arn:aws:glue:us-east-1:111122223333:catalog",
 *             level: "glueCatalog"
 *           },
 *           {
 *             id: "marketing_db",
 *             level: "glueDatabase"
 *           }
 *         ]
 *       }
 *     ]
 *   },
 *   status: "ACTIVE",
 *   updatedAt: "2026-11-05T10:45:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateConnectionCommand extends command<UpdateConnectionCommandInput, UpdateConnectionCommandOutput>(
  _ep0,
  _mw0,
  "UpdateConnection",
  UpdateConnection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateConnectionRequest;
      output: UpdateConnectionResponse;
    };
    sdk: {
      input: UpdateConnectionCommandInput;
      output: UpdateConnectionCommandOutput;
    };
  };
}
