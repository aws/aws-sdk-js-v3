// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutControlStatusOverrideInput, PutControlStatusOverrideOutput } from "../models/models_0";
import { PutControlStatusOverride$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutControlStatusOverrideCommand}.
 */
export interface PutControlStatusOverrideCommandInput extends PutControlStatusOverrideInput {}
/**
 * @public
 *
 * The output of {@link PutControlStatusOverrideCommand}.
 */
export interface PutControlStatusOverrideCommandOutput extends PutControlStatusOverrideOutput, __MetadataBearer {}

/**
 * <p>Marks a control, or one of its requirements, as not applicable to a project, or makes it applicable again. The decision applies only to the specified project and framework version, which must be enabled in the project.</p> <note> <p>Marking a control or requirement not applicable cancels its open remediation tasks. Making it applicable again doesn't reopen them.</p> </note> <p>If another request changes the same control at the same time, you receive a <code>ConflictException</code>. Call <code>GetControlStatus</code> before you retry.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, PutControlStatusOverrideCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, PutControlStatusOverrideCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // PutControlStatusOverrideInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   requirementId: "STRING_VALUE",
 *   type: "NOT_APPLICABLE" || "NONE", // required
 *   justification: "STRING_VALUE",
 * };
 * const command = new PutControlStatusOverrideCommand(input);
 * const response = await client.send(command);
 * // { // PutControlStatusOverrideOutput
 * //   statusOverride: { // StatusOverride
 * //     type: "NOT_APPLICABLE" || "NONE", // required
 * //     justification: "STRING_VALUE", // required
 * //     declaredBy: "STRING_VALUE", // required
 * //     declaredAt: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param PutControlStatusOverrideCommandInput - {@link PutControlStatusOverrideCommandInput}
 * @returns {@link PutControlStatusOverrideCommandOutput}
 * @see {@link PutControlStatusOverrideCommandInput} for command's `input` shape.
 * @see {@link PutControlStatusOverrideCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>A conflict occurred (for example, resource already exists).</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @public
 */
export class PutControlStatusOverrideCommand extends command<PutControlStatusOverrideCommandInput, PutControlStatusOverrideCommandOutput>(
  _ep0,
  _mw0,
  "PutControlStatusOverride",
  PutControlStatusOverride$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutControlStatusOverrideInput;
      output: PutControlStatusOverrideOutput;
    };
    sdk: {
      input: PutControlStatusOverrideCommandInput;
      output: PutControlStatusOverrideCommandOutput;
    };
  };
}
