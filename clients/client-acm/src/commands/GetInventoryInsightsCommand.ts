// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { GetInventoryInsightsInput, GetInventoryInsightsOutput } from "../models/models_0";
import { GetInventoryInsights$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetInventoryInsightsCommand}.
 */
export interface GetInventoryInsightsCommandInput extends GetInventoryInsightsInput {}
/**
 * @public
 *
 * The output of {@link GetInventoryInsightsCommand}.
 */
export interface GetInventoryInsightsCommandOutput extends GetInventoryInsightsOutput, __MetadataBearer {}

/**
 * Returns certificate counts from Certificate inventory for organizations, broken down by the requested aggregates. The
 * certificate inventory is the set of certificates observed in the organization's accounts. An aggregate groups the
 * count by one property, such as Region or key algorithm. Every aggregate except EXPIRY_WINDOW is
 * ranked: it lists groups largest first and omits empty groups.
 *
 * The counts are precomputed, so the response and each aggregate result carry their own UpdatedAt, which can be
 * earlier than the request. For a count under any other filter, use SearchInventory, whose TotalCount is computed at
 * query time.
 *
 * Each aggregate is computed on its own, so one aggregate can be FAILED while the others are COMPLETE. Before the
 * first PutInventoryConfiguration call, and while ProvisioningStatus is ENABLING, the counts might not be computed
 * yet. Until they are, CertificateCount is 0 and UpdatedAt is absent. Ranked aggregates are COMPLETE with an empty
 * Groups list. EXPIRY_WINDOW is FAILED until the first daily EXPIRY_WINDOW computation has run. While Status is
 * DISABLED, retained data is served until retention removes it.
 *
 * The caller must be the organization's management account or its delegated administrator. If the caller's account is
 * not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The
 * message names the unmet condition. GetInventoryInsights does not return ResourceNotFoundException. Before the first
 * PutInventoryConfiguration call, only the management account can call it; a delegated administrator receives
 * AccessDeniedException.
 *
 * A repeated aggregate returns ValidationException. An entry that selects no aggregate, or more than one, also returns
 * ValidationException.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, GetInventoryInsightsCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, GetInventoryInsightsCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // GetInventoryInsightsInput
 *   RequestedAggregates: [ // InventoryAggregateRequestList // required
 *     { // InventoryAggregateRequest Union: only one key present
 *       ExpiryWindow: {},
 *       IssuanceType: {},
 *       Region: {},
 *       InUse: {},
 *       KeyAlgorithm: {},
 *       HighestFindingSeverity: { // InventoryHighestFindingSeverityOptions
 *         GroupBy: "CERTIFICATE_TYPE",
 *       },
 *     },
 *   ],
 * };
 * const command = new GetInventoryInsightsCommand(input);
 * const response = await client.send(command);
 * // { // GetInventoryInsightsOutput
 * //   CertificateCount: Number("long"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * //   Aggregates: [ // InventoryAggregateResultList // required
 * //     { // InventoryAggregateResult
 * //       Aggregate: "EXPIRY_WINDOW" || "ISSUANCE_TYPE" || "REGION" || "IN_USE" || "KEY_ALGORITHM" || "HIGHEST_FINDING_SEVERITY", // required
 * //       Status: "COMPLETE" || "FAILED", // required
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //       Groups: [ // InventoryAggregateGroupList
 * //         { // InventoryAggregateGroup
 * //           Value: "STRING_VALUE",
 * //           Count: Number("long"), // required
 * //           MinDays: Number("int"),
 * //           MaxDays: Number("int"),
 * //         },
 * //       ],
 * //       OtherCount: Number("long"),
 * //       CertificateTypeGroups: [ // InventoryCertificateTypeGroupList
 * //         { // InventoryCertificateTypeGroup
 * //           CertificateType: "PUBLIC_TLS" || "PRIVATE_TLS" || "ACME" || "IMPORTED" || "OTHER", // required
 * //           CertificateCount: Number("long"), // required
 * //           Groups: [ // required
 * //             {
 * //               Value: "STRING_VALUE",
 * //               Count: Number("long"), // required
 * //               MinDays: Number("int"),
 * //               MaxDays: Number("int"),
 * //             },
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetInventoryInsightsCommandInput - {@link GetInventoryInsightsCommandInput}
 * @returns {@link GetInventoryInsightsCommandOutput}
 * @see {@link GetInventoryInsightsCommandInput} for command's `input` shape.
 * @see {@link GetInventoryInsightsCommandOutput} for command's `response` shape.
 * @see {@link ACMClientResolvedConfig | config} for ACMClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have access required to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception, or failure.</p>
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
 * @example Summarize certificate expiry, issuance type, and usage across the organization
 * ```javascript
 * // The counts are precomputed, so UpdatedAt can be earlier than the request. EXPIRY_WINDOW is computed once a day, so it can be older than the other aggregates. EXPIRY_WINDOW returns all six groups, including the empty 0 to 7 day group. Its counts sum to CertificateCount. ISSUANCE_TYPE and IN_USE list only non-empty groups, largest first.
 * const input = {
 *   RequestedAggregates: [
 *     {
 *       ExpiryWindow:       { /* empty *\/ }
 *     },
 *     {
 *       IssuanceType:       { /* empty *\/ }
 *     },
 *     {
 *       InUse:       { /* empty *\/ }
 *     }
 *   ]
 * };
 * const command = new GetInventoryInsightsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Aggregates: [
 *     {
 *       Aggregate: "EXPIRY_WINDOW",
 *       Groups: [
 *         {
 *           Count: 12,
 *           MaxDays: -1
 *         },
 *         {
 *           Count: 0,
 *           MaxDays: 7,
 *           MinDays: 0
 *         },
 *         {
 *           Count: 85,
 *           MaxDays: 30,
 *           MinDays: 8
 *         },
 *         {
 *           Count: 93,
 *           MaxDays: 60,
 *           MinDays: 31
 *         },
 *         {
 *           Count: 110,
 *           MaxDays: 90,
 *           MinDays: 61
 *         },
 *         {
 *           Count: 180,
 *           MinDays: 91
 *         }
 *       ],
 *       Status: "COMPLETE",
 *       UpdatedAt: 1792483200
 *     },
 *     {
 *       Aggregate: "ISSUANCE_TYPE",
 *       Groups: [
 *         {
 *           Count: 301,
 *           Value: "AMAZON_ISSUED"
 *         },
 *         {
 *           Count: 122,
 *           Value: "IMPORTED"
 *         },
 *         {
 *           Count: 57,
 *           Value: "PRIVATE_CA_ISSUED"
 *         }
 *       ],
 *       Status: "COMPLETE",
 *       UpdatedAt: 1792522800
 *     },
 *     {
 *       Aggregate: "IN_USE",
 *       Groups: [
 *         {
 *           Count: 352,
 *           Value: "true"
 *         },
 *         {
 *           Count: 128,
 *           Value: "false"
 *         }
 *       ],
 *       Status: "COMPLETE",
 *       UpdatedAt: 1792522800
 *     }
 *   ],
 *   CertificateCount: 480,
 *   UpdatedAt: 1792522800
 * }
 * *\/
 * ```
 *
 * @example Count certificates by their highest open finding severity
 * ```javascript
 * // HIGHEST_FINDING_SEVERITY lists only non-empty groups, largest first, with ties ordered by Value. Twenty certificates have not had their findings evaluated yet. They are counted in NOT_EVALUATED, so the groups sum to CertificateCount.
 * const input = {
 *   RequestedAggregates: [
 *     {
 *       HighestFindingSeverity:       { /* empty *\/ }
 *     }
 *   ]
 * };
 * const command = new GetInventoryInsightsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Aggregates: [
 *     {
 *       Aggregate: "HIGHEST_FINDING_SEVERITY",
 *       Groups: [
 *         {
 *           Count: 312,
 *           Value: "HEALTHY"
 *         },
 *         {
 *           Count: 96,
 *           Value: "NOT_APPLICABLE"
 *         },
 *         {
 *           Count: 29,
 *           Value: "LOW"
 *         },
 *         {
 *           Count: 20,
 *           Value: "NOT_EVALUATED"
 *         },
 *         {
 *           Count: 14,
 *           Value: "HIGH"
 *         },
 *         {
 *           Count: 9,
 *           Value: "CRITICAL"
 *         }
 *       ],
 *       Status: "COMPLETE",
 *       UpdatedAt: 1792522800
 *     }
 *   ],
 *   CertificateCount: 480,
 *   UpdatedAt: 1792522800
 * }
 * *\/
 * ```
 *
 * @example Count certificates by highest open finding severity for each certificate type
 * ```javascript
 * // GroupBy CERTIFICATE_TYPE adds CertificateTypeGroups, ordered alphabetically by CertificateType value. Each type's severity groups are ranked like Groups. Groups still counts all types together. Four certificates have not had their findings evaluated yet: one IMPORTED, one PRIVATE_TLS, and two PUBLIC_TLS certificates. They are counted in NOT_EVALUATED, both in Groups and in their type's groups, so each type's groups sum to its CertificateCount.
 * const input = {
 *   RequestedAggregates: [
 *     {
 *       HighestFindingSeverity: {
 *         GroupBy: "CERTIFICATE_TYPE"
 *       }
 *     }
 *   ]
 * };
 * const command = new GetInventoryInsightsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Aggregates: [
 *     {
 *       Aggregate: "HIGHEST_FINDING_SEVERITY",
 *       CertificateTypeGroups: [
 *         {
 *           CertificateCount: 2,
 *           CertificateType: "ACME",
 *           Groups: [
 *             {
 *               Count: 2,
 *               Value: "HEALTHY"
 *             }
 *           ]
 *         },
 *         {
 *           CertificateCount: 3,
 *           CertificateType: "IMPORTED",
 *           Groups: [
 *             {
 *               Count: 1,
 *               Value: "HEALTHY"
 *             },
 *             {
 *               Count: 1,
 *               Value: "HIGH"
 *             },
 *             {
 *               Count: 1,
 *               Value: "NOT_EVALUATED"
 *             }
 *           ]
 *         },
 *         {
 *           CertificateCount: 3,
 *           CertificateType: "OTHER",
 *           Groups: [
 *             {
 *               Count: 3,
 *               Value: "NOT_APPLICABLE"
 *             }
 *           ]
 *         },
 *         {
 *           CertificateCount: 9,
 *           CertificateType: "PRIVATE_TLS",
 *           Groups: [
 *             {
 *               Count: 6,
 *               Value: "HEALTHY"
 *             },
 *             {
 *               Count: 2,
 *               Value: "LOW"
 *             },
 *             {
 *               Count: 1,
 *               Value: "NOT_EVALUATED"
 *             }
 *           ]
 *         },
 *         {
 *           CertificateCount: 17,
 *           CertificateType: "PUBLIC_TLS",
 *           Groups: [
 *             {
 *               Count: 10,
 *               Value: "HEALTHY"
 *             },
 *             {
 *               Count: 3,
 *               Value: "HIGH"
 *             },
 *             {
 *               Count: 2,
 *               Value: "CRITICAL"
 *             },
 *             {
 *               Count: 2,
 *               Value: "NOT_EVALUATED"
 *             }
 *           ]
 *         }
 *       ],
 *       Groups: [
 *         {
 *           Count: 19,
 *           Value: "HEALTHY"
 *         },
 *         {
 *           Count: 4,
 *           Value: "HIGH"
 *         },
 *         {
 *           Count: 4,
 *           Value: "NOT_EVALUATED"
 *         },
 *         {
 *           Count: 3,
 *           Value: "NOT_APPLICABLE"
 *         },
 *         {
 *           Count: 2,
 *           Value: "CRITICAL"
 *         },
 *         {
 *           Count: 2,
 *           Value: "LOW"
 *         }
 *       ],
 *       Status: "COMPLETE",
 *       UpdatedAt: 1794769200
 *     }
 *   ],
 *   CertificateCount: 34,
 *   UpdatedAt: 1794769200
 * }
 * *\/
 * ```
 *
 * @example Read insights before the first EXPIRY_WINDOW computation
 * ```javascript
 * // The inventory was enabled just now, and no counts have been computed, so CertificateCount is 0 and UpdatedAt is absent. The first daily EXPIRY_WINDOW computation has not run, so EXPIRY_WINDOW is FAILED with no Groups and no UpdatedAt. REGION is COMPLETE with an empty Groups list, because no certificate has been counted yet.
 * const input = {
 *   RequestedAggregates: [
 *     {
 *       ExpiryWindow:       { /* empty *\/ }
 *     },
 *     {
 *       Region:       { /* empty *\/ }
 *     }
 *   ]
 * };
 * const command = new GetInventoryInsightsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Aggregates: [
 *     {
 *       Aggregate: "EXPIRY_WINDOW",
 *       Status: "FAILED"
 *     },
 *     {
 *       Aggregate: "REGION",
 *       Groups:       [],
 *       Status: "COMPLETE"
 *     }
 *   ],
 *   CertificateCount: 0
 * }
 * *\/
 * ```
 *
 * @example Request the same aggregate twice
 * ```javascript
 * // The second entry repeats ISSUANCE_TYPE, so the request is rejected and names the repeated entry.
 * const input = {
 *   RequestedAggregates: [
 *     {
 *       IssuanceType:       { /* empty *\/ }
 *     },
 *     {
 *       IssuanceType:       { /* empty *\/ }
 *     }
 *   ]
 * };
 * const command = new GetInventoryInsightsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class GetInventoryInsightsCommand extends command<GetInventoryInsightsCommandInput, GetInventoryInsightsCommandOutput>(
  _ep2,
  _mw0,
  "GetInventoryInsights",
  GetInventoryInsights$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetInventoryInsightsInput;
      output: GetInventoryInsightsOutput;
    };
    sdk: {
      input: GetInventoryInsightsCommandInput;
      output: GetInventoryInsightsCommandOutput;
    };
  };
}
