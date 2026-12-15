// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateTargetDomainInput, CreateTargetDomainOutput } from "../models/models_0";
import { CreateTargetDomain$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateTargetDomainCommand}.
 */
export interface CreateTargetDomainCommandInput extends CreateTargetDomainInput {}
/**
 * @public
 *
 * The output of {@link CreateTargetDomainCommand}.
 */
export interface CreateTargetDomainCommandOutput extends CreateTargetDomainOutput, __MetadataBearer {}

/**
 * Creates a target domain.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, CreateTargetDomainCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, CreateTargetDomainCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // CreateTargetDomainInput
 *   targetDomainName: "STRING_VALUE", // required
 *   verificationMethod: "DNS_TXT" || "HTTP_ROUTE" || "PRIVATE_VPC", // required
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateTargetDomainCommand(input);
 * const response = await client.send(command);
 * // { // CreateTargetDomainOutput
 * //   targetDomainId: "STRING_VALUE", // required
 * //   domainName: "STRING_VALUE", // required
 * //   verificationStatus: "PENDING" || "VERIFIED" || "FAILED" || "UNREACHABLE", // required
 * //   verificationStatusReason: "STRING_VALUE",
 * //   verificationDetails: { // TargetDomainVerificationDetails
 * //     method: "DNS_TXT" || "HTTP_ROUTE" || "PRIVATE_VPC",
 * //     dnsTxt: { // TargetDomainDnsVerification
 * //       token: "STRING_VALUE",
 * //       dnsRecordName: "STRING_VALUE",
 * //       dnsRecordType: "TXT",
 * //     },
 * //     httpRoute: { // TargetDomainHttpVerification
 * //       token: "STRING_VALUE",
 * //       routePath: "STRING_VALUE",
 * //     },
 * //   },
 * //   createdAt: new Date("TIMESTAMP"),
 * //   verifiedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param CreateTargetDomainCommandInput - {@link CreateTargetDomainCommandInput}
 * @returns {@link CreateTargetDomainCommandOutput}
 * @see {@link CreateTargetDomainCommandInput} for command's `input` shape.
 * @see {@link CreateTargetDomainCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed a service quota. Request a quota increase or reduce your usage, then try again.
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
export class CreateTargetDomainCommand extends command<CreateTargetDomainCommandInput, CreateTargetDomainCommandOutput>(
  _ep0,
  _mw0,
  "CreateTargetDomain",
  CreateTargetDomain$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateTargetDomainInput;
      output: CreateTargetDomainOutput;
    };
    sdk: {
      input: CreateTargetDomainCommandInput;
      output: CreateTargetDomainCommandOutput;
    };
  };
}
