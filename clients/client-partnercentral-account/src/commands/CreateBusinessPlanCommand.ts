// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateBusinessPlanRequest, CreateBusinessPlanResponse } from "../models/models_0";
import { CreateBusinessPlan$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateBusinessPlanCommand}.
 */
export interface CreateBusinessPlanCommandInput extends CreateBusinessPlanRequest {}
/**
 * @public
 *
 * The output of {@link CreateBusinessPlanCommand}.
 */
export interface CreateBusinessPlanCommandOutput extends CreateBusinessPlanResponse, __MetadataBearer {}

/**
 * <p>Creates a business plan in <code>DRAFT</code> status. The UTC calendar year of <code>EndedAt</code> is the plan year, and it must be the current year or the next year. Plan names must be unique in your account for each catalog. If you don't provide an <code>AnalysisDocument</code>, the plan starts with a narrative template.</p> <p>The <i>Rate of business plans per account per year</i> quota limits how many business plans you can create each year. For more information, see <a href="https://docs.aws.amazon.com/partner-central/latest/developer-guide/account-quotas.html">Quotas for the AWS Partner Central Account API</a>. For more information about business plans, see <a href="https://docs.aws.amazon.com/partner-central/latest/developer-guide/working-with-business-plans-api.html">Working with business plans</a> in the <i>AWS Partner Central Developer Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, CreateBusinessPlanCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, CreateBusinessPlanCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // CreateBusinessPlanRequest
 *   Catalog: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 *   Name: "STRING_VALUE", // required
 *   EndedAt: new Date("TIMESTAMP"),
 *   Location: "GLOBAL" || "ASIA_PACIFIC_AND_JAPAN" || "EUROPE_MIDDLE_EAST_AND_AFRICA" || "GREATER_CHINA" || "LATIN_AMERICA" || "NORTH_AMERICA" || "AUSTRALIA_AND_NEW_ZEALAND" || "BRAZIL_SUB_REGION" || "CANADA_SUB_REGION" || "CHINA_MAINLAND_AND_HONG_KONG" || "EUROPE_CENTRAL" || "EUROPE_NORTH" || "EUROPE_SOUTH" || "FRANCE_SUB_REGION" || "GERMANY_SUB_REGION" || "INDIA_SUB_REGION" || "ISRAEL_SUB_REGION" || "JAPAN_SUB_REGION" || "KOREA_SUB_REGION" || "MEXICO_SUB_REGION" || "MIDDLE_EAST_NORTH_AFRICA_AND_TURKEY" || "NORTHERN_LATIN_AMERICA" || "SOUTHEAST_ASIA" || "SOUTHERN_LATIN_AMERICA" || "SUB_SAHARAN_AFRICA" || "TAIWAN_SUB_REGION" || "UNITED_KINGDOM_AND_IRELAND" || "UNITED_STATES_SUB_REGION" || "AD" || "AE" || "AF" || "AG" || "AI" || "AL" || "AM" || "AO" || "AQ" || "AR" || "AS" || "AT" || "AU" || "AW" || "AX" || "AZ" || "BA" || "BB" || "BD" || "BE" || "BF" || "BG" || "BH" || "BI" || "BJ" || "BL" || "BM" || "BN" || "BO" || "BQ" || "BR" || "BS" || "BT" || "BV" || "BW" || "BY" || "BZ" || "CA" || "CD" || "CF" || "CG" || "CH" || "CI" || "CL" || "CM" || "CN" || "CO" || "CR" || "CU" || "CV" || "CW" || "CY" || "CZ" || "DE" || "DJ" || "DK" || "DM" || "DO" || "DZ" || "EC" || "EE" || "EG" || "EH" || "ER" || "ES" || "ET" || "FI" || "FJ" || "FK" || "FM" || "FO" || "FR" || "GA" || "GB" || "GD" || "GE" || "GF" || "GG" || "GH" || "GI" || "GL" || "GM" || "GN" || "GP" || "GQ" || "GR" || "GS" || "GT" || "GU" || "GW" || "GY" || "HK" || "HN" || "HR" || "HT" || "HU" || "ID" || "IE" || "IL" || "IM" || "IN" || "IO" || "IQ" || "IR" || "IS" || "IT" || "JE" || "JM" || "JO" || "JP" || "KE" || "KG" || "KH" || "KI" || "KM" || "KN" || "KR" || "KW" || "KY" || "KZ" || "LA" || "LB" || "LC" || "LI" || "LK" || "LR" || "LS" || "LT" || "LU" || "LV" || "LY" || "MA" || "MC" || "MD" || "ME" || "MF" || "MG" || "MH" || "MK" || "ML" || "MM" || "MN" || "MO" || "MP" || "MQ" || "MR" || "MS" || "MT" || "MU" || "MV" || "MW" || "MX" || "MY" || "MZ" || "NA" || "NC" || "NE" || "NF" || "NG" || "NI" || "NL" || "NO" || "NP" || "NR" || "NU" || "NZ" || "OM" || "PA" || "PE" || "PF" || "PG" || "PH" || "PK" || "PL" || "PM" || "PN" || "PR" || "PS" || "PT" || "PW" || "PY" || "QA" || "RE" || "RO" || "RS" || "RU" || "RW" || "SA" || "SB" || "SC" || "SD" || "SE" || "SG" || "SH" || "SI" || "SK" || "SL" || "SM" || "SN" || "SO" || "SR" || "SS" || "ST" || "SV" || "SX" || "SY" || "SZ" || "TC" || "TD" || "TF" || "TG" || "TH" || "TJ" || "TK" || "TL" || "TM" || "TN" || "TO" || "TR" || "TT" || "TV" || "TW" || "TZ" || "UA" || "UG" || "UM" || "US" || "UY" || "UZ" || "VA" || "VC" || "VE" || "VG" || "VI" || "VN" || "VU" || "WF" || "XK" || "YE" || "YT" || "ZA" || "ZM" || "ZW", // required
 *   AnalysisDocument: "STRING_VALUE",
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new CreateBusinessPlanCommand(input);
 * const response = await client.send(command);
 * // { // CreateBusinessPlanResponse
 * //   Id: "STRING_VALUE", // required
 * //   Arn: "STRING_VALUE", // required
 * //   Catalog: "STRING_VALUE", // required
 * //   Name: "STRING_VALUE", // required
 * //   EndedAt: new Date("TIMESTAMP"), // required
 * //   Location: "GLOBAL" || "ASIA_PACIFIC_AND_JAPAN" || "EUROPE_MIDDLE_EAST_AND_AFRICA" || "GREATER_CHINA" || "LATIN_AMERICA" || "NORTH_AMERICA" || "AUSTRALIA_AND_NEW_ZEALAND" || "BRAZIL_SUB_REGION" || "CANADA_SUB_REGION" || "CHINA_MAINLAND_AND_HONG_KONG" || "EUROPE_CENTRAL" || "EUROPE_NORTH" || "EUROPE_SOUTH" || "FRANCE_SUB_REGION" || "GERMANY_SUB_REGION" || "INDIA_SUB_REGION" || "ISRAEL_SUB_REGION" || "JAPAN_SUB_REGION" || "KOREA_SUB_REGION" || "MEXICO_SUB_REGION" || "MIDDLE_EAST_NORTH_AFRICA_AND_TURKEY" || "NORTHERN_LATIN_AMERICA" || "SOUTHEAST_ASIA" || "SOUTHERN_LATIN_AMERICA" || "SUB_SAHARAN_AFRICA" || "TAIWAN_SUB_REGION" || "UNITED_KINGDOM_AND_IRELAND" || "UNITED_STATES_SUB_REGION" || "AD" || "AE" || "AF" || "AG" || "AI" || "AL" || "AM" || "AO" || "AQ" || "AR" || "AS" || "AT" || "AU" || "AW" || "AX" || "AZ" || "BA" || "BB" || "BD" || "BE" || "BF" || "BG" || "BH" || "BI" || "BJ" || "BL" || "BM" || "BN" || "BO" || "BQ" || "BR" || "BS" || "BT" || "BV" || "BW" || "BY" || "BZ" || "CA" || "CD" || "CF" || "CG" || "CH" || "CI" || "CL" || "CM" || "CN" || "CO" || "CR" || "CU" || "CV" || "CW" || "CY" || "CZ" || "DE" || "DJ" || "DK" || "DM" || "DO" || "DZ" || "EC" || "EE" || "EG" || "EH" || "ER" || "ES" || "ET" || "FI" || "FJ" || "FK" || "FM" || "FO" || "FR" || "GA" || "GB" || "GD" || "GE" || "GF" || "GG" || "GH" || "GI" || "GL" || "GM" || "GN" || "GP" || "GQ" || "GR" || "GS" || "GT" || "GU" || "GW" || "GY" || "HK" || "HN" || "HR" || "HT" || "HU" || "ID" || "IE" || "IL" || "IM" || "IN" || "IO" || "IQ" || "IR" || "IS" || "IT" || "JE" || "JM" || "JO" || "JP" || "KE" || "KG" || "KH" || "KI" || "KM" || "KN" || "KR" || "KW" || "KY" || "KZ" || "LA" || "LB" || "LC" || "LI" || "LK" || "LR" || "LS" || "LT" || "LU" || "LV" || "LY" || "MA" || "MC" || "MD" || "ME" || "MF" || "MG" || "MH" || "MK" || "ML" || "MM" || "MN" || "MO" || "MP" || "MQ" || "MR" || "MS" || "MT" || "MU" || "MV" || "MW" || "MX" || "MY" || "MZ" || "NA" || "NC" || "NE" || "NF" || "NG" || "NI" || "NL" || "NO" || "NP" || "NR" || "NU" || "NZ" || "OM" || "PA" || "PE" || "PF" || "PG" || "PH" || "PK" || "PL" || "PM" || "PN" || "PR" || "PS" || "PT" || "PW" || "PY" || "QA" || "RE" || "RO" || "RS" || "RU" || "RW" || "SA" || "SB" || "SC" || "SD" || "SE" || "SG" || "SH" || "SI" || "SK" || "SL" || "SM" || "SN" || "SO" || "SR" || "SS" || "ST" || "SV" || "SX" || "SY" || "SZ" || "TC" || "TD" || "TF" || "TG" || "TH" || "TJ" || "TK" || "TL" || "TM" || "TN" || "TO" || "TR" || "TT" || "TV" || "TW" || "TZ" || "UA" || "UG" || "UM" || "US" || "UY" || "UZ" || "VA" || "VC" || "VE" || "VG" || "VI" || "VN" || "VU" || "WF" || "XK" || "YE" || "YT" || "ZA" || "ZM" || "ZW", // required
 * //   AnalysisDocument: "STRING_VALUE", // required
 * //   Status: "DRAFT" || "ACTIVE" || "CANCELED" || "COMPLETED" || "IN_REVIEW", // required
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param CreateBusinessPlanCommandInput - {@link CreateBusinessPlanCommandInput}
 * @returns {@link CreateBusinessPlanCommandOutput}
 * @see {@link CreateBusinessPlanCommandInput} for command's `input` shape.
 * @see {@link CreateBusinessPlanCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request could not be completed due to a conflict with the current state of the resource. This typically occurs when trying to create a resource that already exists or modify a resource that has been changed by another process.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred while processing the request. This is typically a temporary condition and the request may be retried.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request was rejected because it would exceed a service quota or limit. This may occur when trying to create more resources than allowed by the service limits.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled due to too many requests being sent in a short period of time. The client should implement exponential backoff and retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation. One or more input parameters are invalid, missing, or do not meet the required format or constraints.</p>
 *
 * @throws {@link PartnerCentralAccountServiceException}
 * <p>Base exception class for all service exceptions from PartnerCentralAccount service.</p>
 *
 *
 * @example Create a business plan
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   ClientToken: "create-bp-2026-anycompany-growth",
 *   EndedAt: "2026-12-31T00:00:00.000Z",
 *   Location: "US",
 *   Name: "AnyCompany FY2026 Growth Plan",
 *   Tags: [
 *     {
 *       Key: "team",
 *       Value: "partner-growth"
 *     },
 *     {
 *       Key: "fiscal-year",
 *       Value: "2026"
 *     }
 *   ]
 * };
 * const command = new CreateBusinessPlanCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AnalysisDocument: "# Partnership Overview
 *
 * ## Executive Summary
 * ",
 *   Arn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *   Catalog: "AWS",
 *   CreatedAt: "2026-08-19T16:30:00.000Z",
 *   EndedAt: "2026-12-31T00:00:00.000Z",
 *   Id: "bp-7fkq2mxd4hzna",
 *   Location: "US",
 *   Name: "AnyCompany FY2026 Growth Plan",
 *   Status: "DRAFT",
 *   UpdatedAt: "2026-08-19T16:30:00.000Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateBusinessPlanCommand extends command<CreateBusinessPlanCommandInput, CreateBusinessPlanCommandOutput>(
  _ep0,
  _mw0,
  "CreateBusinessPlan",
  CreateBusinessPlan$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateBusinessPlanRequest;
      output: CreateBusinessPlanResponse;
    };
    sdk: {
      input: CreateBusinessPlanCommandInput;
      output: CreateBusinessPlanCommandOutput;
    };
  };
}
