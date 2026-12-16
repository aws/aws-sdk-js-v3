// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDnsSetupUrlRequest, CreateDnsSetupUrlResponse } from "../models/models_0";
import { CreateDnsSetupUrl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDnsSetupUrlCommand}.
 */
export interface CreateDnsSetupUrlCommandInput extends CreateDnsSetupUrlRequest {}
/**
 * @public
 *
 * The output of {@link CreateDnsSetupUrlCommand}.
 */
export interface CreateDnsSetupUrlCommandOutput extends CreateDnsSetupUrlResponse, __MetadataBearer {}

/**
 * Returns a DNS setup URL that you open at the DNS provider of a domain identity to review and approve the DNS records that Amazon SES
 * recommends. Amazon SES doesn't write any DNS records itself. Your DNS provider publishes them only after you approve them there.
 *
 * To choose which record sets to request, supply the matching block in the request. You can request the following record sets:
 *
 * - `Dkim` – Easy DKIM.
 * - `MailFrom` – A custom MAIL FROM domain.
 * - `Dmarc` – Domain-based Message Authentication, Reporting, and Conformance (DMARC).
 * - `Tracking` – Open and click tracking.
 * - `Bimi` – Brand Indicators for Message Identification (BIMI).
 *
 * You must supply at least one of these blocks. If you don't, the request returns a `BadRequestException`.
 *
 * For each record set that you request, the `SetupRecords` field in the response reports whether that set was `INCLUDED` in the URL or
 * `SKIPPED`. When a set is skipped, the field also reports the reason.
 *
 * Amazon SES skips a record set for one of the following reasons:
 *
 * - The records already exist, and Amazon SES keeps them.
 * - The records would conflict with records that Amazon SES manages, or Amazon SES can't resolve the DNS name.
 * - The identity has nothing to publish for the set.
 * - The identity doesn't use Easy DKIM for signing.
 *
 * The response includes `SetupUrl` only when at least one requested record set is `INCLUDED`. When no record set is included, the
 * response omits `SetupUrl` and reports the outcome for each requested set. For manual setup, get the DKIM tokens and MAIL FROM domain
 * from `GetEmailIdentity`.
 *
 * The `EmailIdentity` that you specify must be a domain identity in your account. If you specify an email address identity, the request
 * returns a `BadRequestException`. If the domain identity doesn't exist in your account, the request returns a `NotFoundException`.
 *
 * If the domain's DNS provider doesn't support automatic setup, the request returns a `DnsSetupNotSupportedException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SESv2Client, CreateDnsSetupUrlCommand } from "@aws-sdk/client-sesv2"; // ES Modules import
 * // const { SESv2Client, CreateDnsSetupUrlCommand } = require("@aws-sdk/client-sesv2"); // CommonJS import
 * // import type { SESv2ClientConfig } from "@aws-sdk/client-sesv2";
 * const config = {}; // type is SESv2ClientConfig
 * const client = new SESv2Client(config);
 * const input = { // CreateDnsSetupUrlRequest
 *   EmailIdentity: "STRING_VALUE", // required
 *   Dkim: {},
 *   MailFrom: {},
 *   Dmarc: {},
 *   Tracking: { // DnsSetupTracking
 *     SubdomainPrefix: "STRING_VALUE", // required
 *   },
 *   Bimi: { // DnsSetupBimi
 *     LogoUrl: "STRING_VALUE", // required
 *     CertificateUrl: "STRING_VALUE",
 *   },
 * };
 * const command = new CreateDnsSetupUrlCommand(input);
 * const response = await client.send(command);
 * // { // CreateDnsSetupUrlResponse
 * //   SetupUrl: "STRING_VALUE",
 * //   SetupRecords: { // DnsSetupRecords
 * //     Dkim: { // DnsSetupRecordsResult
 * //       Outcome: "INCLUDED" || "SKIPPED", // required
 * //       Reason: "EXISTING_RECORD" || "CONFLICT" || "NOT_CONFIGURED" || "EXTERNAL_KEY",
 * //     },
 * //     MailFrom: {
 * //       Outcome: "INCLUDED" || "SKIPPED", // required
 * //       Reason: "EXISTING_RECORD" || "CONFLICT" || "NOT_CONFIGURED" || "EXTERNAL_KEY",
 * //     },
 * //     Dmarc: {
 * //       Outcome: "INCLUDED" || "SKIPPED", // required
 * //       Reason: "EXISTING_RECORD" || "CONFLICT" || "NOT_CONFIGURED" || "EXTERNAL_KEY",
 * //     },
 * //     Tracking: {
 * //       Outcome: "INCLUDED" || "SKIPPED", // required
 * //       Reason: "EXISTING_RECORD" || "CONFLICT" || "NOT_CONFIGURED" || "EXTERNAL_KEY",
 * //     },
 * //     Bimi: {
 * //       Outcome: "INCLUDED" || "SKIPPED", // required
 * //       Reason: "EXISTING_RECORD" || "CONFLICT" || "NOT_CONFIGURED" || "EXTERNAL_KEY",
 * //     },
 * //   },
 * //   DnsProvider: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateDnsSetupUrlCommandInput - {@link CreateDnsSetupUrlCommandInput}
 * @returns {@link CreateDnsSetupUrlCommandOutput}
 * @see {@link CreateDnsSetupUrlCommandInput} for command's `input` shape.
 * @see {@link CreateDnsSetupUrlCommandOutput} for command's `response` shape.
 * @see {@link SESv2ClientResolvedConfig | config} for SESv2Client's `config` shape.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
 *
 * @throws {@link DnsSetupNotSupportedException} (client fault)
 *
 * The DNS provider of the domain doesn't support automatic setup. This can happen because Amazon SES couldn't identify a provider that
 * offers automatic setup for the domain, or the provider it found isn't one Amazon SES supports.
 *
 * @throws {@link InternalServiceErrorException} (server fault)
 *
 * The request couldn't be processed because an error occurred with the Amazon SES API v2.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * The resource you attempted to access doesn't exist.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * Too many requests have been made to the operation.
 *
 * @throws {@link SESv2ServiceException}
 *
 * Base exception class for all service exceptions from SESv2 service.
 *
 * @public
 */
export class CreateDnsSetupUrlCommand extends command<CreateDnsSetupUrlCommandInput, CreateDnsSetupUrlCommandOutput>(
  _ep0,
  _mw0,
  "CreateDnsSetupUrl",
  CreateDnsSetupUrl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDnsSetupUrlRequest;
      output: CreateDnsSetupUrlResponse;
    };
    sdk: {
      input: CreateDnsSetupUrlCommandInput;
      output: CreateDnsSetupUrlCommandOutput;
    };
  };
}
