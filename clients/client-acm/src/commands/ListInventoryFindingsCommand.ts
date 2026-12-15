// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { ListInventoryFindingsInput, ListInventoryFindingsOutput } from "../models/models_0";
import { ListInventoryFindings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListInventoryFindingsCommand}.
 */
export interface ListInventoryFindingsCommandInput extends ListInventoryFindingsInput {}
/**
 * @public
 *
 * The output of {@link ListInventoryFindingsCommand}.
 */
export interface ListInventoryFindingsCommandOutput extends ListInventoryFindingsOutput, __MetadataBearer {}

/**
 * Lists the open findings for one certificate. Returns one page of findings and the total number of findings.
 *
 * A finding says that a certificate series has a problem you can fix, and how severe it is. A series is the set of
 * certificates that one AWS Certificate Manager (ACM) certificate holds across renewals and reimports. A certificate's
 * findings are the open findings of every series in which it is a current certificate. A rule that passes or does not apply produces no
 * finding, so a certificate with no problems returns an empty list.
 *
 * Findings are sorted by severity, highest first, and then by RuleId in alphabetical order. Ties are broken in a fixed
 * order that is unique to each finding, so paging returns every finding at least once. A finding can change while you
 * page, for example when its severity rises. Then it is returned again, with its new values, at the top of a later
 * page. Its FindingId does not change, so you can replace the copy you already have.
 *
 * To read the next page, repeat the request with the NextToken from the previous response. Keep the same
 * CertificateIdentifier and Severity. A NextToken from a request with a different CertificateIdentifier or Severity
 * returns ValidationException.
 *
 * Every response also reports the certificate's HighestFindingSeverity. It is NOT_EVALUATED until the certificate's
 * findings have been evaluated.
 *
 * The caller must be the organization's management account or its delegated administrator. If the caller's account is
 * not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The
 * message names the unmet condition.
 *
 * The operation returns ResourceNotFoundException in two cases, each with its own message:
 * - The inventory is not configured: no PutInventoryConfiguration call has run.
 * - The inventory has no certificate with the identifier.
 *
 * Do not match on the message to tell the cases apart. GetInventoryConfiguration says whether the inventory is
 * configured.
 *
 * Before the first PutInventoryConfiguration call, only the management account can call it; a delegated administrator
 * receives AccessDeniedException.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, ListInventoryFindingsCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, ListInventoryFindingsCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // ListInventoryFindingsInput
 *   CertificateIdentifier: "STRING_VALUE", // required
 *   Severity: "CRITICAL" || "HIGH" || "MEDIUM" || "LOW" || "INFORMATIONAL",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListInventoryFindingsCommand(input);
 * const response = await client.send(command);
 * // { // ListInventoryFindingsOutput
 * //   Findings: [ // InventoryFindingList // required
 * //     { // InventoryFinding
 * //       FindingId: "STRING_VALUE", // required
 * //       CertificateIdentifier: "STRING_VALUE", // required
 * //       RuleId: "NO_VALID_CERTIFICATE" || "ACM_RENEWAL_OVERDUE" || "EXPIRING_SOON" || "NO_USAGE_EVIDENCE" || "EXPIRED_CERTIFICATE_IN_USE", // required
 * //       Severity: "CRITICAL" || "HIGH" || "MEDIUM" || "LOW" || "INFORMATIONAL", // required
 * //       Scope: { // FindingScope Union: only one key present
 * //         Series: { // SeriesFindingContext
 * //           CertificateArn: "STRING_VALUE", // required
 * //           AccountId: "STRING_VALUE", // required
 * //           Region: "STRING_VALUE", // required
 * //         },
 * //       },
 * //       Reason: "USAGE_NOT_OBSERVABLE" || "EXPIRED_NOT_IN_USE" || "NOT_IN_USE",
 * //       Expected: "STRING_VALUE",
 * //       Actual: "STRING_VALUE",
 * //       Remediation: "STRING_VALUE",
 * //       EvaluatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   HighestFindingSeverity: "CRITICAL" || "HIGH" || "MEDIUM" || "LOW" || "INFORMATIONAL" || "HEALTHY" || "NOT_APPLICABLE" || "NOT_EVALUATED", // required
 * //   NextToken: "STRING_VALUE",
 * //   TotalCount: Number("long"), // required
 * //   TotalCountRelation: "EXACT" || "AT_LEAST", // required
 * // };
 *
 * ```
 *
 * @param ListInventoryFindingsCommandInput - {@link ListInventoryFindingsCommandInput}
 * @returns {@link ListInventoryFindingsCommandOutput}
 * @see {@link ListInventoryFindingsCommandInput} for command's `input` shape.
 * @see {@link ListInventoryFindingsCommandOutput} for command's `response` shape.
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
 * @example List the findings of a certificate
 * ```javascript
 * // ACM has not renewed the exported certificate. The inventory cannot observe where an exported certificate is used.
 * const input = {
 *   CertificateIdentifier: "38fdac0e1a578bcf38ca654a0d2722da2dfe9bc6b77d803ee20218f9025d0883"
 * };
 * const command = new ListInventoryFindingsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Findings: [
 *     {
 *       Actual: "The certificate expires on 2026-12-13 and has not been renewed.",
 *       CertificateIdentifier: "38fdac0e1a578bcf38ca654a0d2722da2dfe9bc6b77d803ee20218f9025d0883",
 *       EvaluatedAt: 1794531574,
 *       Expected: "ACM renews the certificate 45 days before it expires.",
 *       FindingId: "f19cb34e5c046d43568f2d4f8bb233e0ff",
 *       Remediation: "Check the certificate's domain validation and renewal status in ACM and resolve what blocks renewal.",
 *       RuleId: "ACM_RENEWAL_OVERDUE",
 *       Scope: {
 *         Series: {
 *           AccountId: "111122223333",
 *           CertificateArn: "arn:aws:acm:us-west-2:111122223333:certificate/1a2b3c4d-5678-90ab-cdef-EXAMPLE11111",
 *           Region: "us-west-2"
 *         }
 *       },
 *       Severity: "HIGH"
 *     },
 *     {
 *       Actual: "The certificate is exported, so the inventory cannot observe where it is used.",
 *       CertificateIdentifier: "38fdac0e1a578bcf38ca654a0d2722da2dfe9bc6b77d803ee20218f9025d0883",
 *       EvaluatedAt: 1794531574,
 *       Expected: "The certificate is used by at least one resource.",
 *       FindingId: "f1164cd0676ee47e5a4a91b3f91c40c0e0",
 *       Reason: "USAGE_NOT_OBSERVABLE",
 *       Remediation: "The certificate may be used outside ACM-integrated services, for example on an EC2 instance or an on-premises server. Confirm where it is used, and delete it if it is no longer needed.",
 *       RuleId: "NO_USAGE_EVIDENCE",
 *       Scope: {
 *         Series: {
 *           AccountId: "111122223333",
 *           CertificateArn: "arn:aws:acm:us-west-2:111122223333:certificate/1a2b3c4d-5678-90ab-cdef-EXAMPLE11111",
 *           Region: "us-west-2"
 *         }
 *       },
 *       Severity: "LOW"
 *     }
 *   ],
 *   HighestFindingSeverity: "HIGH",
 *   TotalCount: 2,
 *   TotalCountRelation: "EXACT"
 * }
 * *\/
 * ```
 *
 * @example List the findings of a healthy certificate
 * ```javascript
 * // Every rule that applies to the certificate passes.
 * const input = {
 *   CertificateIdentifier: "5b2d8e1f4a7c0936d2e5f8b1a4c7d0e3f6a9b2c5d8e1f4a7b0c3d6e9f2a5b8c1"
 * };
 * const command = new ListInventoryFindingsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Findings:   [],
 *   HighestFindingSeverity: "HEALTHY",
 *   TotalCount: 0,
 *   TotalCountRelation: "EXACT"
 * }
 * *\/
 * ```
 *
 * @example List the findings of a certificate the inventory has not observed
 * ```javascript
 * // No certificate in the organization's inventory has this identifier.
 * const input = {
 *   CertificateIdentifier: "9c1e4b7a2d5f8036e9b2c5f8a1d4e7b0c3f6a9d2e5b8c1f4a7d0e3b6c9f2a5d8"
 * };
 * const command = new ListInventoryFindingsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @example Continue with a token from another severity
 * ```javascript
 * // The NextToken came from a request for HIGH findings, and this request asks for CRITICAL findings.
 * const input = {
 *   CertificateIdentifier: "38fdac0e1a578bcf38ca654a0d2722da2dfe9bc6b77d803ee20218f9025d0883",
 *   NextToken: "AAEXAMPLENextTokenFindings1111",
 *   Severity: "CRITICAL"
 * };
 * const command = new ListInventoryFindingsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class ListInventoryFindingsCommand extends command<ListInventoryFindingsCommandInput, ListInventoryFindingsCommandOutput>(
  _ep2,
  _mw0,
  "ListInventoryFindings",
  ListInventoryFindings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListInventoryFindingsInput;
      output: ListInventoryFindingsOutput;
    };
    sdk: {
      input: ListInventoryFindingsCommandInput;
      output: ListInventoryFindingsCommandOutput;
    };
  };
}
