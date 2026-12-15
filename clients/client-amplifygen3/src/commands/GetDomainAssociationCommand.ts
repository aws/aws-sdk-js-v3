// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetDomainAssociationRequest, GetDomainAssociationResponse } from "../models/models_0";
import { GetDomainAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetDomainAssociationCommand}.
 */
export interface GetDomainAssociationCommandInput extends GetDomainAssociationRequest {}
/**
 * @public
 *
 * The output of {@link GetDomainAssociationCommand}.
 */
export interface GetDomainAssociationCommandOutput extends GetDomainAssociationResponse, __MetadataBearer {}

/**
 * <p>Retrieves a domain association for a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetDomainAssociationCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetDomainAssociationCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetDomainAssociationRequest
 *   AppName: "STRING_VALUE", // required
 *   DomainName: "STRING_VALUE", // required
 * };
 * const command = new GetDomainAssociationCommand(input);
 * const response = await client.send(command);
 * // { // GetDomainAssociationResponse
 * //   DomainAssociationArn: "STRING_VALUE", // required
 * //   DomainName: "STRING_VALUE", // required
 * //   AppName: "STRING_VALUE", // required
 * //   Routing: { // Routing Union: only one key present
 * //     alias: { // AliasRouting
 * //       AliasArn: "STRING_VALUE", // required
 * //     },
 * //     redirect: { // RedirectRouting
 * //       TargetUrl: "STRING_VALUE", // required
 * //       StatusCode: "HTTP_301" || "HTTP_302" || "HTTP_307" || "HTTP_308", // required
 * //     },
 * //   },
 * //   DnsManagementType: "ROUTE_53" || "MANUAL" || "NS_DELEGATION", // required
 * //   DomainStatus: "CREATING" || "PENDING_CERTIFICATE_VALIDATION" || "PENDING_OWNERSHIP_VALIDATION" || "PENDING_DNS_VALIDATION" || "PENDING_NS_DELEGATION" || "PROVISIONING" || "ACTIVE" || "UPDATING" || "DELETING" || "CREATE_FAILED" || "UPDATE_FAILED" || "DELETE_FAILED", // required
 * //   StatusReasonCode: "CERTIFICATE_VALIDATION_TIMEOUT" || "DNS_VALIDATION_TIMEOUT" || "OWNERSHIP_VALIDATION_TIMEOUT" || "NS_DELEGATION_TIMEOUT" || "CAA_RECORD_BLOCKED" || "ALIAS_NOT_FOUND" || "CLOUDFRONT_LIMIT_EXCEEDED" || "CERTIFICATE_ISSUANCE_FAILED" || "CLOUDFRONT_CONFIGURATION_FAILED" || "CLOUDFRONT_UPDATE_FAILED" || "CLOUDFRONT_CLEANUP_FAILED" || "INTERNAL_ERROR",
 * //   StatusMessage: "STRING_VALUE",
 * //   OwnershipVerificationStatus: "PENDING_VERIFICATION" || "VERIFIED" || "FAILED",
 * //   CertificateStatus: "PENDING_VERIFICATION" || "ISSUED" || "FAILED",
 * //   DnsRecords: [ // DnsRecordList // required
 * //     { // DnsRecord
 * //       Type: "CNAME" || "TXT" || "A" || "AAAA" || "NS", // required
 * //       Name: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //       Purpose: "CERTIFICATE_VALIDATION" || "OWNERSHIP_VERIFICATION" || "NAMESERVER_DELEGATION" || "DNS_VALIDATION", // required
 * //     },
 * //   ],
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetDomainAssociationCommandInput - {@link GetDomainAssociationCommandInput}
 * @returns {@link GetDomainAssociationCommandOutput}
 * @see {@link GetDomainAssociationCommandInput} for command's `input` shape.
 * @see {@link GetDomainAssociationCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class GetDomainAssociationCommand extends command<GetDomainAssociationCommandInput, GetDomainAssociationCommandOutput>(
  _ep0,
  _mw0,
  "GetDomainAssociation",
  GetDomainAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDomainAssociationRequest;
      output: GetDomainAssociationResponse;
    };
    sdk: {
      input: GetDomainAssociationCommandInput;
      output: GetDomainAssociationCommandOutput;
    };
  };
}
