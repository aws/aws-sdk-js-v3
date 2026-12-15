// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CancelIngestionJobRequest, CancelIngestionJobResponse } from "../models/models_0";
import { CancelIngestionJob$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CancelIngestionJobCommand}.
 */
export interface CancelIngestionJobCommandInput extends CancelIngestionJobRequest {}
/**
 * @public
 *
 * The output of {@link CancelIngestionJobCommand}.
 */
export interface CancelIngestionJobCommandOutput extends CancelIngestionJobResponse, __MetadataBearer {}

/**
 * <p>Cancels an in-progress ingestion job. Documents that were already indexed before the
 *             cancellation remain in the index.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { OpenSearchClient, CancelIngestionJobCommand } from "@aws-sdk/client-opensearch"; // ES Modules import
 * // const { OpenSearchClient, CancelIngestionJobCommand } = require("@aws-sdk/client-opensearch"); // CommonJS import
 * // import type { OpenSearchClientConfig } from "@aws-sdk/client-opensearch";
 * const config = {}; // type is OpenSearchClientConfig
 * const client = new OpenSearchClient(config);
 * const input = { // CancelIngestionJobRequest
 *   DomainName: "STRING_VALUE", // required
 *   IngestionJobId: "STRING_VALUE", // required
 * };
 * const command = new CancelIngestionJobCommand(input);
 * const response = await client.send(command);
 * // { // CancelIngestionJobResponse
 * //   IngestionJobId: "STRING_VALUE",
 * //   DomainName: "STRING_VALUE",
 * //   IngestionJobName: "STRING_VALUE",
 * //   Status: "CREATING" || "ACTIVE" || "COMPLETED" || "CANCELLING" || "CANCELLED" || "FAILED" || "CREATE_FAILED" || "CANCEL_FAILED",
 * // };
 *
 * ```
 *
 * @param CancelIngestionJobCommandInput - {@link CancelIngestionJobCommandInput}
 * @returns {@link CancelIngestionJobCommandOutput}
 * @see {@link CancelIngestionJobCommandInput} for command's `input` shape.
 * @see {@link CancelIngestionJobCommandOutput} for command's `response` shape.
 * @see {@link OpenSearchClientResolvedConfig | config} for OpenSearchClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>An error occurred because you don't have permissions to access the resource.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>An error occurred because the client attempts to remove a resource that is currently in use.</p>
 *
 * @throws {@link DisabledOperationException} (client fault)
 *  <p>An error occured because the client wanted to access an unsupported operation.</p>
 *
 * @throws {@link InternalException} (server fault)
 *  <p>Request processing failed because of an unknown error, exception, or internal failure.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>An exception for accessing or deleting a resource that doesn't exist.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling. Reduce the frequency of your requests and try again.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>An exception for accessing or deleting a resource that doesn't exist.</p>
 *
 * @throws {@link OpenSearchServiceException}
 * <p>Base exception class for all service exceptions from OpenSearch service.</p>
 *
 *
 * @public
 */
export class CancelIngestionJobCommand extends command<CancelIngestionJobCommandInput, CancelIngestionJobCommandOutput>(
  _ep0,
  _mw0,
  "CancelIngestionJob",
  CancelIngestionJob$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CancelIngestionJobRequest;
      output: CancelIngestionJobResponse;
    };
    sdk: {
      input: CancelIngestionJobCommandInput;
      output: CancelIngestionJobCommandOutput;
    };
  };
}
