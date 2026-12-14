// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCollectorInput, GetCollectorOutput } from "../models/models_0";
import { GetCollector$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCollectorCommand}.
 */
export interface GetCollectorCommandInput extends GetCollectorInput {}
/**
 * @public
 *
 * The output of {@link GetCollectorCommand}.
 */
export interface GetCollectorCommandOutput extends GetCollectorOutput, __MetadataBearer {}

/**
 * <p>Retrieves the current state of the Collector for the caller's account.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, GetCollectorCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, GetCollectorCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // GetCollectorInput
 *   collectorId: "STRING_VALUE", // required
 * };
 * const command = new GetCollectorCommand(input);
 * const response = await client.send(command);
 * // { // GetCollectorOutput
 * //   collectorId: "STRING_VALUE", // required
 * //   collectorArn: "STRING_VALUE", // required
 * //   type: "AWS_COLLECTOR", // required
 * //   status: "ACTIVE" || "PENDING_DELETION", // required
 * //   configRecorderArn: "STRING_VALUE",
 * //   kubernetesClusterRoleArn: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   tags: { // TagMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetCollectorCommandInput - {@link GetCollectorCommandInput}
 * @returns {@link GetCollectorCommandOutput}
 * @see {@link GetCollectorCommandInput} for command's `input` shape.
 * @see {@link GetCollectorCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource you requested doesn't exist. Check the identifier and try again.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request isn't valid. Check the request parameters and try again.</p>
 *
 * @throws {@link ContinuumServiceException}
 * <p>Base exception class for all service exceptions from Continuum service.</p>
 *
 *
 * @public
 */
export class GetCollectorCommand extends command<GetCollectorCommandInput, GetCollectorCommandOutput>(
  _ep0,
  _mw0,
  "GetCollector",
  GetCollector$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCollectorInput;
      output: GetCollectorOutput;
    };
    sdk: {
      input: GetCollectorCommandInput;
      output: GetCollectorCommandOutput;
    };
  };
}
