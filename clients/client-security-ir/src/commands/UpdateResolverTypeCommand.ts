// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateResolverTypeRequest, UpdateResolverTypeResponse } from "../models/models_0";
import { UpdateResolverType$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateResolverTypeCommand}.
 */
export interface UpdateResolverTypeCommandInput extends UpdateResolverTypeRequest {}
/**
 * @public
 *
 * The output of {@link UpdateResolverTypeCommand}.
 */
export interface UpdateResolverTypeCommandOutput extends UpdateResolverTypeResponse, __MetadataBearer {}

/**
 * <p>Updates the resolver type for a case.</p> <important> <p>This operation only supports changing a case from Self-managed to AWS-supported resolution. Once a case is changed to AWS-supported, it cannot be changed back to Self-managed.</p> </important>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityIRClient, UpdateResolverTypeCommand } from "@aws-sdk/client-security-ir"; // ES Modules import
 * // const { SecurityIRClient, UpdateResolverTypeCommand } = require("@aws-sdk/client-security-ir"); // CommonJS import
 * // import type { SecurityIRClientConfig } from "@aws-sdk/client-security-ir";
 * const config = {}; // type is SecurityIRClientConfig
 * const client = new SecurityIRClient(config);
 * const input = { // UpdateResolverTypeRequest
 *   caseId: "STRING_VALUE", // required
 *   resolverType: "AWS" || "Self", // required
 * };
 * const command = new UpdateResolverTypeCommand(input);
 * const response = await client.send(command);
 * // { // UpdateResolverTypeResponse
 * //   caseId: "STRING_VALUE", // required
 * //   caseStatus: "Submitted" || "Acknowledged" || "Detection and Analysis" || "Containment, Eradication and Recovery" || "Post-incident Activities" || "Ready to Close" || "Closed",
 * //   resolverType: "AWS" || "Self",
 * // };
 *
 * ```
 *
 * @param UpdateResolverTypeCommandInput - {@link UpdateResolverTypeCommandInput}
 * @returns {@link UpdateResolverTypeCommandOutput}
 * @see {@link UpdateResolverTypeCommandInput} for command's `input` shape.
 * @see {@link UpdateResolverTypeCommandOutput} for command's `response` shape.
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
 * @example Invoke UpdateResolverType
 * ```javascript
 * //
 * const input = {
 *   caseId: "8403556009",
 *   resolverType: "AWS"
 * };
 * const command = new UpdateResolverTypeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   caseId: "8403556009",
 *   caseStatus: "Detection and Analysis",
 *   resolverType: "AWS"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateResolverTypeCommand extends command<UpdateResolverTypeCommandInput, UpdateResolverTypeCommandOutput>(
  _ep0,
  _mw0,
  "UpdateResolverType",
  UpdateResolverType$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateResolverTypeRequest;
      output: UpdateResolverTypeResponse;
    };
    sdk: {
      input: UpdateResolverTypeCommandInput;
      output: UpdateResolverTypeCommandOutput;
    };
  };
}
