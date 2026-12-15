// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  GetDownloadUrlForPublisherReportRequest,
  GetDownloadUrlForPublisherReportResponse,
} from "../models/models_0";
import { GetDownloadUrlForPublisherReport$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetDownloadUrlForPublisherReportCommand}.
 */
export interface GetDownloadUrlForPublisherReportCommandInput extends GetDownloadUrlForPublisherReportRequest {}
/**
 * @public
 *
 * The output of {@link GetDownloadUrlForPublisherReportCommand}.
 */
export interface GetDownloadUrlForPublisherReportCommandOutput extends GetDownloadUrlForPublisherReportResponse, __MetadataBearer {}

/**
 * <p>Returns a URL that you can use to download a publisher report as a compressed CSV file.
 *          You can download only reports for your own account. Use <code>ListPublisherReports</code>
 *          to get the report IDs.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, GetDownloadUrlForPublisherReportCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, GetDownloadUrlForPublisherReportCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // GetDownloadUrlForPublisherReportRequest
 *   reportId: "STRING_VALUE", // required
 * };
 * const command = new GetDownloadUrlForPublisherReportCommand(input);
 * const response = await client.send(command);
 * // { // GetDownloadUrlForPublisherReportResponse
 * //   reportId: "STRING_VALUE", // required
 * //   downloadUrl: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetDownloadUrlForPublisherReportCommandInput - {@link GetDownloadUrlForPublisherReportCommandInput}
 * @returns {@link GetDownloadUrlForPublisherReportCommandOutput}
 * @see {@link GetDownloadUrlForPublisherReportCommandInput} for command's `input` shape.
 * @see {@link GetDownloadUrlForPublisherReportCommandOutput} for command's `response` shape.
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
 * @throws {@link PublisherReportNotFoundException} (client fault)
 *  <p>The specified publisher report can't be found. Check the report ID, and use
 *          <code>ListPublisherReports</code> to list the available reports.</p>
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
 * @example To get a download URL for a publisher report
 * ```javascript
 * // This example returns a URL that you can use to download a publisher report.
 * const input = {
 *   reportId: "k3x9q0m2v7b1n8z4c6w5ta"
 * };
 * const command = new GetDownloadUrlForPublisherReportCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   downloadUrl: "https://example-bucket.s3.us-east-1.amazonaws.com/123456789012/reports/SUMMARY/MONTHLY/2026-10-01/k3x9q0m2v7b1n8z4c6w5ta.csv.gz?X-Amz-Expires=3600&X-Amz-Signature=EXAMPLE",
 *   reportId: "k3x9q0m2v7b1n8z4c6w5ta"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetDownloadUrlForPublisherReportCommand extends command<GetDownloadUrlForPublisherReportCommandInput, GetDownloadUrlForPublisherReportCommandOutput>(
  _ep0,
  _mw0,
  "GetDownloadUrlForPublisherReport",
  GetDownloadUrlForPublisherReport$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDownloadUrlForPublisherReportRequest;
      output: GetDownloadUrlForPublisherReportResponse;
    };
    sdk: {
      input: GetDownloadUrlForPublisherReportCommandInput;
      output: GetDownloadUrlForPublisherReportCommandOutput;
    };
  };
}
