// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListWorkloadIdentityProviderOutboundSignersRequest,
  ListWorkloadIdentityProviderOutboundSignersResponse,
} from "../models/models_1";
import { ListWorkloadIdentityProviderOutboundSigners$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListWorkloadIdentityProviderOutboundSignersCommand}.
 */
export interface ListWorkloadIdentityProviderOutboundSignersCommandInput extends ListWorkloadIdentityProviderOutboundSignersRequest {}
/**
 * @public
 *
 * The output of {@link ListWorkloadIdentityProviderOutboundSignersCommand}.
 */
export interface ListWorkloadIdentityProviderOutboundSignersCommandOutput extends ListWorkloadIdentityProviderOutboundSignersResponse, __MetadataBearer {}

/**
 * <p>Lists every outbound signer of a workload identity provider: X.509 and JWT, in every
 *             status, including retired (<code>INACTIVE</code>) entries.</p>
 *          <p>For an organization-scoped provider, any account in the organization can call this
 *             operation.</p>
 *          <p>
 *             <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetWorkloadIdentityProvider.html">GetWorkloadIdentityProvider</a> also returns the provider's signers, but at
 *             most ten per credential format and without retired entries. Use this operation to see
 *             every entry, for example to find retired entries to delete.</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <b>One flat list</b> –
 *                     <code>SignerType</code> on each entry tells you its format and which member of
 *                     <code>Configuration</code> is set.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>Consistent order, not chronological</b> –
 *                     Signers are returned in the same order on every call, but that order is not by
 *                     signing time, so a signer recorded later can appear before one recorded
 *                     earlier. Sort on
 *                     <code>StartSigningTime</code> if you need time order.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>Consistent paging</b> – Signers created or
 *                     deleted between calls do not shift the page boundary, so each entry appears at
 *                     most once.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>Markers are tied to the request</b> – A
 *                     marker only works with the same provider ARN, spelled exactly as in the request
 *                     that returned it.</p>
 *             </li>
 *          </ul>
 *          <p>A provider with no signers returns an empty list with <code>IsTruncated</code> set to
 *             <code>false</code>. You can paginate the results using the <code>MaxItems</code> and
 *             <code>Marker</code> parameters. If <code>IsTruncated</code> is <code>true</code>, pass
 *             the returned <code>Marker</code> in the next request to retrieve the next page, and
 *             repeat until <code>IsTruncated</code> is <code>false</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, ListWorkloadIdentityProviderOutboundSignersCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, ListWorkloadIdentityProviderOutboundSignersCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // ListWorkloadIdentityProviderOutboundSignersRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   Marker: "STRING_VALUE",
 *   MaxItems: Number("int"),
 * };
 * const command = new ListWorkloadIdentityProviderOutboundSignersCommand(input);
 * const response = await client.send(command);
 * // { // ListWorkloadIdentityProviderOutboundSignersResponse
 * //   OutboundSigners: [ // workloadIdentityOutboundSignerSummaryListType // required
 * //     { // WorkloadIdentityOutboundSignerSummary
 * //       SignerType: "X509" || "JWT", // required
 * //       Configuration: { // WorkloadIdentityOutboundSignerDetailConfiguration Union: only one key present
 * //         X509: { // WorkloadIdentityPrivateCa
 * //           CertificateAuthorityId: "STRING_VALUE", // required
 * //           AccountId: "STRING_VALUE", // required
 * //         },
 * //         Jwt: { // WorkloadIdentityJwtSignerConfiguration
 * //           KeyAlgorithm: "STRING_VALUE", // required
 * //         },
 * //       },
 * //       Status: "IN_TRANSITION" || "ACTIVE" || "VALIDATING" || "INACTIVE",
 * //       SigningAlgorithm: "STRING_VALUE",
 * //       StartSigningTime: new Date("TIMESTAMP"), // required
 * //       EndSigningTime: new Date("TIMESTAMP"),
 * //       DiscoveryExpirationTime: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   IsTruncated: true || false, // required
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListWorkloadIdentityProviderOutboundSignersCommandInput - {@link ListWorkloadIdentityProviderOutboundSignersCommandInput}
 * @returns {@link ListWorkloadIdentityProviderOutboundSignersCommandOutput}
 * @see {@link ListWorkloadIdentityProviderOutboundSignersCommandInput} for command's `input` shape.
 * @see {@link ListWorkloadIdentityProviderOutboundSignersCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The request was rejected because an invalid or out-of-range value was supplied for an
 *       input parameter.</p>
 *
 * @throws {@link NoSuchEntityException} (client fault)
 *  <p>The request was rejected because it referenced a resource entity that does not exist. The
 *       error message describes the resource.</p>
 *
 * @throws {@link ServiceFailureException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception or
 *       failure.</p>
 *
 * @throws {@link IAMServiceException}
 * <p>Base exception class for all service exceptions from IAM service.</p>
 *
 *
 * @public
 */
export class ListWorkloadIdentityProviderOutboundSignersCommand extends command<ListWorkloadIdentityProviderOutboundSignersCommandInput, ListWorkloadIdentityProviderOutboundSignersCommandOutput>(
  _ep0,
  _mw0,
  "ListWorkloadIdentityProviderOutboundSigners",
  ListWorkloadIdentityProviderOutboundSigners$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListWorkloadIdentityProviderOutboundSignersRequest;
      output: ListWorkloadIdentityProviderOutboundSignersResponse;
    };
    sdk: {
      input: ListWorkloadIdentityProviderOutboundSignersCommandInput;
      output: ListWorkloadIdentityProviderOutboundSignersCommandOutput;
    };
  };
}
