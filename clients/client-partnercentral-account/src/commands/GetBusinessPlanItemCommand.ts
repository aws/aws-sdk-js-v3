// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetBusinessPlanItemRequest, GetBusinessPlanItemResponse } from "../models/models_0";
import { GetBusinessPlanItem$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetBusinessPlanItemCommand}.
 */
export interface GetBusinessPlanItemCommandInput extends GetBusinessPlanItemRequest {}
/**
 * @public
 *
 * The output of {@link GetBusinessPlanItemCommand}.
 */
export interface GetBusinessPlanItemCommandOutput extends GetBusinessPlanItemResponse, __MetadataBearer {}

/**
 * <p>Returns the details of an item in a business plan, including its <code>Detail</code>. You can get the items of a plan in any status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, GetBusinessPlanItemCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, GetBusinessPlanItemCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // GetBusinessPlanItemRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   PlanItemId: "STRING_VALUE", // required
 * };
 * const command = new GetBusinessPlanItemCommand(input);
 * const response = await client.send(command);
 * // { // GetBusinessPlanItemResponse
 * //   PlanId: "STRING_VALUE", // required
 * //   PlanArn: "STRING_VALUE", // required
 * //   PlanItemId: "STRING_VALUE", // required
 * //   Catalog: "STRING_VALUE", // required
 * //   Type: "GOAL" || "KPI" || "INITIATIVE" || "ACTIVITY" || "PARTNERSHIP_GOAL" || "STRATEGIC_GOAL", // required
 * //   Name: "STRING_VALUE",
 * //   Owner: "STRING_VALUE",
 * //   Status: "NOT_STARTED" || "ON_TRACK" || "AT_RISK" || "DROPPED" || "COMPLETED" || "MISSED" || "NOT_COMPLETE", // required
 * //   CompletionStatus: "COMPLETED" || "DID_NOT_MEET",
 * //   Stage: "BUILD" || "MARKET" || "SELL" || "ONBOARD",
 * //   DueAt: new Date("TIMESTAMP"),
 * //   Location: "GLOBAL" || "ASIA_PACIFIC_AND_JAPAN" || "EUROPE_MIDDLE_EAST_AND_AFRICA" || "GREATER_CHINA" || "LATIN_AMERICA" || "NORTH_AMERICA" || "AUSTRALIA_AND_NEW_ZEALAND" || "BRAZIL_SUB_REGION" || "CANADA_SUB_REGION" || "CHINA_MAINLAND_AND_HONG_KONG" || "EUROPE_CENTRAL" || "EUROPE_NORTH" || "EUROPE_SOUTH" || "FRANCE_SUB_REGION" || "GERMANY_SUB_REGION" || "INDIA_SUB_REGION" || "ISRAEL_SUB_REGION" || "JAPAN_SUB_REGION" || "KOREA_SUB_REGION" || "MEXICO_SUB_REGION" || "MIDDLE_EAST_NORTH_AFRICA_AND_TURKEY" || "NORTHERN_LATIN_AMERICA" || "SOUTHEAST_ASIA" || "SOUTHERN_LATIN_AMERICA" || "SUB_SAHARAN_AFRICA" || "TAIWAN_SUB_REGION" || "UNITED_KINGDOM_AND_IRELAND" || "UNITED_STATES_SUB_REGION" || "AD" || "AE" || "AF" || "AG" || "AI" || "AL" || "AM" || "AO" || "AQ" || "AR" || "AS" || "AT" || "AU" || "AW" || "AX" || "AZ" || "BA" || "BB" || "BD" || "BE" || "BF" || "BG" || "BH" || "BI" || "BJ" || "BL" || "BM" || "BN" || "BO" || "BQ" || "BR" || "BS" || "BT" || "BV" || "BW" || "BY" || "BZ" || "CA" || "CD" || "CF" || "CG" || "CH" || "CI" || "CL" || "CM" || "CN" || "CO" || "CR" || "CU" || "CV" || "CW" || "CY" || "CZ" || "DE" || "DJ" || "DK" || "DM" || "DO" || "DZ" || "EC" || "EE" || "EG" || "EH" || "ER" || "ES" || "ET" || "FI" || "FJ" || "FK" || "FM" || "FO" || "FR" || "GA" || "GB" || "GD" || "GE" || "GF" || "GG" || "GH" || "GI" || "GL" || "GM" || "GN" || "GP" || "GQ" || "GR" || "GS" || "GT" || "GU" || "GW" || "GY" || "HK" || "HN" || "HR" || "HT" || "HU" || "ID" || "IE" || "IL" || "IM" || "IN" || "IO" || "IQ" || "IR" || "IS" || "IT" || "JE" || "JM" || "JO" || "JP" || "KE" || "KG" || "KH" || "KI" || "KM" || "KN" || "KR" || "KW" || "KY" || "KZ" || "LA" || "LB" || "LC" || "LI" || "LK" || "LR" || "LS" || "LT" || "LU" || "LV" || "LY" || "MA" || "MC" || "MD" || "ME" || "MF" || "MG" || "MH" || "MK" || "ML" || "MM" || "MN" || "MO" || "MP" || "MQ" || "MR" || "MS" || "MT" || "MU" || "MV" || "MW" || "MX" || "MY" || "MZ" || "NA" || "NC" || "NE" || "NF" || "NG" || "NI" || "NL" || "NO" || "NP" || "NR" || "NU" || "NZ" || "OM" || "PA" || "PE" || "PF" || "PG" || "PH" || "PK" || "PL" || "PM" || "PN" || "PR" || "PS" || "PT" || "PW" || "PY" || "QA" || "RE" || "RO" || "RS" || "RU" || "RW" || "SA" || "SB" || "SC" || "SD" || "SE" || "SG" || "SH" || "SI" || "SK" || "SL" || "SM" || "SN" || "SO" || "SR" || "SS" || "ST" || "SV" || "SX" || "SY" || "SZ" || "TC" || "TD" || "TF" || "TG" || "TH" || "TJ" || "TK" || "TL" || "TM" || "TN" || "TO" || "TR" || "TT" || "TV" || "TW" || "TZ" || "UA" || "UG" || "UM" || "US" || "UY" || "UZ" || "VA" || "VC" || "VE" || "VG" || "VI" || "VN" || "VU" || "WF" || "XK" || "YE" || "YT" || "ZA" || "ZM" || "ZW",
 * //   ParentItemId: "STRING_VALUE",
 * //   ContributesToItemIds: [ // BusinessPlanItemIdList
 * //     "STRING_VALUE",
 * //   ],
 * //   Keywords: [ // BusinessPlanItemKeywordList
 * //     "STRING_VALUE",
 * //   ],
 * //   Detail: "DOCUMENT_VALUE", // required
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetBusinessPlanItemCommandInput - {@link GetBusinessPlanItemCommandInput}
 * @returns {@link GetBusinessPlanItemCommandOutput}
 * @see {@link GetBusinessPlanItemCommandInput} for command's `input` shape.
 * @see {@link GetBusinessPlanItemCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred while processing the request. This is typically a temporary condition and the request may be retried.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource could not be found. This may occur when referencing a resource that does not exist or has been deleted.</p>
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
 * @example Get an initiative
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   PlanIdentifier: "bp-7fkq2mxd4hzna",
 *   PlanItemId: "bpitem-4ac2bhd3ef5gq"
 * };
 * const command = new GetBusinessPlanItemCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Catalog: "AWS",
 *   ContributesToItemIds: [
 *     "bpitem-5abcd3ef6gh7k"
 *   ],
 *   CreatedAt: "2026-08-20T10:15:00.000Z",
 *   Detail: {
 *     Budget: 50000,
 *     Description: "Expand co-sell revenue through ISV Accelerate and AWS Marketplace private offers in FY2026.",
 *     Name: "AWS Co-Sell Revenue Growth Initiative",
 *     Priority: "HIGH",
 *     Programs: [
 *       "ISV_ACCELERATE",
 *       "CO_SELL"
 *     ]
 *   },
 *   DueAt: "2026-12-31T23:59:59.000Z",
 *   Keywords: [
 *     "ISV Accelerate",
 *     "co-sell"
 *   ],
 *   Location: "US",
 *   Owner: "Partner Development Manager",
 *   PlanArn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *   PlanId: "bp-7fkq2mxd4hzna",
 *   PlanItemId: "bpitem-4ac2bhd3ef5gq",
 *   Stage: "SELL",
 *   Status: "ON_TRACK",
 *   Type: "INITIATIVE",
 *   UpdatedAt: "2026-08-27T14:22:00.000Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetBusinessPlanItemCommand extends command<GetBusinessPlanItemCommandInput, GetBusinessPlanItemCommandOutput>(
  _ep0,
  _mw0,
  "GetBusinessPlanItem",
  GetBusinessPlanItem$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetBusinessPlanItemRequest;
      output: GetBusinessPlanItemResponse;
    };
    sdk: {
      input: GetBusinessPlanItemCommandInput;
      output: GetBusinessPlanItemCommandOutput;
    };
  };
}
