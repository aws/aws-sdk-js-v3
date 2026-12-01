// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { IssueWorkloadIdentityContextRequest, IssueWorkloadIdentityContextResponse } from "../models/models_0";
import { IssueWorkloadIdentityContext$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link IssueWorkloadIdentityContextCommand}.
 */
export interface IssueWorkloadIdentityContextCommandInput extends IssueWorkloadIdentityContextRequest {}
/**
 * @public
 *
 * The output of {@link IssueWorkloadIdentityContextCommand}.
 */
export interface IssueWorkloadIdentityContextCommandOutput extends IssueWorkloadIdentityContextResponse, __MetadataBearer {}

/**
 * <p>Issues a workload identity context for a workload that an Amazon Web Services service runs for you.
 *          The service passes the context to <a>AssumeRole</a> in
 *             <code>ProvidedContexts</code> to get temporary security credentials for the workload. The
 *          resulting role session has the workload identity. If the workload identity provider uses the
 *          SPIFFE naming scheme, your workload can then call <a>GetCertificate</a>, or
 *             <a>GetWebIdentityToken</a> with a <code>TokenType</code> of
 *             <code>JWT_SVID</code>.</p>
 *          <p>Amazon Web Services services that run workloads call this operation with their own service
 *          credentials. You don't call it yourself. The service describes the workload in an
 *          attestation document, and names a workload identity template in
 *             <code>WorkloadIdentityTemplateArn</code>. Amazon Web Services STS builds the identity of the workload
 *          from the template and the attested values.</p>
 *          <p>The service must also name the account and the resource that it acts for, which
 *             Amazon Web Services STS makes available as the <code>aws:SourceAccount</code> and
 *             <code>aws:SourceArn</code> condition keys. For a template that an account owns, the
 *          source account must be that account. For one that an organization owns, the source account
 *          must be a member of that organization.</p>
 *          <p>Amazon Web Services STS issues the context only if the template has an attestation policy, and that
 *          policy allows the calling service to issue it for the attested values. The attestation
 *          policy sees each attested value as a condition key whose name begins with
 *             <code>aws:WorkloadAttestation/aws/</code>. If the policy doesn't allow the request, or the
 *          template doesn't exist, the request fails with <code>AccessDenied</code>.</p>
 *          <p>A context can be redeemed only by the service that requested it, with the same source
 *          account and source ARN, only for the role in <code>TargetRoleArn</code>, and only until
 *             <code>Expiration</code>. The role session that <code>AssumeRole</code> returns ends no later
 *          than <code>SessionExpiration</code>. The trust policy of the role must allow the
 *             <code>sts:AssumeRole</code> action for the calling service.</p>
 *          <note>
 *             <p>The <code>IssueWorkloadIdentityContext</code> API is not available on the STS global
 *             endpoint or in every partition. Send requests to an STS endpoint in an Amazon Web Services Region
 *             where the API is available.</p>
 *          </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { STSClient, IssueWorkloadIdentityContextCommand } from "@aws-sdk/client-sts"; // ES Modules import
 * // const { STSClient, IssueWorkloadIdentityContextCommand } = require("@aws-sdk/client-sts"); // CommonJS import
 * // import type { STSClientConfig } from "@aws-sdk/client-sts";
 * const config = {}; // type is STSClientConfig
 * const client = new STSClient(config);
 * const input = { // IssueWorkloadIdentityContextRequest
 *   WorkloadIdentityTemplateArn: "STRING_VALUE",
 *   AttestationDocument: "STRING_VALUE", // required
 *   TargetRoleArn: "STRING_VALUE",
 *   DurationSeconds: Number("int"),
 *   SessionDurationSeconds: Number("int"),
 * };
 * const command = new IssueWorkloadIdentityContextCommand(input);
 * const response = await client.send(command);
 * // { // IssueWorkloadIdentityContextResponse
 * //   ProvidedContext: { // ProvidedContext
 * //     ProviderArn: "STRING_VALUE",
 * //     ContextAssertion: "STRING_VALUE",
 * //   },
 * //   Subject: "STRING_VALUE", // required
 * //   Audience: "STRING_VALUE",
 * //   Expiration: new Date("TIMESTAMP"),
 * //   SessionExpiration: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param IssueWorkloadIdentityContextCommandInput - {@link IssueWorkloadIdentityContextCommandInput}
 * @returns {@link IssueWorkloadIdentityContextCommandOutput}
 * @see {@link IssueWorkloadIdentityContextCommandInput} for command's `input` shape.
 * @see {@link IssueWorkloadIdentityContextCommandOutput} for command's `response` shape.
 * @see {@link STSClientResolvedConfig | config} for STSClient's `config` shape.
 *
 * @throws {@link InvalidAttestationDocumentException} (client fault)
 *  <p>Amazon Web Services STS can't use the attestation document in the request. The
 *             <code>reason</code> member says why. Correct the attestation document and then retry the
 *             request.</p>
 *
 * @throws {@link InvalidWorkloadIdentityConfigurationException} (client fault)
 *  <p>Amazon Web Services STS can't issue a workload identity context because the workload identity
 *             template or workload identity provider has a configuration that Amazon Web Services STS can't use, or
 *             that doesn't work with the values in the request. The <code>reason</code> member says
 *             why. Ask the administrator of the resource to correct it, and then retry the
 *             request.</p>
 *
 * @throws {@link STSServiceException}
 * <p>Base exception class for all service exceptions from STS service.</p>
 *
 *
 * @example To issue a workload identity context for a workload
 * ```javascript
 * //
 * const input = {
 *   AttestationDocument: `{"ClusterName":"prod-cluster","Namespace":"payments","ServiceAccount":"checkout"}`,
 *   DurationSeconds: 60,
 *   SessionDurationSeconds: 3600,
 *   TargetRoleArn: "arn:aws:iam::444455556666:role/checkout-role",
 *   WorkloadIdentityTemplateArn: "arn:aws:iam::444455556666:workload-identity-template/checkout"
 * };
 * const command = new IssueWorkloadIdentityContextCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Audience: "eks.amazonaws.com",
 *   Expiration: "2026-11-27T18:01:00Z",
 *   ProvidedContext: {
 *     ContextAssertion: "AQoDYXdzEXAMPLE...",
 *     ProviderArn: "arn:aws:iam::444455556666:workload-identity-provider/provider-id"
 *   },
 *   SessionExpiration: "2026-11-27T19:00:00Z",
 *   Subject: "spiffe://example.org/payments/checkout"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class IssueWorkloadIdentityContextCommand extends command<IssueWorkloadIdentityContextCommandInput, IssueWorkloadIdentityContextCommandOutput>(
  _ep0,
  _mw0,
  "IssueWorkloadIdentityContext",
  IssueWorkloadIdentityContext$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: IssueWorkloadIdentityContextRequest;
      output: IssueWorkloadIdentityContextResponse;
    };
    sdk: {
      input: IssueWorkloadIdentityContextCommandInput;
      output: IssueWorkloadIdentityContextCommandOutput;
    };
  };
}
