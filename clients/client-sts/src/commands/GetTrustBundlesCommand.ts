// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetTrustBundlesRequest, GetTrustBundlesResponse } from "../models/models_0";
import { GetTrustBundles$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetTrustBundlesCommand}.
 */
export interface GetTrustBundlesCommandInput extends GetTrustBundlesRequest {}
/**
 * @public
 *
 * The output of {@link GetTrustBundlesCommand}.
 */
export interface GetTrustBundlesCommandOutput extends GetTrustBundlesResponse, __MetadataBearer {}

/**
 * <p>Returns the trust bundles for a workload identity provider. Relying parties use a trust
 *          bundle to verify the X509-SVIDs and JWT-SVIDs of the workloads of that provider. For more
 *          information, see <a>GetCertificate</a> and
 *          <a>GetWebIdentityToken</a>.</p>
 *          <p>A trust bundle contains the public keys that the provider currently publishes. Amazon Web Services STS
 *          publishes the key of a new signer before the signer starts signing. After a signer stops
 *          signing, Amazon Web Services STS continues to publish its key for at least as long as any certificate or
 *          token that it signed is valid. Get the trust bundle again at the interval in its
 *          <code>spiffe_refresh_hint</code> value, and trust every key that it contains. If the provider
 *          has no signers, the trust bundle contains no keys.</p>
 *          <p>You can get the trust bundles for a provider that your account owns. For a provider that
 *          an organization owns, you can get its trust bundles from any account in that organization.
 *          If you specify a provider that doesn't exist or that is outside that scope, the request fails
 *          with <code>ResourceNotFoundException</code>.</p>
 *          <p>You can call <code>GetTrustBundles</code> with long-term or temporary credentials. You
 *          must have permission for the <code>sts:GetTrustBundles</code> action. The action doesn't
 *          support resource-level permissions.</p>
 *          <note>
 *             <p>The <code>GetTrustBundles</code> API is not available on the STS global endpoint.
 *             Send requests to an STS endpoint in an Amazon Web Services Region.</p>
 *          </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { STSClient, GetTrustBundlesCommand } from "@aws-sdk/client-sts"; // ES Modules import
 * // const { STSClient, GetTrustBundlesCommand } = require("@aws-sdk/client-sts"); // CommonJS import
 * // import type { STSClientConfig } from "@aws-sdk/client-sts";
 * const config = {}; // type is STSClientConfig
 * const client = new STSClient(config);
 * const input = { // GetTrustBundlesRequest
 *   ProviderArn: "STRING_VALUE", // required
 * };
 * const command = new GetTrustBundlesCommand(input);
 * const response = await client.send(command);
 * // { // GetTrustBundlesResponse
 * //   TrustBundles: [ // trustBundleListType
 * //     { // TrustBundleEntry
 * //       TrustDomain: "STRING_VALUE", // required
 * //       Bundle: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetTrustBundlesCommandInput - {@link GetTrustBundlesCommandInput}
 * @returns {@link GetTrustBundlesCommandOutput}
 * @see {@link GetTrustBundlesCommandInput} for command's `input` shape.
 * @see {@link GetTrustBundlesCommandOutput} for command's `response` shape.
 * @see {@link STSClientResolvedConfig | config} for STSClient's `config` shape.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource doesn't exist, or you don't have access to it. Verify that the
 *             resource identifier is correct and that you have permission to access the resource.</p>
 *
 * @throws {@link STSServiceException}
 * <p>Base exception class for all service exceptions from STS service.</p>
 *
 *
 * @example To get the trust bundles for a workload identity provider
 * ```javascript
 * //
 * const input = {
 *   ProviderArn: "arn:aws:iam::444455556666:workload-identity-provider/provider-id"
 * };
 * const command = new GetTrustBundlesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   TrustBundles: [
 *     {
 *       Bundle: `{"spiffe_refresh_hint":300,"keys":[{"use":"x509-svid","kty":"EC","crv":"P-256","x":"EXAMPLE...","y":"EXAMPLE...","x5c":["MIICIjCCAaigAwIBAgIQEXAMPLE..."]},{"use":"jwt-svid","kty":"EC","crv":"P-384","x":"EXAMPLE...","y":"EXAMPLE...","kid":"EXAMPLEKEYID"}]}`,
 *       TrustDomain: "example.org"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetTrustBundlesCommand extends command<GetTrustBundlesCommandInput, GetTrustBundlesCommandOutput>(
  _ep0,
  _mw0,
  "GetTrustBundles",
  GetTrustBundles$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetTrustBundlesRequest;
      output: GetTrustBundlesResponse;
    };
    sdk: {
      input: GetTrustBundlesCommandInput;
      output: GetTrustBundlesCommandOutput;
    };
  };
}
