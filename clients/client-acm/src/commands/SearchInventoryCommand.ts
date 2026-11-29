// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { SearchInventoryInput, SearchInventoryOutput } from "../models/models_0";
import { SearchInventory$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SearchInventoryCommand}.
 */
export interface SearchInventoryCommandInput extends SearchInventoryInput {}
/**
 * @public
 *
 * The output of {@link SearchInventoryCommand}.
 */
export interface SearchInventoryCommandOutput extends SearchInventoryOutput, __MetadataBearer {}

/**
 * Searches Certificate inventory for organizations and returns one page of certificates, with the number that match.
 * The certificate inventory is the set of certificates observed in the organization's accounts.
 *
 * Filter combines typed predicates with And, Or, and Not. Omit it to search every certificate. These limits apply:
 * - An And or Or list holds 1 to 15 statements.
 * - Statements nest at most 3 levels deep. Filter itself is level 1, and each statement inside an And, Or, or Not is
 *   one level deeper. For example, an And of Not statements that each hold a predicate is 3 levels deep.
 * - A filter holds at most 20 predicates in total.
 *
 * Results are sorted by NotAfter, latest first, unless SortBy and SortOrder say otherwise. To read the next page,
 * repeat the request with the NextToken from the previous response. Keep the same Filter, SortBy, and SortOrder. A
 * NextToken from a search with a different Filter, SortBy, or SortOrder returns ValidationException.
 *
 * The caller must be the organization's management account or its delegated administrator. If the caller's account is
 * not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The
 * message names the unmet condition. Before the first PutInventoryConfiguration call, the operation returns
 * ResourceNotFoundException. Until then, only the management account can call it; a delegated administrator receives
 * AccessDeniedException.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, SearchInventoryCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, SearchInventoryCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // SearchInventoryInput
 *   Filter: { // InventoryFilterStatement Union: only one key present
 *     And: [ // InventoryFilterStatementList
 *       {//  Union: only one key present
 *         And: [
 *           "<InventoryFilterStatement>",
 *         ],
 *         Or: [
 *           "<InventoryFilterStatement>",
 *         ],
 *         Not: "<InventoryFilterStatement>",
 *         Filter: { // InventoryFilterPredicate Union: only one key present
 *           Identifier: "STRING_VALUE",
 *           MaterialType: "X509_CERTIFICATE",
 *           AccountId: "STRING_VALUE",
 *           Region: "STRING_VALUE",
 *           IssuanceType: "AMAZON_ISSUED" || "PRIVATE_CA_ISSUED" || "IMPORTED" || "EXTERNAL" || "PRIVATE_CA_DIRECT",
 *           KeyAlgorithm: "RSA_1024" || "RSA_2048" || "RSA_3072" || "RSA_4096" || "EC_prime256v1" || "EC_secp384r1" || "EC_secp521r1" || "ED25519" || "ED448" || "OTHER",
 *           UsageStatus: "IN_USE" || "NOT_IN_USE",
 *           Issuer: "STRING_VALUE",
 *           Domain: { // DomainPredicate
 *             Value: "STRING_VALUE", // required
 *             Match: "EQUALS" || "IN_DOMAIN" || "CONTAINS", // required
 *           },
 *           NotAfter: { // InventoryTimeRange
 *             After: new Date("TIMESTAMP"),
 *             Before: new Date("TIMESTAMP"),
 *           },
 *           RelatedResourceType: "ACM_CERTIFICATE" || "PCA_CERTIFICATE" || "PCA_CERTIFICATE_AUTHORITY",
 *           HighestFindingSeverity: "CRITICAL" || "HIGH" || "MEDIUM" || "LOW" || "INFORMATIONAL" || "HEALTHY" || "NOT_APPLICABLE" || "NOT_EVALUATED",
 *           AcmCertificateArn: { // AcmCertificateArnPredicate
 *             Value: "STRING_VALUE", // required
 *             Match: "CURRENT" || "ANY", // required
 *           },
 *           PcaCertificateArn: "STRING_VALUE",
 *           PcaCertificateAuthorityArn: { // PrivateCaCertificateAuthorityArnPredicate
 *             Value: "STRING_VALUE", // required
 *             Relationship: "ISSUED_BY" || "CA_CERTIFICATE", // required
 *           },
 *           IssuerWords: "STRING_VALUE",
 *           SignatureAlgorithm: "STRING_VALUE",
 *         },
 *       },
 *     ],
 *     Or: [
 *       "<InventoryFilterStatement>",
 *     ],
 *     Not: "<InventoryFilterStatement>",
 *     Filter: {//  Union: only one key present
 *       Identifier: "STRING_VALUE",
 *       MaterialType: "X509_CERTIFICATE",
 *       AccountId: "STRING_VALUE",
 *       Region: "STRING_VALUE",
 *       IssuanceType: "AMAZON_ISSUED" || "PRIVATE_CA_ISSUED" || "IMPORTED" || "EXTERNAL" || "PRIVATE_CA_DIRECT",
 *       KeyAlgorithm: "RSA_1024" || "RSA_2048" || "RSA_3072" || "RSA_4096" || "EC_prime256v1" || "EC_secp384r1" || "EC_secp521r1" || "ED25519" || "ED448" || "OTHER",
 *       UsageStatus: "IN_USE" || "NOT_IN_USE",
 *       Issuer: "STRING_VALUE",
 *       Domain: {
 *         Value: "STRING_VALUE", // required
 *         Match: "EQUALS" || "IN_DOMAIN" || "CONTAINS", // required
 *       },
 *       NotAfter: {
 *         After: new Date("TIMESTAMP"),
 *         Before: new Date("TIMESTAMP"),
 *       },
 *       RelatedResourceType: "ACM_CERTIFICATE" || "PCA_CERTIFICATE" || "PCA_CERTIFICATE_AUTHORITY",
 *       HighestFindingSeverity: "CRITICAL" || "HIGH" || "MEDIUM" || "LOW" || "INFORMATIONAL" || "HEALTHY" || "NOT_APPLICABLE" || "NOT_EVALUATED",
 *       AcmCertificateArn: {
 *         Value: "STRING_VALUE", // required
 *         Match: "CURRENT" || "ANY", // required
 *       },
 *       PcaCertificateArn: "STRING_VALUE",
 *       PcaCertificateAuthorityArn: {
 *         Value: "STRING_VALUE", // required
 *         Relationship: "ISSUED_BY" || "CA_CERTIFICATE", // required
 *       },
 *       IssuerWords: "STRING_VALUE",
 *       SignatureAlgorithm: "STRING_VALUE",
 *     },
 *   },
 *   SortBy: "NOT_AFTER" || "NOT_BEFORE" || "USAGE_COUNT" || "SUBJECT" || "HIGHEST_FINDING_SEVERITY",
 *   SortOrder: "ASCENDING" || "DESCENDING",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new SearchInventoryCommand(input);
 * const response = await client.send(command);
 * // { // SearchInventoryOutput
 * //   Certificates: [ // InventoryCertificateList // required
 * //     { // InventoryCertificate
 * //       Identifier: "STRING_VALUE", // required
 * //       MaterialType: "X509_CERTIFICATE", // required
 * //       Validity: { // ValidityWindow
 * //         NotBefore: new Date("TIMESTAMP"), // required
 * //         NotAfter: new Date("TIMESTAMP"), // required
 * //       },
 * //       Identity: { // InventoryCertificateIdentity
 * //         Subject: "STRING_VALUE",
 * //         Identifiers: [ // IdentityIdentifierList // required
 * //           "STRING_VALUE",
 * //         ],
 * //         HasAdditionalIdentifiers: true || false,
 * //       },
 * //       UsageCount: Number("long"), // required
 * //       FindingCounts: { // FindingCounts
 * //         Critical: Number("long"), // required
 * //         High: Number("long"), // required
 * //         Medium: Number("long"), // required
 * //         Low: Number("long"), // required
 * //         Informational: Number("long"), // required
 * //       },
 * //       X509Details: { // InventoryX509Details
 * //         Issuer: "STRING_VALUE", // required
 * //         SerialNumber: "STRING_VALUE", // required
 * //         NotBefore: new Date("TIMESTAMP"), // required
 * //         NotAfter: new Date("TIMESTAMP"), // required
 * //         SubjectAlternativeNames: [ // SubjectAlternativeNameList // required
 * //           "STRING_VALUE",
 * //         ],
 * //         KeyAlgorithm: "RSA_1024" || "RSA_2048" || "RSA_3072" || "RSA_4096" || "EC_prime256v1" || "EC_secp384r1" || "EC_secp521r1" || "ED25519" || "ED448" || "OTHER", // required
 * //         IssuanceType: "AMAZON_ISSUED" || "PRIVATE_CA_ISSUED" || "IMPORTED" || "EXTERNAL" || "PRIVATE_CA_DIRECT", // required
 * //         SignatureAlgorithm: "STRING_VALUE",
 * //         KeySizeBits: Number("int"),
 * //       },
 * //       HighestFindingSeverity: "CRITICAL" || "HIGH" || "MEDIUM" || "LOW" || "INFORMATIONAL" || "HEALTHY" || "NOT_APPLICABLE" || "NOT_EVALUATED",
 * //       RelatedResourceCount: Number("long"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * //   TotalCount: Number("long"), // required
 * //   TotalCountRelation: "EXACT" || "AT_LEAST", // required
 * // };
 *
 * ```
 *
 * @param SearchInventoryCommandInput - {@link SearchInventoryCommandInput}
 * @returns {@link SearchInventoryCommandOutput}
 * @see {@link SearchInventoryCommandInput} for command's `input` shape.
 * @see {@link SearchInventoryCommandOutput} for command's `response` shape.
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
 * @example Find certificates for a domain that expire soon
 * ```javascript
 * // Certificates for example.com and its subdomains that expire before December 1, 2026. Results are soonest first, one per page.
 * const input = {
 *   Filter: {
 *     And: [
 *       {
 *         Filter: {
 *           Domain: {
 *             Match: "IN_DOMAIN",
 *             Value: "example.com"
 *           }
 *         }
 *       },
 *       {
 *         Filter: {
 *           NotAfter: {
 *             Before: 1796083200
 *           }
 *         }
 *       }
 *     ]
 *   },
 *   MaxResults: 1,
 *   SortBy: "NOT_AFTER",
 *   SortOrder: "ASCENDING"
 * };
 * const command = new SearchInventoryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Certificates: [
 *     {
 *       FindingCounts: {
 *         Critical: 0,
 *         High: 1,
 *         Informational: 0,
 *         Low: 0,
 *         Medium: 0
 *       },
 *       HighestFindingSeverity: "HIGH",
 *       Identifier: "3f8a2c1d9b7e6f504a3c2b1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e91",
 *       Identity: {
 *         HasAdditionalIdentifiers: false,
 *         Identifiers: [
 *           "www.example.com",
 *           "example.com"
 *         ],
 *         Subject: "CN=www.example.com"
 *       },
 *       MaterialType: "X509_CERTIFICATE",
 *       RelatedResourceCount: 1,
 *       UsageCount: 2,
 *       Validity: {
 *         NotAfter: 1795132799,
 *         NotBefore: 1763596800
 *       },
 *       X509Details: {
 *         IssuanceType: "AMAZON_ISSUED",
 *         Issuer: "CN=Amazon RSA 2048 M03,O=Amazon,C=US",
 *         KeyAlgorithm: "RSA_2048",
 *         KeySizeBits: 2048,
 *         NotAfter: 1795132799,
 *         NotBefore: 1763596800,
 *         SerialNumber: "0a1b2c3d4e5f60718293a4b5c6d7e8f9",
 *         SignatureAlgorithm: "SHA256WITHRSA",
 *         SubjectAlternativeNames: [
 *           "www.example.com",
 *           "example.com"
 *         ]
 *       }
 *     }
 *   ],
 *   NextToken: "AAEXAMPLENextTokenSearch111111",
 *   TotalCount: 14,
 *   TotalCountRelation: "EXACT"
 * }
 * *\/
 * ```
 *
 * @example Search before inventory is set up
 * ```javascript
 * // The organization has never called PutInventoryConfiguration.
 * const input = { /* empty *\/ };
 * const command = new SearchInventoryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class SearchInventoryCommand extends command<SearchInventoryCommandInput, SearchInventoryCommandOutput>(
  _ep2,
  _mw0,
  "SearchInventory",
  SearchInventory$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SearchInventoryInput;
      output: SearchInventoryOutput;
    };
    sdk: {
      input: SearchInventoryCommandInput;
      output: SearchInventoryCommandOutput;
    };
  };
}
