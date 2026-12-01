// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { QuarantineRegisteredWorkloadRequest, QuarantineRegisteredWorkloadResponse } from "../models/models_0";
import { QuarantineRegisteredWorkload$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link QuarantineRegisteredWorkloadCommand}.
 */
export interface QuarantineRegisteredWorkloadCommandInput extends QuarantineRegisteredWorkloadRequest {}
/**
 * @public
 *
 * The output of {@link QuarantineRegisteredWorkloadCommand}.
 */
export interface QuarantineRegisteredWorkloadCommandOutput extends QuarantineRegisteredWorkloadResponse, __MetadataBearer {}

/**
 * <p>Quarantines the workload that a registry record describes. The service denies invocations of the workload and stops its active sessions. The operation is asynchronous, so call <code>GetRegistryRecord</code> to check the quarantine status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AgentRegistryControlClient, QuarantineRegisteredWorkloadCommand } from "@aws-sdk/client-agent-registry-control"; // ES Modules import
 * // const { AgentRegistryControlClient, QuarantineRegisteredWorkloadCommand } = require("@aws-sdk/client-agent-registry-control"); // CommonJS import
 * // import type { AgentRegistryControlClientConfig } from "@aws-sdk/client-agent-registry-control";
 * const config = {}; // type is AgentRegistryControlClientConfig
 * const client = new AgentRegistryControlClient(config);
 * const input = { // QuarantineRegisteredWorkloadRequest
 *   registryId: "STRING_VALUE", // required
 *   recordId: "STRING_VALUE", // required
 *   reason: "STRING_VALUE", // required
 * };
 * const command = new QuarantineRegisteredWorkloadCommand(input);
 * const response = await client.send(command);
 * // { // QuarantineRegisteredWorkloadResponse
 * //   registryArn: "STRING_VALUE", // required
 * //   recordArn: "STRING_VALUE", // required
 * //   recordId: "STRING_VALUE", // required
 * //   quarantineStatus: "QUARANTINING" || "QUARANTINED" || "UNQUARANTINING", // required
 * //   reason: "STRING_VALUE", // required
 * //   quarantineRequestedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param QuarantineRegisteredWorkloadCommandInput - {@link QuarantineRegisteredWorkloadCommandInput}
 * @returns {@link QuarantineRegisteredWorkloadCommandOutput}
 * @see {@link QuarantineRegisteredWorkloadCommandInput} for command's `input` shape.
 * @see {@link QuarantineRegisteredWorkloadCommandOutput} for command's `response` shape.
 * @see {@link AgentRegistryControlClientResolvedConfig | config} for AgentRegistryControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The caller is not authorized to perform the requested action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed due to an unexpected internal error; the caller may retry.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling; the caller may retry after a delay.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation of one or more input fields.</p>
 *
 * @throws {@link AgentRegistryControlServiceException}
 * <p>Base exception class for all service exceptions from AgentRegistryControl service.</p>
 *
 *
 * @public
 */
export class QuarantineRegisteredWorkloadCommand extends command<QuarantineRegisteredWorkloadCommandInput, QuarantineRegisteredWorkloadCommandOutput>(
  _ep0,
  _mw0,
  "QuarantineRegisteredWorkload",
  QuarantineRegisteredWorkload$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: QuarantineRegisteredWorkloadRequest;
      output: QuarantineRegisteredWorkloadResponse;
    };
    sdk: {
      input: QuarantineRegisteredWorkloadCommandInput;
      output: QuarantineRegisteredWorkloadCommandOutput;
    };
  };
}
