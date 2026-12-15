// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { UpdateMemberCertificateOptionsInput, UpdateMemberCertificateOptionsOutput } from "../models/models_0";
import { UpdateMemberCertificateOptions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateMemberCertificateOptionsCommand}.
 */
export interface UpdateMemberCertificateOptionsCommandInput extends UpdateMemberCertificateOptionsInput {}
/**
 * @public
 *
 * The output of {@link UpdateMemberCertificateOptionsCommand}.
 */
export interface UpdateMemberCertificateOptionsCommandOutput extends UpdateMemberCertificateOptionsOutput, __MetadataBearer {}

/**
 * Updates the options of an AWS Certificate Manager (ACM) certificate in a member account of the caller's
 * organization. ACM applies the rules of its UpdateCertificateOptions operation, including which options can change
 * after a certificate is created. For details, see UpdateCertificateOptions in the AWS Certificate Manager API
 * Reference.
 *
 * An option you omit is not sent to ACM, so it is unchanged. A request that sets neither Export nor ValidationMethod
 * returns ValidationException.
 *
 * The caller must be the organization's management account or its delegated administrator, Certificate actions for
 * organizations must be on, and the call must be made in the organization's home Region. For every check and error,
 * see RenewMemberCertificate.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, UpdateMemberCertificateOptionsCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, UpdateMemberCertificateOptionsCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // UpdateMemberCertificateOptionsInput
 *   CertificateArn: "STRING_VALUE", // required
 *   Options: { // AcmCertificateOptions
 *     Export: "ENABLED" || "DISABLED",
 *     ValidationMethod: "EMAIL" || "DNS" || "HTTP",
 *   },
 * };
 * const command = new UpdateMemberCertificateOptionsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateMemberCertificateOptionsCommandInput - {@link UpdateMemberCertificateOptionsCommandInput}
 * @returns {@link UpdateMemberCertificateOptionsCommandOutput}
 * @see {@link UpdateMemberCertificateOptionsCommandInput} for command's `input` shape.
 * @see {@link UpdateMemberCertificateOptionsCommandOutput} for command's `response` shape.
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
 * @example Move a certificate in a member account to DNS validation
 * ```javascript
 * // The certificate in account 444455556666 uses email validation, and the delegated administrator moves it to DNS validation.
 * const input = {
 *   CertificateArn: "arn:aws:acm:us-west-2:444455556666:certificate/1a2b3c4d-5678-90ab-cdef-EXAMPLE22222",
 *   Options: {
 *     ValidationMethod: "DNS"
 *   }
 * };
 * const command = new UpdateMemberCertificateOptionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Update the options of a certificate that does not exist
 * ```javascript
 * // ACM in the member account has no certificate with this ARN.
 * const input = {
 *   CertificateArn: "arn:aws:acm:us-west-2:444455556666:certificate/1a2b3c4d-5678-90ab-cdef-EXAMPLE22222",
 *   Options: {
 *     ValidationMethod: "DNS"
 *   }
 * };
 * const command = new UpdateMemberCertificateOptionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateMemberCertificateOptionsCommand extends command<UpdateMemberCertificateOptionsCommandInput, UpdateMemberCertificateOptionsCommandOutput>(
  _ep2,
  _mw0,
  "UpdateMemberCertificateOptions",
  UpdateMemberCertificateOptions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateMemberCertificateOptionsInput;
      output: {};
    };
    sdk: {
      input: UpdateMemberCertificateOptionsCommandInput;
      output: UpdateMemberCertificateOptionsCommandOutput;
    };
  };
}
