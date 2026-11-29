// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { UpdateMemberCertificateAuthorityInput, UpdateMemberCertificateAuthorityOutput } from "../models/models_0";
import { UpdateMemberCertificateAuthority$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateMemberCertificateAuthorityCommand}.
 */
export interface UpdateMemberCertificateAuthorityCommandInput extends UpdateMemberCertificateAuthorityInput {}
/**
 * @public
 *
 * The output of {@link UpdateMemberCertificateAuthorityCommand}.
 */
export interface UpdateMemberCertificateAuthorityCommandOutput extends UpdateMemberCertificateAuthorityOutput, __MetadataBearer {}

/**
 * Updates the status or the revocation configuration of a private certificate authority (CA) in a member account of
 * the caller's organization. AWS Private Certificate Authority (AWS Private CA) applies the rules of its
 * UpdateCertificateAuthority operation, including which status changes and revocation settings it accepts. For
 * details, see UpdateCertificateAuthority in the AWS Private CA API Reference.
 *
 * A parameter you omit is not sent to AWS Private CA, so that setting is unchanged. AWS Private CA writes CRLs to the
 * Amazon S3 bucket named by S3BucketName in its own CrlConfiguration, which you set with AWS Private CA in the member
 * account.
 *
 * The caller must be the organization's management account or its delegated administrator. The operation acts in the
 * member account and Region that the certificate authority ARN names. It returns AccessDeniedException in these cases,
 * and, except where noted, the message names the unmet condition:
 * - The caller's account is not in an organization, or the organization is not active in AWS Certificate Manager.
 * - The caller is neither the management account nor the delegated administrator.
 * - The certificate authority is in the caller's own account. Call the AWS Private CA operation in that account
 *   instead.
 * - The organization has no certificate inventory configuration.
 * - Certificate actions for organizations are turned off. Certificate actions are the operations that act on
 *   certificates and certificate authorities in member accounts. Turn them on with LifecycleManagement in
 *   PutInventoryConfiguration.
 * - The certificate authority's Region is outside the RegionalScope of the configuration.
 * - The certificate authority's account is not an active member of the organization, or is outside the AccountScope of
 *   the configuration.
 * - The Regions enabled for the certificate authority's account are not recorded yet.
 * - AWS Certificate Manager is not authorized to act in the certificate authority's account, because the account is
 *   not in the organization or access setup there has not finished.
 *
 * If member operations are not available in the Region you call, the operation returns AccessDeniedException with the
 * message Unauthorized, before any of the checks above. An ARN that is malformed, does not name an AWS Private CA
 * certificate authority, is in another partition, or names an unknown Region also returns AccessDeniedException with
 * the message Unauthorized. A call outside the organization's home Region returns ResourceNotFoundException, and the
 * message names the home Region. A certificate authority ARN whose Region is not enabled for its account, or where AWS
 * Private CA is not available, returns ValidationException. A certificate authority ARN that is too long for the
 * operation to act on, even within the length limit of CertificateAuthorityArn, also returns ValidationException.
 *
 * Errors that AWS Private CA returns in the member account are returned as these errors:
 * - ResourceNotFoundException: AWS Private CA did not find the certificate authority.
 * - ConflictException: AWS Private CA reports a conflict, such as a certificate authority state that does not allow
 *   the change.
 * - ValidationException: AWS Private CA rejects the request, or reports that a quota is reached.
 * - ThrottlingException: AWS Private CA throttles the call.
 *
 * Any other error returns InternalServerException.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, UpdateMemberCertificateAuthorityCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, UpdateMemberCertificateAuthorityCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // UpdateMemberCertificateAuthorityInput
 *   CertificateAuthorityArn: "STRING_VALUE", // required
 *   Status: "CREATING" || "PENDING_CERTIFICATE" || "ACTIVE" || "DELETED" || "DISABLED" || "EXPIRED" || "FAILED",
 *   RevocationConfiguration: { // PrivateCaRevocationConfiguration
 *     CrlConfiguration: { // PrivateCaCrlConfiguration
 *       Enabled: true || false, // required
 *       ExpirationInDays: Number("int"),
 *       CustomCname: "STRING_VALUE",
 *       S3ObjectAcl: "PUBLIC_READ" || "BUCKET_OWNER_FULL_CONTROL",
 *       CrlDistributionPointExtensionConfiguration: { // PrivateCaCrlDistributionPointExtensionConfiguration
 *         OmitExtension: true || false, // required
 *       },
 *       CrlType: "COMPLETE" || "PARTITIONED",
 *       CustomPath: "STRING_VALUE",
 *     },
 *     OcspConfiguration: { // PrivateCaOcspConfiguration
 *       Enabled: true || false, // required
 *       OcspCustomCname: "STRING_VALUE",
 *     },
 *   },
 * };
 * const command = new UpdateMemberCertificateAuthorityCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateMemberCertificateAuthorityCommandInput - {@link UpdateMemberCertificateAuthorityCommandInput}
 * @returns {@link UpdateMemberCertificateAuthorityCommandOutput}
 * @see {@link UpdateMemberCertificateAuthorityCommandInput} for command's `input` shape.
 * @see {@link UpdateMemberCertificateAuthorityCommandOutput} for command's `response` shape.
 * @see {@link ACMClientResolvedConfig | config} for ACMClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have access required to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>You are trying to update a resource or configuration that is already being created or updated. Wait for the previous operation to finish and try again.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception, or failure.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified certificate cannot be found in the caller's account or the caller's account cannot be found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a quota.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The supplied input failed to satisfy constraints of an Amazon Web Services service.</p>
 *
 * @throws {@link ACMServiceException}
 * <p>Base exception class for all service exceptions from ACM service.</p>
 *
 *
 * @example Disable a certificate authority in a member account
 * ```javascript
 * // The delegated administrator stops the certificate authority in account 444455556666 from issuing certificates.
 * const input = {
 *   CertificateAuthorityArn: "arn:aws:acm-pca:us-west-2:444455556666:certificate-authority/12345678-1234-1234-1234-123456789012",
 *   Status: "DISABLED"
 * };
 * const command = new UpdateMemberCertificateAuthorityCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Update a certificate authority that does not exist
 * ```javascript
 * // AWS Private CA in the member account has no certificate authority with this ARN.
 * const input = {
 *   CertificateAuthorityArn: "arn:aws:acm-pca:us-west-2:444455556666:certificate-authority/12345678-1234-1234-1234-123456789012",
 *   RevocationConfiguration: {
 *     OcspConfiguration: {
 *       Enabled: true
 *     }
 *   }
 * };
 * const command = new UpdateMemberCertificateAuthorityCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateMemberCertificateAuthorityCommand extends command<UpdateMemberCertificateAuthorityCommandInput, UpdateMemberCertificateAuthorityCommandOutput>(
  _ep2,
  _mw0,
  "UpdateMemberCertificateAuthority",
  UpdateMemberCertificateAuthority$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateMemberCertificateAuthorityInput;
      output: {};
    };
    sdk: {
      input: UpdateMemberCertificateAuthorityCommandInput;
      output: UpdateMemberCertificateAuthorityCommandOutput;
    };
  };
}
