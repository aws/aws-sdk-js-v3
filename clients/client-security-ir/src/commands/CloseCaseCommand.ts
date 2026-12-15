// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CloseCaseRequest, CloseCaseResponse } from "../models/models_0";
import { CloseCase$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CloseCaseCommand}.
 */
export interface CloseCaseCommandInput extends CloseCaseRequest {}
/**
 * @public
 *
 * The output of {@link CloseCaseCommand}.
 */
export interface CloseCaseCommandOutput extends CloseCaseResponse, __MetadataBearer {}

/**
 * <p>Closes an existing case.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityIRClient, CloseCaseCommand } from "@aws-sdk/client-security-ir"; // ES Modules import
 * // const { SecurityIRClient, CloseCaseCommand } = require("@aws-sdk/client-security-ir"); // CommonJS import
 * // import type { SecurityIRClientConfig } from "@aws-sdk/client-security-ir";
 * const config = {}; // type is SecurityIRClientConfig
 * const client = new SecurityIRClient(config);
 * const input = { // CloseCaseRequest
 *   caseId: "STRING_VALUE", // required
 * };
 * const command = new CloseCaseCommand(input);
 * const response = await client.send(command);
 * // { // CloseCaseResponse
 * //   caseStatus: "Submitted" || "Acknowledged" || "Detection and Analysis" || "Containment, Eradication and Recovery" || "Post-incident Activities" || "Ready to Close" || "Closed",
 * //   closedDate: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param CloseCaseCommandInput - {@link CloseCaseCommandInput}
 * @returns {@link CloseCaseCommandOutput}
 * @see {@link CloseCaseCommandInput} for command's `input` shape.
 * @see {@link CloseCaseCommandOutput} for command's `response` shape.
 * @see {@link SecurityIRClientResolvedConfig | config} for SecurityIRClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p/>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>Returned when there is a conflict with the current state of the resource.</p> <p>For UpdateResolverType, this error may occur when attempting to change an AWS-supported case to Self-managed, which is not supported.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p/>
 *
 * @throws {@link InvalidTokenException} (client fault)
 *  <p/>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p/>
 *
 * @throws {@link SecurityIncidentResponseNotActiveException} (client fault)
 *  <p/>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p/>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p/>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Returned when the request contains invalid parameters.</p> <p>For UpdateResolverType, this error may occur when attempting an unsupported resolver type transition.</p>
 *
 * @throws {@link SecurityIRServiceException}
 * <p>Base exception class for all service exceptions from SecurityIR service.</p>
 *
 *
 * @example Invoke CloseCase
 * ```javascript
 * //
 * const input = {
 *   caseId: "8403556009"
 * };
 * const command = new CloseCaseCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   caseStatus: "Closed",
 *   closedDate: "2024-02-27T17:01:33.000Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CloseCaseCommand extends command<CloseCaseCommandInput, CloseCaseCommandOutput>(
  _ep0,
  _mw0,
  "CloseCase",
  CloseCase$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CloseCaseRequest;
      output: CloseCaseResponse;
    };
    sdk: {
      input: CloseCaseCommandInput;
      output: CloseCaseCommandOutput;
    };
  };
}
