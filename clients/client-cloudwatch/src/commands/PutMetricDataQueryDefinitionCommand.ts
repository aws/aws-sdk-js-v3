// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutMetricDataQueryDefinitionInput, PutMetricDataQueryDefinitionOutput } from "../models/models_0";
import { PutMetricDataQueryDefinition$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutMetricDataQueryDefinitionCommand}.
 */
export interface PutMetricDataQueryDefinitionCommandInput extends PutMetricDataQueryDefinitionInput {}
/**
 * @public
 *
 * The output of {@link PutMetricDataQueryDefinitionCommand}.
 */
export interface PutMetricDataQueryDefinitionCommandOutput extends PutMetricDataQueryDefinitionOutput, __MetadataBearer {}

/**
 * Creates or updates a metric data query definition.
 *
 * A metric data query definition saves a metric query so that you can reuse it later. It includes the query expression, the query
 * language, and a path that names the definition and can organize it into folders. When you save a definition, CloudWatch doesn't
 * validate or run its expression.
 *
 * To create a definition, omit `Id`. CloudWatch generates the ID and returns it. To update a definition, specify its `Id`. An update
 * replaces the path, expression, and type, and keeps the creation time.
 *
 * The path must be unique in your account and Region. If another definition already uses the path, the request fails with a
 * `ConflictException`.
 *
 * You can have up to 1,000 metric data query definitions in each Region of your account. A request that would create more fails with a
 * `LimitExceededException`.
 *
 * **Permissions**
 *
 * To create or update a definition, you need the `cloudwatch:PutMetricDataQueryDefinition` permission on the metric data query definition
 * resource. The resource ARN has the format `arn:aws:cloudwatch:Region:account-id:metric-query-definition/Id`.
 *
 * To add tags when you create a definition, you also need the `cloudwatch:TagResource` permission. You can use the
 * `aws:RequestTag/$\{TagKey\}` and `aws:TagKeys` condition keys to control which tags can be added.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchClient, PutMetricDataQueryDefinitionCommand } from "@aws-sdk/client-cloudwatch"; // ES Modules import
 * // const { CloudWatchClient, PutMetricDataQueryDefinitionCommand } = require("@aws-sdk/client-cloudwatch"); // CommonJS import
 * // import type { CloudWatchClientConfig } from "@aws-sdk/client-cloudwatch";
 * const config = {}; // type is CloudWatchClientConfig
 * const client = new CloudWatchClient(config);
 * const input = { // PutMetricDataQueryDefinitionInput
 *   Id: "STRING_VALUE",
 *   Path: "STRING_VALUE", // required
 *   Expression: "STRING_VALUE", // required
 *   Type: "PROMQL" || "SQL" || "METRIC_MATH", // required
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new PutMetricDataQueryDefinitionCommand(input);
 * const response = await client.send(command);
 * // { // PutMetricDataQueryDefinitionOutput
 * //   Id: "STRING_VALUE", // required
 * //   Arn: "STRING_VALUE", // required
 * //   Path: "STRING_VALUE", // required
 * //   Expression: "STRING_VALUE", // required
 * //   Type: "PROMQL" || "SQL" || "METRIC_MATH", // required
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param PutMetricDataQueryDefinitionCommandInput - {@link PutMetricDataQueryDefinitionCommandInput}
 * @returns {@link PutMetricDataQueryDefinitionCommandOutput}
 * @see {@link PutMetricDataQueryDefinitionCommandInput} for command's `input` shape.
 * @see {@link PutMetricDataQueryDefinitionCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchClientResolvedConfig | config} for CloudWatchClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * This operation attempted to create a resource that already exists.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * The operation exceeded one or more limits.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The named resource does not exist.
 *
 * @throws {@link CloudWatchServiceException}
 *
 * Base exception class for all service exceptions from CloudWatch service.
 *
 * @public
 */
export class PutMetricDataQueryDefinitionCommand extends command<PutMetricDataQueryDefinitionCommandInput, PutMetricDataQueryDefinitionCommandOutput>(
  _ep0,
  _mw0,
  "PutMetricDataQueryDefinition",
  PutMetricDataQueryDefinition$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutMetricDataQueryDefinitionInput;
      output: PutMetricDataQueryDefinitionOutput;
    };
    sdk: {
      input: PutMetricDataQueryDefinitionCommandInput;
      output: PutMetricDataQueryDefinitionCommandOutput;
    };
  };
}
