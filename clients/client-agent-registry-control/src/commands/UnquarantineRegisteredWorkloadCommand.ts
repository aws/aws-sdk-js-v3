// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UnquarantineRegisteredWorkloadRequest, UnquarantineRegisteredWorkloadResponse } from "../models/models_0";
import { UnquarantineRegisteredWorkload$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UnquarantineRegisteredWorkloadCommand}.
 */
export interface UnquarantineRegisteredWorkloadCommandInput extends UnquarantineRegisteredWorkloadRequest {}
/**
 * @public
 *
 * The output of {@link UnquarantineRegisteredWorkloadCommand}.
 */
export interface UnquarantineRegisteredWorkloadCommandOutput extends UnquarantineRegisteredWorkloadResponse, __MetadataBearer {}

/**
 * Lifts the quarantine on the workload that a registry record describes. You can call this operation from any registry that has
 * auto-detection enabled and whose auto-detected record comes from the quarantined workload. This operation is asynchronous. Call
 * `GetRegistryRecord` to confirm that the record no longer has a quarantine status.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AgentRegistryControlClient, UnquarantineRegisteredWorkloadCommand } from "@aws-sdk/client-agent-registry-control"; // ES Modules import
 * // const { AgentRegistryControlClient, UnquarantineRegisteredWorkloadCommand } = require("@aws-sdk/client-agent-registry-control"); // CommonJS import
 * // import type { AgentRegistryControlClientConfig } from "@aws-sdk/client-agent-registry-control";
 * const config = {}; // type is AgentRegistryControlClientConfig
 * const client = new AgentRegistryControlClient(config);
 * const input = { // UnquarantineRegisteredWorkloadRequest
 *   registryId: "STRING_VALUE", // required
 *   recordId: "STRING_VALUE", // required
 * };
 * const command = new UnquarantineRegisteredWorkloadCommand(input);
 * const response = await client.send(command);
 * // { // UnquarantineRegisteredWorkloadResponse
 * //   registryArn: "STRING_VALUE", // required
 * //   recordArn: "STRING_VALUE", // required
 * //   recordId: "STRING_VALUE", // required
 * //   quarantineStatus: "QUARANTINING" || "QUARANTINED" || "UNQUARANTINING", // required
 * // };
 *
 * ```
 *
 * @param UnquarantineRegisteredWorkloadCommandInput - {@link UnquarantineRegisteredWorkloadCommandInput}
 * @returns {@link UnquarantineRegisteredWorkloadCommandOutput}
 * @see {@link UnquarantineRegisteredWorkloadCommandInput} for command's `input` shape.
 * @see {@link UnquarantineRegisteredWorkloadCommandOutput} for command's `response` shape.
 * @see {@link AgentRegistryControlClientResolvedConfig | config} for AgentRegistryControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The caller is not authorized to perform the requested action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed due to an unexpected internal error; the caller may retry.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling; the caller may retry after a delay.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation of one or more input fields.
 *
 * @throws {@link AgentRegistryControlServiceException}
 *
 * Base exception class for all service exceptions from AgentRegistryControl service.
 *
 * @public
 */
export class UnquarantineRegisteredWorkloadCommand extends command<UnquarantineRegisteredWorkloadCommandInput, UnquarantineRegisteredWorkloadCommandOutput>(
  _ep0,
  _mw0,
  "UnquarantineRegisteredWorkload",
  UnquarantineRegisteredWorkload$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UnquarantineRegisteredWorkloadRequest;
      output: UnquarantineRegisteredWorkloadResponse;
    };
    sdk: {
      input: UnquarantineRegisteredWorkloadCommandInput;
      output: UnquarantineRegisteredWorkloadCommandOutput;
    };
  };
}
