// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteCollectorInput } from "../models/models_0";
import { DeleteCollector$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteCollectorCommand}.
 */
export interface DeleteCollectorCommandInput extends DeleteCollectorInput {}
/**
 * @public
 *
 * The output of {@link DeleteCollectorCommand}.
 */
export interface DeleteCollectorCommandOutput extends __MetadataBearer {}

/**
 * Deletes the Collector for the caller's account. The Collector first enters PENDING_DELETION, then the service removes its schedule, AWS
 * Config service-linked recorder, versioned S3 bucket, KMS key, and persisted record.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, DeleteCollectorCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, DeleteCollectorCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // DeleteCollectorInput
 *   collectorId: "STRING_VALUE", // required
 * };
 * const command = new DeleteCollectorCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteCollectorCommandInput - {@link DeleteCollectorCommandInput}
 * @returns {@link DeleteCollectorCommandOutput}
 * @see {@link DeleteCollectorCommandInput} for command's `input` shape.
 * @see {@link DeleteCollectorCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. Check the state of the resource and try again.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An unexpected error occurred on the server. Try the request again.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource you requested doesn't exist. Check the identifier and try again.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request isn't valid. Check the request parameters and try again.
 *
 * @throws {@link ContinuumServiceException}
 *
 * Base exception class for all service exceptions from Continuum service.
 *
 * @public
 */
export class DeleteCollectorCommand extends command<DeleteCollectorCommandInput, DeleteCollectorCommandOutput>(
  _ep0,
  _mw0,
  "DeleteCollector",
  DeleteCollector$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteCollectorInput;
      output: {};
    };
    sdk: {
      input: DeleteCollectorCommandInput;
      output: DeleteCollectorCommandOutput;
    };
  };
}
