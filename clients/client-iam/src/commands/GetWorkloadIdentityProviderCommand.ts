// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetWorkloadIdentityProviderRequest, GetWorkloadIdentityProviderResponse } from "../models/models_0";
import { GetWorkloadIdentityProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetWorkloadIdentityProviderCommand}.
 */
export interface GetWorkloadIdentityProviderCommandInput extends GetWorkloadIdentityProviderRequest {}
/**
 * @public
 *
 * The output of {@link GetWorkloadIdentityProviderCommand}.
 */
export interface GetWorkloadIdentityProviderCommandOutput extends GetWorkloadIdentityProviderResponse, __MetadataBearer {}

/**
 * <p>Retrieves a workload identity provider by ARN, including its tags and its outbound
 *             signers.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, GetWorkloadIdentityProviderCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, GetWorkloadIdentityProviderCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // GetWorkloadIdentityProviderRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 * };
 * const command = new GetWorkloadIdentityProviderCommand(input);
 * const response = await client.send(command);
 * // { // GetWorkloadIdentityProviderResponse
 * //   Arn: "STRING_VALUE", // required
 * //   ResourceScope: "ACCOUNT" || "ORGANIZATION", // required
 * //   ProviderName: "STRING_VALUE", // required
 * //   ProviderId: "STRING_VALUE", // required
 * //   Description: "STRING_VALUE",
 * //   Scheme: "NONE" || "SPIFFE", // required
 * //   WorkloadIdentityDomain: "STRING_VALUE",
 * //   OutboundSigners: { // WorkloadIdentityOutboundSigners
 * //     X509: [ // workloadIdentityX509OutboundSignerListType
 * //       { // WorkloadIdentityX509OutboundSignerDetail
 * //         Configuration: { // WorkloadIdentityPrivateCa
 * //           CertificateAuthorityId: "STRING_VALUE", // required
 * //           AccountId: "STRING_VALUE", // required
 * //         },
 * //         Status: "IN_TRANSITION" || "ACTIVE" || "VALIDATING" || "INACTIVE",
 * //         StartSigningTime: new Date("TIMESTAMP"),
 * //         EndSigningTime: new Date("TIMESTAMP"),
 * //         DiscoveryExpirationTime: new Date("TIMESTAMP"),
 * //       },
 * //     ],
 * //     Jwt: [ // workloadIdentityJwtOutboundSignerListType
 * //       { // WorkloadIdentityJwtOutboundSignerDetail
 * //         SigningAlgorithm: "STRING_VALUE",
 * //         Configuration: { // WorkloadIdentityJwtSignerConfiguration
 * //           KeyAlgorithm: "STRING_VALUE", // required
 * //         },
 * //         StartSigningTime: new Date("TIMESTAMP"),
 * //       },
 * //     ],
 * //     OidcIssuerUri: "STRING_VALUE",
 * //     BundleEndpointUrl: "STRING_VALUE",
 * //   },
 * //   Tags: [ // tagListType
 * //     { // Tag
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   CreateDate: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetWorkloadIdentityProviderCommandInput - {@link GetWorkloadIdentityProviderCommandInput}
 * @returns {@link GetWorkloadIdentityProviderCommandOutput}
 * @see {@link GetWorkloadIdentityProviderCommandInput} for command's `input` shape.
 * @see {@link GetWorkloadIdentityProviderCommandOutput} for command's `response` shape.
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
export class GetWorkloadIdentityProviderCommand extends command<GetWorkloadIdentityProviderCommandInput, GetWorkloadIdentityProviderCommandOutput>(
  _ep0,
  _mw0,
  "GetWorkloadIdentityProvider",
  GetWorkloadIdentityProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetWorkloadIdentityProviderRequest;
      output: GetWorkloadIdentityProviderResponse;
    };
    sdk: {
      input: GetWorkloadIdentityProviderCommandInput;
      output: GetWorkloadIdentityProviderCommandOutput;
    };
  };
}
