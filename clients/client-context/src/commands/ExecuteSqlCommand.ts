// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ExecuteSqlRequest, ExecuteSqlResponse } from "../models/models_0";
import { ExecuteSql$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ExecuteSqlCommand}.
 */
export interface ExecuteSqlCommandInput extends ExecuteSqlRequest {}
/**
 * @public
 *
 * The output of {@link ExecuteSqlCommand}.
 */
export interface ExecuteSqlCommandOutput extends ExecuteSqlResponse, __MetadataBearer {}

/**
 * <p>Runs one read-only SQL query over the tables of a connection in an agent context, and returns the result as typed columns and rows. Use this to read structured data directly when you can write the query yourself. If the result's rows are larger than 5 MiB, the call fails with <code>ValidationException</code>. Add a <code>LIMIT</code> clause or select fewer columns.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, ExecuteSqlCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, ExecuteSqlCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // ExecuteSqlRequest
 *   agentContextId: "STRING_VALUE", // required
 *   connectionId: "STRING_VALUE", // required
 *   query: { // SqlDataQuery Union: only one key present
 *     sql: { // SqlQuery
 *       statement: "STRING_VALUE", // required
 *       tables: [ // SqlTableReferenceList // required
 *         { // SqlTableReference Union: only one key present
 *           glueTableArn: "STRING_VALUE",
 *         },
 *       ],
 *     },
 *   },
 * };
 * const command = new ExecuteSqlCommand(input);
 * const response = await client.send(command);
 * // { // ExecuteSqlResponse
 * //   columnMetadata: [ // SqlColumnMetadataList // required
 * //     { // SqlColumnMetadata
 * //       name: "STRING_VALUE", // required
 * //       type: "BOOLEAN" || "TINYINT" || "SMALLINT" || "INTEGER" || "BIGINT" || "REAL" || "DOUBLE" || "DECIMAL" || "VARCHAR" || "VARBINARY" || "DATE" || "TIME" || "TIMESTAMP" || "INTERVAL" || "ARRAY" || "STRUCT" || "MAP" || "UNKNOWN", // required
 * //       typeName: "STRING_VALUE", // required
 * //       nullable: true || false, // required
 * //       precision: Number("int"),
 * //       scale: Number("int"),
 * //       timeZone: "STRING_VALUE",
 * //     },
 * //   ],
 * //   rows: [ // SqlRowList // required
 * //     { // SqlRow
 * //       values: [ // SqlValueList // required
 * //         { // SqlValue Union: only one key present
 * //           nullValue: true || false,
 * //           booleanValue: true || false,
 * //           longValue: Number("long"),
 * //           doubleValue: Number("double"),
 * //           stringValue: "STRING_VALUE",
 * //           blobValue: new Uint8Array(),
 * //           jsonValue: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ExecuteSqlCommandInput - {@link ExecuteSqlCommandInput}
 * @returns {@link ExecuteSqlCommandOutput}
 * @see {@link ExecuteSqlCommandInput} for command's `input` shape.
 * @see {@link ExecuteSqlCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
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
 * @example Run a SQL query
 * ```javascript
 * // The following example totals order value by sales region from an AWS Glue table that a connection in the agent context links, and returns the top three sales regions.
 * const input = {
 *   agentContextId: "ac-0123456789abcdef0123456789abcdef",
 *   connectionId: "conn-0123456789abcdef0123456789abcdef",
 *   query: {
 *     sql: {
 *       statement: `SELECT "sales_region", SUM("order_total") AS "total_sales" FROM "arn:aws:glue:us-east-1:111122223333:table/sales_analytics/orders" GROUP BY "sales_region" ORDER BY "total_sales" DESC LIMIT 3`,
 *       tables: [
 *         {
 *           glueTableArn: "arn:aws:glue:us-east-1:111122223333:table/sales_analytics/orders"
 *         }
 *       ]
 *     }
 *   }
 * };
 * const command = new ExecuteSqlCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   columnMetadata: [
 *     {
 *       name: "sales_region",
 *       nullable: true,
 *       type: "VARCHAR",
 *       typeName: "Utf8"
 *     },
 *     {
 *       name: "total_sales",
 *       nullable: true,
 *       precision: 22,
 *       scale: 2,
 *       type: "DECIMAL",
 *       typeName: "Decimal(22, 2, 128)"
 *     }
 *   ],
 *   rows: [
 *     {
 *       values: [
 *         {
 *           stringValue: "West"
 *         },
 *         {
 *           stringValue: "1284503.75"
 *         }
 *       ]
 *     },
 *     {
 *       values: [
 *         {
 *           stringValue: "East"
 *         },
 *         {
 *           stringValue: "1176220.40"
 *         }
 *       ]
 *     },
 *     {
 *       values: [
 *         {
 *           stringValue: "Central Europe"
 *         },
 *         {
 *           stringValue: "843019.12"
 *         }
 *       ]
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example Run a SQL query on a connection that isn't linked, which fails with ResourceNotFoundException
 * ```javascript
 * // The following example fails with ResourceNotFoundException because the connection isn't linked to the agent context.
 * const input = {
 *   agentContextId: "ac-0123456789abcdef0123456789abcdef",
 *   connectionId: "conn-fedcba9876543210fedcba9876543210",
 *   query: {
 *     sql: {
 *       statement: `SELECT "order_id" FROM "arn:aws:glue:us-east-1:111122223333:table/sales_analytics/orders" LIMIT 10`,
 *       tables: [
 *         {
 *           glueTableArn: "arn:aws:glue:us-east-1:111122223333:table/sales_analytics/orders"
 *         }
 *       ]
 *     }
 *   }
 * };
 * const command = new ExecuteSqlCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class ExecuteSqlCommand extends command<ExecuteSqlCommandInput, ExecuteSqlCommandOutput>(
  _ep0,
  _mw0,
  "ExecuteSql",
  ExecuteSql$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ExecuteSqlRequest;
      output: ExecuteSqlResponse;
    };
    sdk: {
      input: ExecuteSqlCommandInput;
      output: ExecuteSqlCommandOutput;
    };
  };
}
