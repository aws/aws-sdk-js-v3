// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribePipelinesInput, DescribePipelinesOutput } from "../models/models_0";
import { DescribePipelines$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribePipelinesCommand}.
 */
export interface DescribePipelinesCommandInput extends DescribePipelinesInput {}
/**
 * @public
 *
 * The output of {@link DescribePipelinesCommand}.
 */
export interface DescribePipelinesCommandOutput extends DescribePipelinesOutput, __MetadataBearer {}

/**
 * Retrieves metadata about one or more pipelines. The information retrieved includes the name of the pipeline, the pipeline identifier,
 * its current state, and the user account that owns the pipeline. Using account credentials, you can retrieve metadata about pipelines
 * that you or your IAM users have created. If you are using an IAM user account, you can retrieve metadata about only those pipelines for
 * which you have read permissions.
 *
 * To retrieve the full pipeline definition instead of metadata about the pipeline, call GetPipelineDefinition.
 *
 *         &lt;examples&gt;
 *             &lt;request&gt;
 *
 * POST / HTTP/1.1
 * Content-Type: application/x-amz-json-1.1
 * X-Amz-Target: DataPipeline.DescribePipelines
 * Content-Length: 70
 * Host: datapipeline.us-east-1.amazonaws.com
 * X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT
 * Authorization: AuthParams
 *
 * \{"pipelineIds":
 *   ["df-08785951KAKJEXAMPLE"]
 * \}
 *
 *             &lt;/request&gt;
 *
 *             &lt;response&gt;
 *
 * x-amzn-RequestId: 02870eb7-0736-11e2-af6f-6bc7a6be60d9
 * Content-Type: application/x-amz-json-1.1
 * Content-Length: 767
 * Date: Mon, 12 Nov 2012 17:50:53 GMT
 *
 * \{"pipelineDescriptionList":
 *   [
 *     \{"description": "This is my first pipeline",
 *      "fields":
 *       [
 *         \{"key": "@pipelineState",
 *          "stringValue": "SCHEDULED"\},
 *         \{"key": "description",
 *          "stringValue": "This is my first pipeline"\},
 *         \{"key": "name",
 *          "stringValue": "myPipeline"\},
 *         \{"key": "@creationTime",
 *          "stringValue": "2012-12-13T01:24:06"\},
 *         \{"key": "@id",
 *          "stringValue": "df-0937003356ZJEXAMPLE"\},
 *         \{"key": "@sphere",
 *          "stringValue": "PIPELINE"\},
 *         \{"key": "@version",
 *          "stringValue": "1"\},
 *         \{"key": "@userId",
 *          "stringValue": "924374875933"\},
 *         \{"key": "@accountId",
 *          "stringValue": "924374875933"\},
 *         \{"key": "uniqueId",
 *          "stringValue": "1234567890"\}
 *       ],
 *      "name": "myPipeline",
 *      "pipelineId": "df-0937003356ZJEXAMPLE"\}
 *   ]
 * \}
 * &lt;/response&gt;
 *         &lt;/examples&gt;
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { DataPipelineClient, DescribePipelinesCommand } from "@aws-sdk/client-data-pipeline"; // ES Modules import
 * // const { DataPipelineClient, DescribePipelinesCommand } = require("@aws-sdk/client-data-pipeline"); // CommonJS import
 * // import type { DataPipelineClientConfig } from "@aws-sdk/client-data-pipeline";
 * const config = {}; // type is DataPipelineClientConfig
 * const client = new DataPipelineClient(config);
 * const input = { // DescribePipelinesInput
 *   pipelineIds: [ // idList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new DescribePipelinesCommand(input);
 * const response = await client.send(command);
 * // { // DescribePipelinesOutput
 * //   pipelineDescriptionList: [ // PipelineDescriptionList // required
 * //     { // PipelineDescription
 * //       pipelineId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       fields: [ // fieldList // required
 * //         { // Field
 * //           key: "STRING_VALUE", // required
 * //           stringValue: "STRING_VALUE",
 * //           refValue: "STRING_VALUE",
 * //         },
 * //       ],
 * //       description: "STRING_VALUE",
 * //       tags: [ // tagList
 * //         { // Tag
 * //           key: "STRING_VALUE", // required
 * //           value: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param DescribePipelinesCommandInput - {@link DescribePipelinesCommandInput}
 * @returns {@link DescribePipelinesCommandOutput}
 * @see {@link DescribePipelinesCommandInput} for command's `input` shape.
 * @see {@link DescribePipelinesCommandOutput} for command's `response` shape.
 * @see {@link DataPipelineClientResolvedConfig | config} for DataPipelineClient's `config` shape.
 *
 * @throws {@link InternalServiceError} (server fault)
 *
 * An internal service error occurred.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request was not valid. Verify that your request was properly formatted, that the signature was generated with the correct
 * credentials, and that you haven't exceeded any of the service limits for your account.
 *
 * @throws {@link PipelineDeletedException} (client fault)
 *
 * The specified pipeline has been deleted.
 *
 * @throws {@link PipelineNotFoundException} (client fault)
 *
 * The specified pipeline was not found. Verify that you used the correct user and account identifiers.
 *
 * @throws {@link DataPipelineServiceException}
 *
 * Base exception class for all service exceptions from DataPipeline service.
 *
 * @public
 */
export class DescribePipelinesCommand extends command<DescribePipelinesCommandInput, DescribePipelinesCommandOutput>(
  _ep0,
  _mw0,
  "DescribePipelines",
  DescribePipelines$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribePipelinesInput;
      output: DescribePipelinesOutput;
    };
    sdk: {
      input: DescribePipelinesCommandInput;
      output: DescribePipelinesCommandOutput;
    };
  };
}
