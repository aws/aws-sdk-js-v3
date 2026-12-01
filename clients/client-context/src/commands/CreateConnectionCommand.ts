// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateConnectionRequest, CreateConnectionResponse } from "../models/models_0";
import { CreateConnection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateConnectionCommand}.
 */
export interface CreateConnectionCommandInput extends CreateConnectionRequest {}
/**
 * @public
 *
 * The output of {@link CreateConnectionCommand}.
 */
export interface CreateConnectionCommandOutput extends CreateConnectionResponse, __MetadataBearer {}

/**
 * <p>Creates a connection to a data source, such as an AWS Glue Data Catalog, an Amazon Bedrock knowledge base, or a third-party data catalog through an AWS Glue connection. GetConnection returns the connection's status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, CreateConnectionCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, CreateConnectionCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // CreateConnectionRequest
 *   clientToken: "STRING_VALUE",
 *   name: "STRING_VALUE", // required
 *   dataSource: { // DataSourceReference
 *     type: "GLUE_DATA_CATALOG" || "BEDROCK_KNOWLEDGE_BASE" || "DATABRICKS" || "SNOWFLAKE", // required
 *     location: { // DataSourceLocation
 *       arn: "STRING_VALUE", // required
 *     },
 *   },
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
 *   acknowledgements: [ // AcknowledgementList
 *     "STRING_VALUE",
 *   ],
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateConnectionCommand(input);
 * const response = await client.send(command);
 * // { // CreateConnectionResponse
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
 * @param CreateConnectionCommandInput - {@link CreateConnectionCommandInput}
 * @returns {@link CreateConnectionCommandOutput}
 * @see {@link CreateConnectionCommandInput} for command's `input` shape.
 * @see {@link CreateConnectionCommandOutput} for command's `response` shape.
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
 * @example Create a connection to an AWS Glue Data Catalog
 * ```javascript
 * // The following example creates a connection to the sales_db database in the AWS Glue Data Catalog of account 111122223333, with a role that AWS Context assumes to read the catalog and a role that the data producer assumes to push data. An AWS Glue Data Catalog connection is ACTIVE as soon as CreateConnection returns.
 * const input = {
 *   accessConfig: {
 *     iamRole: {
 *       roleArn: "arn:aws:iam::111122223333:role/ContextGlueReadRole"
 *     }
 *   },
 *   dataSource: {
 *     location: {
 *       arn: "arn:aws:glue:us-east-1:111122223333:catalog"
 *     },
 *     type: "GLUE_DATA_CATALOG"
 *   },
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
 *   tags: {
 *     team: "sales-analytics"
 *   }
 * };
 * const command = new CreateConnectionCommand(input);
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
export class CreateConnectionCommand extends command<CreateConnectionCommandInput, CreateConnectionCommandOutput>(
  _ep0,
  _mw0,
  "CreateConnection",
  CreateConnection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateConnectionRequest;
      output: CreateConnectionResponse;
    };
    sdk: {
      input: CreateConnectionCommandInput;
      output: CreateConnectionCommandOutput;
    };
  };
}
