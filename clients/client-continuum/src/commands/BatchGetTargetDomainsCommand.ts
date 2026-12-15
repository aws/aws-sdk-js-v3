// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetTargetDomainsInput, BatchGetTargetDomainsOutput } from "../models/models_0";
import { BatchGetTargetDomains$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetTargetDomainsCommand}.
 */
export interface BatchGetTargetDomainsCommandInput extends BatchGetTargetDomainsInput {}
/**
 * @public
 *
 * The output of {@link BatchGetTargetDomainsCommand}.
 */
export interface BatchGetTargetDomainsCommandOutput extends BatchGetTargetDomainsOutput, __MetadataBearer {}

/**
 * <p>Retrieves multiple target domains in a single request.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, BatchGetTargetDomainsCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, BatchGetTargetDomainsCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // BatchGetTargetDomainsInput
 *   targetDomainIds: [ // TargetDomainIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchGetTargetDomainsCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetTargetDomainsOutput
 * //   targetDomains: [ // TargetDomainList
 * //     { // TargetDomain
 * //       targetDomainId: "STRING_VALUE", // required
 * //       domainName: "STRING_VALUE", // required
 * //       createdAt: new Date("TIMESTAMP"),
 * //       verifiedAt: new Date("TIMESTAMP"),
 * //       verificationStatus: "PENDING" || "VERIFIED" || "FAILED" || "UNREACHABLE",
 * //       verificationStatusReason: "STRING_VALUE",
 * //       verificationDetails: { // TargetDomainVerificationDetails
 * //         method: "DNS_TXT" || "HTTP_ROUTE" || "PRIVATE_VPC",
 * //         dnsTxt: { // TargetDomainDnsVerification
 * //           token: "STRING_VALUE",
 * //           dnsRecordName: "STRING_VALUE",
 * //           dnsRecordType: "TXT",
 * //         },
 * //         httpRoute: { // TargetDomainHttpVerification
 * //           token: "STRING_VALUE",
 * //           routePath: "STRING_VALUE",
 * //         },
 * //       },
 * //     },
 * //   ],
 * //   notFound: [ // TargetDomainIdList
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetTargetDomainsCommandInput - {@link BatchGetTargetDomainsCommandInput}
 * @returns {@link BatchGetTargetDomainsCommandOutput}
 * @see {@link BatchGetTargetDomainsCommandInput} for command's `input` shape.
 * @see {@link BatchGetTargetDomainsCommandOutput} for command's `response` shape.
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
export class BatchGetTargetDomainsCommand extends command<BatchGetTargetDomainsCommandInput, BatchGetTargetDomainsCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetTargetDomains",
  BatchGetTargetDomains$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetTargetDomainsInput;
      output: BatchGetTargetDomainsOutput;
    };
    sdk: {
      input: BatchGetTargetDomainsCommandInput;
      output: BatchGetTargetDomainsCommandOutput;
    };
  };
}
