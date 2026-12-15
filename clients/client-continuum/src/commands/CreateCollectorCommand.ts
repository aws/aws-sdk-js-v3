// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateCollectorInput, CreateCollectorOutput } from "../models/models_0";
import { CreateCollector$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateCollectorCommand}.
 */
export interface CreateCollectorCommandInput extends CreateCollectorInput {}
/**
 * @public
 *
 * The output of {@link CreateCollectorCommand}.
 */
export interface CreateCollectorCommandOutput extends CreateCollectorOutput, __MetadataBearer {}

/**
 * <p>Creates the Collector for the caller's account. Provisions an AWS Config service-linked recorder using the caller's federated access session and begins recording infrastructure changes.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, CreateCollectorCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, CreateCollectorCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // CreateCollectorInput
 *   type: "AWS_COLLECTOR",
 *   kubernetesClusterRole: { // KubernetesClusterRoleConfiguration
 *     roleArn: "STRING_VALUE", // required
 *     externalId: "STRING_VALUE",
 *   },
 *   clientToken: "STRING_VALUE",
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateCollectorCommand(input);
 * const response = await client.send(command);
 * // { // CreateCollectorOutput
 * //   collectorId: "STRING_VALUE", // required
 * //   collectorArn: "STRING_VALUE", // required
 * //   type: "AWS_COLLECTOR", // required
 * //   status: "ACTIVE" || "PENDING_DELETION", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   tags: { // TagMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateCollectorCommandInput - {@link CreateCollectorCommandInput}
 * @returns {@link CreateCollectorCommandOutput}
 * @see {@link CreateCollectorCommandInput} for command's `input` shape.
 * @see {@link CreateCollectorCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the state of the resource and try again.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota. Request a quota increase or reduce your usage, then try again.</p>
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
export class CreateCollectorCommand extends command<CreateCollectorCommandInput, CreateCollectorCommandOutput>(
  _ep0,
  _mw0,
  "CreateCollector",
  CreateCollector$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateCollectorInput;
      output: CreateCollectorOutput;
    };
    sdk: {
      input: CreateCollectorCommandInput;
      output: CreateCollectorCommandOutput;
    };
  };
}
