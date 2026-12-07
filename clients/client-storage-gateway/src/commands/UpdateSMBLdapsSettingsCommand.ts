// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateSMBLdapsSettingsInput, UpdateSMBLdapsSettingsOutput } from "../models/models_0";
import { UpdateSMBLdapsSettings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateSMBLdapsSettingsCommand}.
 */
export interface UpdateSMBLdapsSettingsCommandInput extends UpdateSMBLdapsSettingsInput {}
/**
 * @public
 *
 * The output of {@link UpdateSMBLdapsSettingsCommand}.
 */
export interface UpdateSMBLdapsSettingsCommandOutput extends UpdateSMBLdapsSettingsOutput, __MetadataBearer {}

/**
 * <p>Sets the transport that an Amazon S3 file gateway uses to communicate with your
 *          Active Directory domain controllers, and optionally sets the certificate authority (CA)
 *          certificates that the gateway trusts for LDAPS. With <code>LDAPS</code>, the gateway sends
 *          LDAP traffic to the domain controller over TCP port 636 and no longer needs port 389. It
 *          checks that each domain controller's certificate chains to a CA certificate in the
 *          bundle and contains the domain controller's fully qualified domain name (FQDN). It
 *          doesn't check whether a certificate has been revoked. To stop trusting a CA, replace
 *          the bundle with one that doesn't contain it. This action is only supported for
 *             Amazon S3 file gateways.</p>
 *          <p>You can call this operation before or after the gateway joins the domain. If your
 *          network blocks port 389, set <code>LDAPS</code> before you join the gateway to the domain.
 *          A join over LDAP needs port 389. Applying a change doesn't require you to join the
 *          gateway to the domain again.</p>
 *          <p>On a joined gateway, setting <code>LDAPS</code> or switching from <code>LDAPS</code> to
 *             <code>LDAP</code> briefly restarts the gateway service that looks up Active Directory
 *          users and groups. Existing SMB connections stay open.</p>
 *          <p>
 *             <code>UpdateSMBLdapsSettings</code> doesn't test the connection to your domain
 *          controllers. If the bundle doesn't contain the CA that issued their certificates, the
 *          call succeeds, but the gateway can't look up Active Directory users and groups over
 *          LDAPS, and a later <code>JoinDomain</code> fails.</p>
 *          <p>The CA certificate bundle is replace-only. If you specify
 *             <code>LdapsCaCertificateBundle</code>, it replaces the bundle that the gateway stores.
 *          If you omit it, the gateway keeps the stored bundle. Switching the transport to
 *             <code>LDAP</code> keeps the stored bundle, so you can switch back to <code>LDAPS</code>
 *          later without supplying it again. The gateway reuses the stored bundle as it is and
 *          doesn't check whether its certificates have expired. To rotate CA certificates, first
 *          specify a bundle that contains both the old and the new CA certificates. After all your
 *          domain controllers use certificates from the new CA, specify a bundle that contains only
 *          the new CA certificates.</p>
 *          <note>
 *             <p>Supply the certificates of the root CA and of every intermediate CA that issued your
 *             domain controllers' certificates, not a domain controller's own certificate.
 *             If a domain controller uses a self-signed certificate, supply that certificate. If your
 *             domain controller certificates were issued by AWS Private CA, use the
 *                <code>Certificate</code> value and, if it is present, the
 *                <code>CertificateChain</code> value that the
 *                <code>GetCertificateAuthorityCertificate</code> operation returns. Don't use a
 *             domain controller certificate that <code>GetCertificate</code> returns. LDAPS stops
 *             working when that certificate is renewed.</p>
 *          </note>
 *          <p>This operation can return the following <code>errorCode</code> values in a
 *             <a>StorageGatewayError</a>:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <code>LdapsCertificateInvalid</code>: The bundle isn't in PEM format, contains
 *                no certificate or more than 10 certificates, contains a certificate that can't be
 *                parsed, or contains a private key or another block that isn't a certificate.
 *                Nothing is changed.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>LdapsCertificateExpired</code>: At least one certificate in the bundle has
 *                expired. Nothing is changed.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>LdapsCertificateNotFound</code>: You specified <code>LDAPS</code>, but the
 *                request has no bundle and the gateway has none stored. Nothing is changed.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>OutdatedGateway</code> or <code>NotSupported</code>: The gateway software
 *                version doesn't support LDAPS. Update the gateway software. Nothing is
 *                changed.</p>
 *             </li>
 *          </ul>
 *          <p>If the call fails with an <code>InternalServerError</code>, the change might be partly
 *          applied. Call <code>UpdateSMBLdapsSettings</code> again with the same parameters.</p>
 *          <note>
 *             <p>For information about the network ports that LDAPS requires, see <a href="https://docs.aws.amazon.com/filegateway/latest/files3/smb-ldaps.html">Use LDAPS with
 *                Active Directory</a> in the <i>Amazon S3 File Gateway User
 *                Guide</i>.</p>
 *          </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { StorageGatewayClient, UpdateSMBLdapsSettingsCommand } from "@aws-sdk/client-storage-gateway"; // ES Modules import
 * // const { StorageGatewayClient, UpdateSMBLdapsSettingsCommand } = require("@aws-sdk/client-storage-gateway"); // CommonJS import
 * // import type { StorageGatewayClientConfig } from "@aws-sdk/client-storage-gateway";
 * const config = {}; // type is StorageGatewayClientConfig
 * const client = new StorageGatewayClient(config);
 * const input = { // UpdateSMBLdapsSettingsInput
 *   GatewayARN: "STRING_VALUE", // required
 *   Transport: "LDAP" || "LDAPS", // required
 *   LdapsCaCertificateBundle: "STRING_VALUE",
 * };
 * const command = new UpdateSMBLdapsSettingsCommand(input);
 * const response = await client.send(command);
 * // { // UpdateSMBLdapsSettingsOutput
 * //   GatewayARN: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param UpdateSMBLdapsSettingsCommandInput - {@link UpdateSMBLdapsSettingsCommandInput}
 * @returns {@link UpdateSMBLdapsSettingsCommandOutput}
 * @see {@link UpdateSMBLdapsSettingsCommandInput} for command's `input` shape.
 * @see {@link UpdateSMBLdapsSettingsCommandOutput} for command's `response` shape.
 * @see {@link StorageGatewayClientResolvedConfig | config} for StorageGatewayClient's `config` shape.
 *
 * @throws {@link InternalServerError} (server fault)
 *  <p>An internal server error has occurred during the request. For more information, see the
 *          error and message fields.</p>
 *
 * @throws {@link InvalidGatewayRequestException} (client fault)
 *  <p>An exception occurred because an invalid gateway request was issued to the service. For
 *          more information, see the error and message fields.</p>
 *
 * @throws {@link StorageGatewayServiceException}
 * <p>Base exception class for all service exceptions from StorageGateway service.</p>
 *
 *
 * @example To switch a gateway back to LDAP
 * ```javascript
 * // Sets an Amazon S3 File Gateway to use LDAP to communicate with Active Directory. The request omits LdapsCaCertificateBundle, so the gateway keeps its stored CA certificate bundle. You can switch the gateway back to LDAPS later without supplying the bundle again. When it switches back, the gateway reuses the stored bundle as it is and doesn't check whether its certificates have expired.
 * const input = {
 *   GatewayARN: "arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B",
 *   Transport: "LDAP"
 * };
 * const command = new UpdateSMBLdapsSettingsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   GatewayARN: "arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B"
 * }
 * *\/
 * ```
 *
 * @example To switch a gateway to LDAPS with a CA certificate bundle
 * ```javascript
 * // Sets an Amazon S3 File Gateway to use LDAPS to communicate with Active Directory. The gateway stores the root CA and intermediate CA certificates as its CA certificate bundle and replaces any stored bundle. Each placeholder in the bundle value stands for one whole PEM-encoded certificate.
 * const input = {
 *   GatewayARN: "arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B",
 *   LdapsCaCertificateBundle: "<PEM-encoded root CA certificate><PEM-encoded intermediate CA certificate>",
 *   Transport: "LDAPS"
 * };
 * const command = new UpdateSMBLdapsSettingsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   GatewayARN: "arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateSMBLdapsSettingsCommand extends command<UpdateSMBLdapsSettingsCommandInput, UpdateSMBLdapsSettingsCommandOutput>(
  _ep0,
  _mw0,
  "UpdateSMBLdapsSettings",
  UpdateSMBLdapsSettings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateSMBLdapsSettingsInput;
      output: UpdateSMBLdapsSettingsOutput;
    };
    sdk: {
      input: UpdateSMBLdapsSettingsCommandInput;
      output: UpdateSMBLdapsSettingsCommandOutput;
    };
  };
}
