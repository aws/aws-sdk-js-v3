// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ArchiveMetricRequest, ArchiveMetricResponse } from "../models/models_0";
import { ArchiveMetric$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ArchiveMetricCommand}.
 */
export interface ArchiveMetricCommandInput extends ArchiveMetricRequest {}
/**
 * @public
 *
 * The output of {@link ArchiveMetricCommand}.
 */
export interface ArchiveMetricCommandOutput extends ArchiveMetricResponse, __MetadataBearer {}

/**
 * Archives a metric, removing its definition from the app's draft configuration. The removal takes
 * effect on the next call to PublishDraft. Already-recorded usage events and usage history are
 * retained; archiving only stops the metric from aggregating further usage. Any plan quota or usage
 * pack keyed to the metric is removed with it. If the metric was published, its metric ID and
 * display name are permanently retired and cannot be reused.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, ArchiveMetricCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, ArchiveMetricCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // ArchiveMetricRequest
 *   appId: "STRING_VALUE", // required
 *   metricId: "STRING_VALUE", // required
 * };
 * const command = new ArchiveMetricCommand(input);
 * const response = await client.send(command);
 * // { // ArchiveMetricResponse
 * //   appId: "STRING_VALUE", // required
 * //   metricId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param ArchiveMetricCommandInput - {@link ArchiveMetricCommandInput}
 * @returns {@link ArchiveMetricCommandOutput}
 * @see {@link ArchiveMetricCommandInput} for command's `input` shape.
 * @see {@link ArchiveMetricCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource, such as a duplicate identifier or a version mismatch. Retrieve the current state of the resource and retry the request.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link InvalidConfigurationException} (client fault)
 *  The requested configuration is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
 *
 * @throws {@link RevisionConflictException} (client fault)
 *  The request's revision does not match the resource's current revision. Retry with the current revision.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  The request would cause a service quota to be exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request failed input validation.
 *
 * @throws {@link AppMonetizationServiceException}
 * <p>Base exception class for all service exceptions from AppMonetization service.</p>
 *
 *
 * @public
 */
export class ArchiveMetricCommand extends command<ArchiveMetricCommandInput, ArchiveMetricCommandOutput>(
  _ep0,
  _mw0,
  "ArchiveMetric",
  ArchiveMetric$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ArchiveMetricRequest;
      output: ArchiveMetricResponse;
    };
    sdk: {
      input: ArchiveMetricCommandInput;
      output: ArchiveMetricCommandOutput;
    };
  };
}
