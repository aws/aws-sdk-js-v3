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
 * Lists every outbound signer of a workload identity provider: X.509 and JWT, in every status, including retired (`INACTIVE`) entries.
 *
 * For an organization-scoped provider, any account in the organization can call this operation.
 *
 * [GetWorkloadIdentityProvider](https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetWorkloadIdentityProvider.html) also returns
 * the provider's signers, but at most ten per credential format and without retired entries. Use this operation to see every entry, for
 * example to find retired entries to delete.
 *
 * - **One flat list** – `SignerType` on each entry tells you its format and which member of `Configuration` is set.
 * - **Consistent order, not chronological** – Signers are returned in the same order on every call, but that order is not by signing
 *   time, so a signer recorded later can appear before one recorded earlier. Sort on `StartSigningTime` if you need time order.
 * - **Consistent paging** – Signers created or deleted between calls do not shift the page boundary, so each entry appears at most once.
 * - **Markers are tied to the request** – A marker only works with the same provider ARN, spelled exactly as in the request that returned
 *   it.
 *
 * A provider with no signers returns an empty list with `IsTruncated` set to `false`. You can paginate the results using the `MaxItems`
 * and `Marker` parameters. If `IsTruncated` is `true`, pass the returned `Marker` in the next request to retrieve the next page, and
 * repeat until `IsTruncated` is `false`.
 *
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
 *
 * The request was rejected because an invalid or out-of-range value was supplied for an input parameter.
 *
 * @throws {@link NoSuchEntityException} (client fault)
 *
 * The request was rejected because it referenced a resource entity that does not exist. The error message describes the resource.
 *
 * @throws {@link ServiceFailureException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception or failure.
 *
 * @throws {@link IAMServiceException}
 *
 * Base exception class for all service exceptions from IAM service.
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
