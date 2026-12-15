// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { ListInventoryRelatedResourcesInput, ListInventoryRelatedResourcesOutput } from "../models/models_0";
import { ListInventoryRelatedResources$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListInventoryRelatedResourcesCommand}.
 */
export interface ListInventoryRelatedResourcesCommandInput extends ListInventoryRelatedResourcesInput {}
/**
 * @public
 *
 * The output of {@link ListInventoryRelatedResourcesCommand}.
 */
export interface ListInventoryRelatedResourcesCommandOutput extends ListInventoryRelatedResourcesOutput, __MetadataBearer {}

/**
 * Lists the resources that one certificate maps to: AWS Certificate Manager certificates, AWS Private Certificate
 * Authority (AWS Private CA) certificates, and AWS Private CA certificate authorities. Returns one page of related
 * resources and the total number of related resources.
 *
 * Related resources are sorted by ResourceArn, in ascending order. To read the next page, repeat the request with the
 * NextToken from the previous response and the same CertificateIdentifier. A NextToken from a request for a different
 * certificate returns ValidationException.
 *
 * The caller must be the organization's management account or its delegated administrator. If the caller's account is
 * not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The
 * message names the unmet condition.
 *
 * The operation returns ResourceNotFoundException before the first PutInventoryConfiguration call. Until then, only
 * the management account can call it; a delegated administrator receives AccessDeniedException. It also returns
 * ResourceNotFoundException when the inventory has no certificate with the identifier.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, ListInventoryRelatedResourcesCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, ListInventoryRelatedResourcesCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // ListInventoryRelatedResourcesInput
 *   CertificateIdentifier: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListInventoryRelatedResourcesCommand(input);
 * const response = await client.send(command);
 * // { // ListInventoryRelatedResourcesOutput
 * //   RelatedResources: [ // InventoryRelatedResourceList // required
 * //     { // InventoryRelatedResource
 * //       ResourceType: "ACM_CERTIFICATE" || "PCA_CERTIFICATE" || "PCA_CERTIFICATE_AUTHORITY", // required
 * //       ResourceArn: "STRING_VALUE", // required
 * //       IssuanceType: "AMAZON_ISSUED" || "PRIVATE_CA_ISSUED" || "IMPORTED" || "EXTERNAL" || "PRIVATE_CA_DIRECT",
 * //       AssociationStatus: "CURRENT" || "REPLACED",
 * //       Metadata: { // InventoryRelatedResourceMetadata Union: only one key present
 * //         AcmCertificate: { // AcmMetadataCertificate
 * //           UpdatedAt: new Date("TIMESTAMP"), // required
 * //           DomainName: "STRING_VALUE",
 * //           Serial: "STRING_VALUE",
 * //           NotAfter: new Date("TIMESTAMP"),
 * //           Status: "PENDING_VALIDATION" || "ISSUED" || "INACTIVE" || "EXPIRED" || "VALIDATION_TIMED_OUT" || "REVOKED" || "FAILED",
 * //           Type: "IMPORTED" || "AMAZON_ISSUED" || "PRIVATE",
 * //           InUseByCount: Number("long"),
 * //           RenewalEligibility: "ELIGIBLE" || "INELIGIBLE",
 * //           RenewalSummary: { // AcmRenewalSummary
 * //             RenewalStatus: "PENDING_AUTO_RENEWAL" || "PENDING_VALIDATION" || "SUCCESS" || "FAILED", // required
 * //             RenewalStatusReason: "NO_AVAILABLE_CONTACTS" || "ADDITIONAL_VERIFICATION_REQUIRED" || "DOMAIN_NOT_ALLOWED" || "INVALID_PUBLIC_DOMAIN" || "DOMAIN_VALIDATION_DENIED" || "CAA_ERROR" || "PCA_LIMIT_EXCEEDED" || "PCA_INVALID_ARN" || "PCA_INVALID_STATE" || "PCA_REQUEST_FAILED" || "PCA_NAME_CONSTRAINTS_VALIDATION" || "PCA_RESOURCE_NOT_FOUND" || "PCA_INVALID_ARGS" || "PCA_INVALID_DURATION" || "PCA_ACCESS_DENIED" || "SLR_NOT_FOUND" || "OTHER",
 * //             UpdatedAt: new Date("TIMESTAMP"), // required
 * //           },
 * //           Options: { // AcmMetadataCertificateOptions
 * //             Export: "ENABLED" || "DISABLED",
 * //             ValidationMethod: "EMAIL" || "DNS" || "HTTP",
 * //           },
 * //           UpdateSummary: { // AcmUpdateSummary
 * //             Status: "PENDING_DOMAIN_VALIDATION" || "SUCCESS" || "FAILED",
 * //             Type: "DOMAIN_VALIDATION_METHOD",
 * //             RequestedAt: new Date("TIMESTAMP"),
 * //             UpdatedAt: new Date("TIMESTAMP"),
 * //           },
 * //           CertificateKeyPairOrigin: "AWS_MANAGED" || "ACME" || "CUSTOMER_PROVIDED",
 * //           ManagedBy: "CLOUDFRONT",
 * //           CreatedAt: new Date("TIMESTAMP"),
 * //           IssuedAt: new Date("TIMESTAMP"),
 * //           ImportedAt: new Date("TIMESTAMP"),
 * //           RevokedAt: new Date("TIMESTAMP"),
 * //           RevocationReason: "UNSPECIFIED" || "KEY_COMPROMISE" || "CA_COMPROMISE" || "AFFILIATION_CHANGED" || "SUPERCEDED" || "SUPERSEDED" || "CESSATION_OF_OPERATION" || "CERTIFICATE_HOLD" || "REMOVE_FROM_CRL" || "PRIVILEGE_WITHDRAWN" || "A_A_COMPROMISE",
 * //           CertificateAuthorityArn: "STRING_VALUE",
 * //           AcmeEndpointArn: "STRING_VALUE",
 * //           AcmeAccountId: "STRING_VALUE",
 * //         },
 * //         PcaCertificateAuthority: { // PrivateCaMetadataCertificateAuthority
 * //           UpdatedAt: new Date("TIMESTAMP"), // required
 * //           Status: "CREATING" || "PENDING_CERTIFICATE" || "ACTIVE" || "DELETED" || "DISABLED" || "EXPIRED" || "FAILED",
 * //           Type: "ROOT" || "SUBORDINATE",
 * //           UsageMode: "GENERAL_PURPOSE" || "SHORT_LIVED_CERTIFICATE",
 * //           KeyStorageSecurityStandard: "FIPS_140_2_LEVEL_2_OR_HIGHER" || "FIPS_140_2_LEVEL_3_OR_HIGHER" || "CCPC_LEVEL_1_OR_HIGHER",
 * //           Serial: "STRING_VALUE",
 * //           NotBefore: new Date("TIMESTAMP"),
 * //           NotAfter: new Date("TIMESTAMP"),
 * //           CreatedAt: new Date("TIMESTAMP"),
 * //           LastStateChangeAt: new Date("TIMESTAMP"),
 * //           RestorableUntil: new Date("TIMESTAMP"),
 * //         },
 * //       },
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * //   TotalCount: Number("long"), // required
 * //   TotalCountRelation: "EXACT" || "AT_LEAST", // required
 * // };
 *
 * ```
 *
 * @param ListInventoryRelatedResourcesCommandInput - {@link ListInventoryRelatedResourcesCommandInput}
 * @returns {@link ListInventoryRelatedResourcesCommandOutput}
 * @see {@link ListInventoryRelatedResourcesCommandInput} for command's `input` shape.
 * @see {@link ListInventoryRelatedResourcesCommandOutput} for command's `response` shape.
 * @see {@link ACMClientResolvedConfig | config} for ACMClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have access required to perform this action.</p>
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
 * @example List the resources a certificate maps to
 * ```javascript
 * // The certificate is the one an ACM certificate holds now. The inventory last read the ACM certificate on November 2, 2026.
 * const input = {
 *   CertificateIdentifier: "3f8a2c1d9b7e6f504a3c2b1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e91"
 * };
 * const command = new ListInventoryRelatedResourcesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   RelatedResources: [
 *     {
 *       AssociationStatus: "CURRENT",
 *       IssuanceType: "AMAZON_ISSUED",
 *       Metadata: {
 *         AcmCertificate: {
 *           CertificateKeyPairOrigin: "AWS_MANAGED",
 *           CreatedAt: 1763576400,
 *           DomainName: "www.example.com",
 *           InUseByCount: 1,
 *           IssuedAt: 1763597100,
 *           NotAfter: 1795132799,
 *           Options: {
 *             Export: "DISABLED",
 *             ValidationMethod: "DNS"
 *           },
 *           RenewalEligibility: "ELIGIBLE",
 *           Serial: "0a:1b:2c:3d:4e:5f:60:71:82:93:a4:b5:c6:d7:e8:f9",
 *           Status: "ISSUED",
 *           Type: "AMAZON_ISSUED",
 *           UpdatedAt: 1793628000
 *         }
 *       },
 *       ResourceArn: "arn:aws:acm:us-west-2:111122223333:certificate/1a2b3c4d-5678-90ab-cdef-EXAMPLE11111",
 *       ResourceType: "ACM_CERTIFICATE"
 *     }
 *   ],
 *   TotalCount: 1,
 *   TotalCountRelation: "EXACT"
 * }
 * *\/
 * ```
 *
 * @example Continue with a token from another certificate
 * ```javascript
 * // The NextToken came from a request for a different certificate.
 * const input = {
 *   CertificateIdentifier: "3f8a2c1d9b7e6f504a3c2b1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e91",
 *   NextToken: "AAEXAMPLENextTokenRelated11111"
 * };
 * const command = new ListInventoryRelatedResourcesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class ListInventoryRelatedResourcesCommand extends command<ListInventoryRelatedResourcesCommandInput, ListInventoryRelatedResourcesCommandOutput>(
  _ep2,
  _mw0,
  "ListInventoryRelatedResources",
  ListInventoryRelatedResources$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListInventoryRelatedResourcesInput;
      output: ListInventoryRelatedResourcesOutput;
    };
    sdk: {
      input: ListInventoryRelatedResourcesCommandInput;
      output: ListInventoryRelatedResourcesCommandOutput;
    };
  };
}
