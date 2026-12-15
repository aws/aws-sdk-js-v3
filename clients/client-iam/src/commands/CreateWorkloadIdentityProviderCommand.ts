// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateWorkloadIdentityProviderRequest, CreateWorkloadIdentityProviderResponse } from "../models/models_0";
import { CreateWorkloadIdentityProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateWorkloadIdentityProviderCommand}.
 */
export interface CreateWorkloadIdentityProviderCommandInput extends CreateWorkloadIdentityProviderRequest {}
/**
 * @public
 *
 * The output of {@link CreateWorkloadIdentityProviderCommand}.
 */
export interface CreateWorkloadIdentityProviderCommandOutput extends CreateWorkloadIdentityProviderResponse, __MetadataBearer {}

/**
 * <p>Creates a workload identity provider in your account or in your organization,
 *             according to <code>ResourceScope</code>. A provider is the issuer and the trust boundary
 *             for every workload identifier minted under it.</p>
 *          <p>The provider's name must be unique within the collection it is created in. A name
 *             conflict returns <code>EntityAlreadyExistsException</code>.</p>
 *          <p>IAM creates one JSON Web Token (JWT) outbound signer for each supported signing
 *             algorithm along with the provider.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, CreateWorkloadIdentityProviderCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, CreateWorkloadIdentityProviderCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // CreateWorkloadIdentityProviderRequest
 *   ProviderName: "STRING_VALUE", // required
 *   Description: "STRING_VALUE",
 *   Scheme: "NONE" || "SPIFFE", // required
 *   WorkloadIdentityDomain: "STRING_VALUE",
 *   ResourceScope: "ACCOUNT" || "ORGANIZATION",
 *   Tags: [ // tagListType
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new CreateWorkloadIdentityProviderCommand(input);
 * const response = await client.send(command);
 * // { // CreateWorkloadIdentityProviderResponse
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
 * @param CreateWorkloadIdentityProviderCommandInput - {@link CreateWorkloadIdentityProviderCommandInput}
 * @returns {@link CreateWorkloadIdentityProviderCommandOutput}
 * @see {@link CreateWorkloadIdentityProviderCommandInput} for command's `input` shape.
 * @see {@link CreateWorkloadIdentityProviderCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *  <p>The request was rejected because multiple requests to change this object were submitted
 *       simultaneously. Wait a few minutes and submit your request again.</p>
 *
 * @throws {@link EntityAlreadyExistsException} (client fault)
 *  <p>The request was rejected because it attempted to create a resource that already
 *       exists.</p>
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The request was rejected because an invalid or out-of-range value was supplied for an
 *       input parameter.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>The request was rejected because it attempted to create resources beyond the current
 *       Amazon Web Services account limits. The error message describes the limit exceeded.</p>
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
export class CreateWorkloadIdentityProviderCommand extends command<CreateWorkloadIdentityProviderCommandInput, CreateWorkloadIdentityProviderCommandOutput>(
  _ep0,
  _mw0,
  "CreateWorkloadIdentityProvider",
  CreateWorkloadIdentityProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateWorkloadIdentityProviderRequest;
      output: CreateWorkloadIdentityProviderResponse;
    };
    sdk: {
      input: CreateWorkloadIdentityProviderCommandInput;
      output: CreateWorkloadIdentityProviderCommandOutput;
    };
  };
}
