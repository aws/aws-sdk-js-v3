// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListPublisherReportsRequest, ListPublisherReportsResponse } from "../models/models_0";
import { ListPublisherReports$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListPublisherReportsCommand}.
 */
export interface ListPublisherReportsCommandInput extends ListPublisherReportsRequest {}
/**
 * @public
 *
 * The output of {@link ListPublisherReportsCommand}.
 */
export interface ListPublisherReportsCommandOutput extends ListPublisherReportsResponse, __MetadataBearer {}

/**
 * <p>Lists the publisher reports for your public registry that were created in the last 365
 *          days. Each report is a compressed CSV file. Reports include images in your premium
 *          repositories and in free repositories that are associated with a premium repository.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, ListPublisherReportsCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, ListPublisherReportsCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // ListPublisherReportsRequest
 *   reportType: "SUMMARY" || "TRENDS",
 *   granularity: "WEEKLY" || "MONTHLY",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListPublisherReportsCommand(input);
 * const response = await client.send(command);
 * // { // ListPublisherReportsResponse
 * //   reports: [ // PublisherReportList // required
 * //     { // PublisherReport
 * //       reportId: "STRING_VALUE", // required
 * //       reportType: "SUMMARY" || "TRENDS", // required
 * //       granularity: "WEEKLY" || "MONTHLY", // required
 * //       period: { // PublisherReportPeriod
 * //         startDate: "STRING_VALUE", // required
 * //         endDate: "STRING_VALUE", // required
 * //       },
 * //       sizeInBytes: Number("long"), // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListPublisherReportsCommandInput - {@link ListPublisherReportsCommandInput}
 * @returns {@link ListPublisherReportsCommandOutput}
 * @see {@link ListPublisherReportsCommandInput} for command's `input` shape.
 * @see {@link ListPublisherReportsCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>The specified parameter is invalid. Review the available parameters for the API
 *          request.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>The operation didn't succeed because it would have exceeded a service limit for your
 *          account. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/public/public-service-quotas.html">Amazon ECR Public service
 *             quotas</a> in the Amazon Elastic Container Registry Public User Guide.</p>
 *
 * @throws {@link ServerException} (server fault)
 *  <p>These errors are usually caused by a server-side issue. Retry the request. If it
 *          continues to fail, contact Amazon Web Services Support.</p>
 *
 * @throws {@link UnsupportedCommandException} (client fault)
 *  <p>The action isn't supported in this Region. Check that the action is available in the
 *          Amazon Web Services Region that you're using, and try again in a supported Region.</p>
 *
 * @throws {@link ECRPUBLICServiceException}
 * <p>Base exception class for all service exceptions from ECRPUBLIC service.</p>
 *
 *
 * @example To list the monthly summary reports for a registry
 * ```javascript
 * // This example lists the monthly summary publisher reports that are available for your public registry.
 * const input = {
 *   granularity: "MONTHLY",
 *   reportType: "SUMMARY"
 * };
 * const command = new ListPublisherReportsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   reports: [
 *     {
 *       createdAt: "2026-11-01T00:00:00Z",
 *       granularity: "MONTHLY",
 *       period: {
 *         endDate: "2026-10-31",
 *         startDate: "2026-10-01"
 *       },
 *       reportId: "k3x9q0m2v7b1n8z4c6w5ta",
 *       reportType: "SUMMARY",
 *       sizeInBytes: 20480
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListPublisherReportsCommand extends command<ListPublisherReportsCommandInput, ListPublisherReportsCommandOutput>(
  _ep0,
  _mw0,
  "ListPublisherReports",
  ListPublisherReports$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListPublisherReportsRequest;
      output: ListPublisherReportsResponse;
    };
    sdk: {
      input: ListPublisherReportsCommandInput;
      output: ListPublisherReportsCommandOutput;
    };
  };
}
