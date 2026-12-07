// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListBusinessPlanItemsRequest, ListBusinessPlanItemsResponse } from "../models/models_0";
import { ListBusinessPlanItems$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListBusinessPlanItemsCommand}.
 */
export interface ListBusinessPlanItemsCommandInput extends ListBusinessPlanItemsRequest {}
/**
 * @public
 *
 * The output of {@link ListBusinessPlanItemsCommand}.
 */
export interface ListBusinessPlanItemsCommandOutput extends ListBusinessPlanItemsResponse, __MetadataBearer {}

/**
 * <p>Lists business plan items, most recently updated first. To list the items of one plan, provide <code>PlanIdentifier</code>. If you don't, the operation lists the items of all your plans in the catalog. If the response includes <code>NextToken</code>, call the operation again with that token to get the next page.</p> <p>The filters match item fields such as <code>Type</code> and <code>Status</code>, not the fields in an item's <code>Detail</code>. Use <code>ParentItemId</code> to list an initiative's activities, <code>ContributionByItemId</code> to list the goals and key performance indicators (KPIs) that an item contributes to, and <code>ContributionToItemId</code> to list the items that contribute to a goal or KPI.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, ListBusinessPlanItemsCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, ListBusinessPlanItemsCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // ListBusinessPlanItemsRequest
 *   Catalog: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   PlanIdentifier: "STRING_VALUE",
 *   Type: "GOAL" || "KPI" || "INITIATIVE" || "ACTIVITY" || "PARTNERSHIP_GOAL" || "STRATEGIC_GOAL",
 *   Status: "NOT_STARTED" || "ON_TRACK" || "AT_RISK" || "DROPPED" || "COMPLETED" || "MISSED" || "NOT_COMPLETE",
 *   Location: "GLOBAL" || "ASIA_PACIFIC_AND_JAPAN" || "EUROPE_MIDDLE_EAST_AND_AFRICA" || "GREATER_CHINA" || "LATIN_AMERICA" || "NORTH_AMERICA" || "AUSTRALIA_AND_NEW_ZEALAND" || "BRAZIL_SUB_REGION" || "CANADA_SUB_REGION" || "CHINA_MAINLAND_AND_HONG_KONG" || "EUROPE_CENTRAL" || "EUROPE_NORTH" || "EUROPE_SOUTH" || "FRANCE_SUB_REGION" || "GERMANY_SUB_REGION" || "INDIA_SUB_REGION" || "ISRAEL_SUB_REGION" || "JAPAN_SUB_REGION" || "KOREA_SUB_REGION" || "MEXICO_SUB_REGION" || "MIDDLE_EAST_NORTH_AFRICA_AND_TURKEY" || "NORTHERN_LATIN_AMERICA" || "SOUTHEAST_ASIA" || "SOUTHERN_LATIN_AMERICA" || "SUB_SAHARAN_AFRICA" || "TAIWAN_SUB_REGION" || "UNITED_KINGDOM_AND_IRELAND" || "UNITED_STATES_SUB_REGION" || "AD" || "AE" || "AF" || "AG" || "AI" || "AL" || "AM" || "AO" || "AQ" || "AR" || "AS" || "AT" || "AU" || "AW" || "AX" || "AZ" || "BA" || "BB" || "BD" || "BE" || "BF" || "BG" || "BH" || "BI" || "BJ" || "BL" || "BM" || "BN" || "BO" || "BQ" || "BR" || "BS" || "BT" || "BV" || "BW" || "BY" || "BZ" || "CA" || "CD" || "CF" || "CG" || "CH" || "CI" || "CL" || "CM" || "CN" || "CO" || "CR" || "CU" || "CV" || "CW" || "CY" || "CZ" || "DE" || "DJ" || "DK" || "DM" || "DO" || "DZ" || "EC" || "EE" || "EG" || "EH" || "ER" || "ES" || "ET" || "FI" || "FJ" || "FK" || "FM" || "FO" || "FR" || "GA" || "GB" || "GD" || "GE" || "GF" || "GG" || "GH" || "GI" || "GL" || "GM" || "GN" || "GP" || "GQ" || "GR" || "GS" || "GT" || "GU" || "GW" || "GY" || "HK" || "HN" || "HR" || "HT" || "HU" || "ID" || "IE" || "IL" || "IM" || "IN" || "IO" || "IQ" || "IR" || "IS" || "IT" || "JE" || "JM" || "JO" || "JP" || "KE" || "KG" || "KH" || "KI" || "KM" || "KN" || "KR" || "KW" || "KY" || "KZ" || "LA" || "LB" || "LC" || "LI" || "LK" || "LR" || "LS" || "LT" || "LU" || "LV" || "LY" || "MA" || "MC" || "MD" || "ME" || "MF" || "MG" || "MH" || "MK" || "ML" || "MM" || "MN" || "MO" || "MP" || "MQ" || "MR" || "MS" || "MT" || "MU" || "MV" || "MW" || "MX" || "MY" || "MZ" || "NA" || "NC" || "NE" || "NF" || "NG" || "NI" || "NL" || "NO" || "NP" || "NR" || "NU" || "NZ" || "OM" || "PA" || "PE" || "PF" || "PG" || "PH" || "PK" || "PL" || "PM" || "PN" || "PR" || "PS" || "PT" || "PW" || "PY" || "QA" || "RE" || "RO" || "RS" || "RU" || "RW" || "SA" || "SB" || "SC" || "SD" || "SE" || "SG" || "SH" || "SI" || "SK" || "SL" || "SM" || "SN" || "SO" || "SR" || "SS" || "ST" || "SV" || "SX" || "SY" || "SZ" || "TC" || "TD" || "TF" || "TG" || "TH" || "TJ" || "TK" || "TL" || "TM" || "TN" || "TO" || "TR" || "TT" || "TV" || "TW" || "TZ" || "UA" || "UG" || "UM" || "US" || "UY" || "UZ" || "VA" || "VC" || "VE" || "VG" || "VI" || "VN" || "VU" || "WF" || "XK" || "YE" || "YT" || "ZA" || "ZM" || "ZW",
 *   ParentItemId: "STRING_VALUE",
 *   ContributionByItemId: "STRING_VALUE",
 *   ContributionToItemId: "STRING_VALUE",
 * };
 * const command = new ListBusinessPlanItemsCommand(input);
 * const response = await client.send(command);
 * // { // ListBusinessPlanItemsResponse
 * //   BusinessPlanItemSummaryList: [ // BusinessPlanItemSummaryList // required
 * //     { // BusinessPlanItemSummary
 * //       PlanItemId: "STRING_VALUE", // required
 * //       PlanId: "STRING_VALUE", // required
 * //       PlanArn: "STRING_VALUE", // required
 * //       Catalog: "STRING_VALUE", // required
 * //       Type: "GOAL" || "KPI" || "INITIATIVE" || "ACTIVITY" || "PARTNERSHIP_GOAL" || "STRATEGIC_GOAL", // required
 * //       Name: "STRING_VALUE",
 * //       DisplayName: "STRING_VALUE",
 * //       Owner: "STRING_VALUE",
 * //       Status: "NOT_STARTED" || "ON_TRACK" || "AT_RISK" || "DROPPED" || "COMPLETED" || "MISSED" || "NOT_COMPLETE", // required
 * //       Stage: "BUILD" || "MARKET" || "SELL" || "ONBOARD",
 * //       Location: "GLOBAL" || "ASIA_PACIFIC_AND_JAPAN" || "EUROPE_MIDDLE_EAST_AND_AFRICA" || "GREATER_CHINA" || "LATIN_AMERICA" || "NORTH_AMERICA" || "AUSTRALIA_AND_NEW_ZEALAND" || "BRAZIL_SUB_REGION" || "CANADA_SUB_REGION" || "CHINA_MAINLAND_AND_HONG_KONG" || "EUROPE_CENTRAL" || "EUROPE_NORTH" || "EUROPE_SOUTH" || "FRANCE_SUB_REGION" || "GERMANY_SUB_REGION" || "INDIA_SUB_REGION" || "ISRAEL_SUB_REGION" || "JAPAN_SUB_REGION" || "KOREA_SUB_REGION" || "MEXICO_SUB_REGION" || "MIDDLE_EAST_NORTH_AFRICA_AND_TURKEY" || "NORTHERN_LATIN_AMERICA" || "SOUTHEAST_ASIA" || "SOUTHERN_LATIN_AMERICA" || "SUB_SAHARAN_AFRICA" || "TAIWAN_SUB_REGION" || "UNITED_KINGDOM_AND_IRELAND" || "UNITED_STATES_SUB_REGION" || "AD" || "AE" || "AF" || "AG" || "AI" || "AL" || "AM" || "AO" || "AQ" || "AR" || "AS" || "AT" || "AU" || "AW" || "AX" || "AZ" || "BA" || "BB" || "BD" || "BE" || "BF" || "BG" || "BH" || "BI" || "BJ" || "BL" || "BM" || "BN" || "BO" || "BQ" || "BR" || "BS" || "BT" || "BV" || "BW" || "BY" || "BZ" || "CA" || "CD" || "CF" || "CG" || "CH" || "CI" || "CL" || "CM" || "CN" || "CO" || "CR" || "CU" || "CV" || "CW" || "CY" || "CZ" || "DE" || "DJ" || "DK" || "DM" || "DO" || "DZ" || "EC" || "EE" || "EG" || "EH" || "ER" || "ES" || "ET" || "FI" || "FJ" || "FK" || "FM" || "FO" || "FR" || "GA" || "GB" || "GD" || "GE" || "GF" || "GG" || "GH" || "GI" || "GL" || "GM" || "GN" || "GP" || "GQ" || "GR" || "GS" || "GT" || "GU" || "GW" || "GY" || "HK" || "HN" || "HR" || "HT" || "HU" || "ID" || "IE" || "IL" || "IM" || "IN" || "IO" || "IQ" || "IR" || "IS" || "IT" || "JE" || "JM" || "JO" || "JP" || "KE" || "KG" || "KH" || "KI" || "KM" || "KN" || "KR" || "KW" || "KY" || "KZ" || "LA" || "LB" || "LC" || "LI" || "LK" || "LR" || "LS" || "LT" || "LU" || "LV" || "LY" || "MA" || "MC" || "MD" || "ME" || "MF" || "MG" || "MH" || "MK" || "ML" || "MM" || "MN" || "MO" || "MP" || "MQ" || "MR" || "MS" || "MT" || "MU" || "MV" || "MW" || "MX" || "MY" || "MZ" || "NA" || "NC" || "NE" || "NF" || "NG" || "NI" || "NL" || "NO" || "NP" || "NR" || "NU" || "NZ" || "OM" || "PA" || "PE" || "PF" || "PG" || "PH" || "PK" || "PL" || "PM" || "PN" || "PR" || "PS" || "PT" || "PW" || "PY" || "QA" || "RE" || "RO" || "RS" || "RU" || "RW" || "SA" || "SB" || "SC" || "SD" || "SE" || "SG" || "SH" || "SI" || "SK" || "SL" || "SM" || "SN" || "SO" || "SR" || "SS" || "ST" || "SV" || "SX" || "SY" || "SZ" || "TC" || "TD" || "TF" || "TG" || "TH" || "TJ" || "TK" || "TL" || "TM" || "TN" || "TO" || "TR" || "TT" || "TV" || "TW" || "TZ" || "UA" || "UG" || "UM" || "US" || "UY" || "UZ" || "VA" || "VC" || "VE" || "VG" || "VI" || "VN" || "VU" || "WF" || "XK" || "YE" || "YT" || "ZA" || "ZM" || "ZW",
 * //       ParentItemId: "STRING_VALUE",
 * //       UpdatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListBusinessPlanItemsCommandInput - {@link ListBusinessPlanItemsCommandInput}
 * @returns {@link ListBusinessPlanItemsCommandOutput}
 * @see {@link ListBusinessPlanItemsCommandInput} for command's `input` shape.
 * @see {@link ListBusinessPlanItemsCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred while processing the request. This is typically a temporary condition and the request may be retried.</p>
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
 * @example List the on-track items of a business plan
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   MaxResults: 10,
 *   PlanIdentifier: "bp-7fkq2mxd4hzna",
 *   Status: "ON_TRACK"
 * };
 * const command = new ListBusinessPlanItemsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   BusinessPlanItemSummaryList: [
 *     {
 *       Catalog: "AWS",
 *       DisplayName: "NAMER co-sell launch webinar",
 *       Location: "US",
 *       Owner: "Partner Marketing Manager",
 *       ParentItemId: "bpitem-4ac2bhd3ef5gq",
 *       PlanArn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *       PlanId: "bp-7fkq2mxd4hzna",
 *       PlanItemId: "bpitem-6cudeq4fza7bk",
 *       Stage: "MARKET",
 *       Status: "ON_TRACK",
 *       Type: "ACTIVITY",
 *       UpdatedAt: "2026-09-11T09:12:00.000Z"
 *     },
 *     {
 *       Catalog: "AWS",
 *       DisplayName: "AWS Co-Sell Revenue Growth Initiative",
 *       Location: "US",
 *       Owner: "Partner Development Manager",
 *       PlanArn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *       PlanId: "bp-7fkq2mxd4hzna",
 *       PlanItemId: "bpitem-4ac2bhd3ef5gq",
 *       Stage: "SELL",
 *       Status: "ON_TRACK",
 *       Type: "INITIATIVE",
 *       UpdatedAt: "2026-08-27T14:22:00.000Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListBusinessPlanItemsCommand extends command<ListBusinessPlanItemsCommandInput, ListBusinessPlanItemsCommandOutput>(
  _ep0,
  _mw0,
  "ListBusinessPlanItems",
  ListBusinessPlanItems$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListBusinessPlanItemsRequest;
      output: ListBusinessPlanItemsResponse;
    };
    sdk: {
      input: ListBusinessPlanItemsCommandInput;
      output: ListBusinessPlanItemsCommandOutput;
    };
  };
}
