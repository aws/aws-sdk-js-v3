// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { VerifyTargetDomainInput, VerifyTargetDomainOutput } from "../models/models_1";
import { VerifyTargetDomain$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link VerifyTargetDomainCommand}.
 */
export interface VerifyTargetDomainCommandInput extends VerifyTargetDomainInput {}
/**
 * @public
 *
 * The output of {@link VerifyTargetDomainCommand}.
 */
export interface VerifyTargetDomainCommandOutput extends VerifyTargetDomainOutput, __MetadataBearer {}

/**
 * <p>Verify ownership for a registered target domain.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, VerifyTargetDomainCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, VerifyTargetDomainCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // VerifyTargetDomainInput
 *   targetDomainId: "STRING_VALUE", // required
 * };
 * const command = new VerifyTargetDomainCommand(input);
 * const response = await client.send(command);
 * // { // VerifyTargetDomainOutput
 * //   targetDomainId: "STRING_VALUE",
 * //   domainName: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"),
 * //   updatedAt: new Date("TIMESTAMP"),
 * //   verifiedAt: new Date("TIMESTAMP"),
 * //   status: "PENDING" || "VERIFIED" || "FAILED" || "UNREACHABLE",
 * //   verificationStatusReason: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param VerifyTargetDomainCommandInput - {@link VerifyTargetDomainCommandInput}
 * @returns {@link VerifyTargetDomainCommandOutput}
 * @see {@link VerifyTargetDomainCommandInput} for command's `input` shape.
 * @see {@link VerifyTargetDomainCommandOutput} for command's `response` shape.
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
export class VerifyTargetDomainCommand extends command<VerifyTargetDomainCommandInput, VerifyTargetDomainCommandOutput>(
  _ep0,
  _mw0,
  "VerifyTargetDomain",
  VerifyTargetDomain$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: VerifyTargetDomainInput;
      output: VerifyTargetDomainOutput;
    };
    sdk: {
      input: VerifyTargetDomainCommandInput;
      output: VerifyTargetDomainCommandOutput;
    };
  };
}
