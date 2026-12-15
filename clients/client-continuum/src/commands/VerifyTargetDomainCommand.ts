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
 * Verify ownership for a registered target domain.
 *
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
