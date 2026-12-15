// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteIngestionStreamRequest, DeleteIngestionStreamResponse } from "../models/models_0";
import { DeleteIngestionStream$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteIngestionStreamCommand}.
 */
export interface DeleteIngestionStreamCommandInput extends DeleteIngestionStreamRequest {}
/**
 * @public
 *
 * The output of {@link DeleteIngestionStreamCommand}.
 */
export interface DeleteIngestionStreamCommandOutput extends DeleteIngestionStreamResponse, __MetadataBearer {}

/**
 * Deletes an ingestion stream. Documents that were already indexed by the stream remain in the index.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { OpenSearchClient, DeleteIngestionStreamCommand } from "@aws-sdk/client-opensearch"; // ES Modules import
 * // const { OpenSearchClient, DeleteIngestionStreamCommand } = require("@aws-sdk/client-opensearch"); // CommonJS import
 * // import type { OpenSearchClientConfig } from "@aws-sdk/client-opensearch";
 * const config = {}; // type is OpenSearchClientConfig
 * const client = new OpenSearchClient(config);
 * const input = { // DeleteIngestionStreamRequest
 *   DomainName: "STRING_VALUE", // required
 *   IngestionStreamId: "STRING_VALUE", // required
 * };
 * const command = new DeleteIngestionStreamCommand(input);
 * const response = await client.send(command);
 * // { // DeleteIngestionStreamResponse
 * //   IngestionStreamId: "STRING_VALUE",
 * //   DomainName: "STRING_VALUE",
 * //   IngestionStreamName: "STRING_VALUE",
 * //   Status: "CREATING" || "ACTIVE" || "DELETING" || "DELETED" || "CREATE_FAILED" || "DELETE_FAILED",
 * // };
 *
 * ```
 *
 * @param DeleteIngestionStreamCommandInput - {@link DeleteIngestionStreamCommandInput}
 * @returns {@link DeleteIngestionStreamCommandOutput}
 * @see {@link DeleteIngestionStreamCommandInput} for command's `input` shape.
 * @see {@link DeleteIngestionStreamCommandOutput} for command's `response` shape.
 * @see {@link OpenSearchClientResolvedConfig | config} for OpenSearchClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * An error occurred because you don't have permissions to access the resource.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * An error occurred because the client attempts to remove a resource that is currently in use.
 *
 * @throws {@link DisabledOperationException} (client fault)
 *
 * An error occured because the client wanted to access an unsupported operation.
 *
 * @throws {@link InternalException} (server fault)
 *
 * Request processing failed because of an unknown error, exception, or internal failure.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * An exception for accessing or deleting a resource that doesn't exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling. Reduce the frequency of your requests and try again.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * An exception for accessing or deleting a resource that doesn't exist.
 *
 * @throws {@link OpenSearchServiceException}
 *
 * Base exception class for all service exceptions from OpenSearch service.
 *
 * @public
 */
export class DeleteIngestionStreamCommand extends command<DeleteIngestionStreamCommandInput, DeleteIngestionStreamCommandOutput>(
  _ep0,
  _mw0,
  "DeleteIngestionStream",
  DeleteIngestionStream$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteIngestionStreamRequest;
      output: DeleteIngestionStreamResponse;
    };
    sdk: {
      input: DeleteIngestionStreamCommandInput;
      output: DeleteIngestionStreamCommandOutput;
    };
  };
}
