// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { ListInventoryUsagesInput, ListInventoryUsagesOutput } from "../models/models_0";
import { ListInventoryUsages$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListInventoryUsagesCommand}.
 */
export interface ListInventoryUsagesCommandInput extends ListInventoryUsagesInput {}
/**
 * @public
 *
 * The output of {@link ListInventoryUsagesCommand}.
 */
export interface ListInventoryUsagesCommandOutput extends ListInventoryUsagesOutput, __MetadataBearer {}

/**
 * Lists the places where one certificate was observed in use, such as load balancers and Amazon CloudFront
 * distributions. Returns one page of usages and the total number of usages.
 *
 * Usages are sorted by target, in ascending order. To read the next page, repeat the request with the NextToken from
 * the previous response and the same CertificateIdentifier. A NextToken from a request for a different certificate
 * returns ValidationException.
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
 * import { ACMClient, ListInventoryUsagesCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, ListInventoryUsagesCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // ListInventoryUsagesInput
 *   CertificateIdentifier: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListInventoryUsagesCommand(input);
 * const response = await client.send(command);
 * // { // ListInventoryUsagesOutput
 * //   Usages: [ // InventoryUsageList // required
 * //     { // InventoryUsage
 * //       CertificateIdentifier: "STRING_VALUE", // required
 * //       Target: { // UsageTarget Union: only one key present
 * //         Arn: "STRING_VALUE",
 * //         ResourceIdentifier: { // ResourceIdentifier
 * //           ResourceType: "HOST" || "EKS_POD", // required
 * //           Value: "STRING_VALUE", // required
 * //         },
 * //       },
 * //       LastObservedAt: new Date("TIMESTAMP"), // required
 * //       AccountId: "STRING_VALUE",
 * //       Region: "STRING_VALUE",
 * //       AgentReported: { // AgentUsageDetail Union: only one key present
 * //         Discovery: { // AgentDiscoveryDetail
 * //           Port: Number("int"), // required
 * //           ServerName: "STRING_VALUE",
 * //         },
 * //         Automation: { // AgentAutomationDetail
 * //           CertificateArn: "STRING_VALUE", // required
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
 * @param ListInventoryUsagesCommandInput - {@link ListInventoryUsagesCommandInput}
 * @returns {@link ListInventoryUsagesCommandOutput}
 * @see {@link ListInventoryUsagesCommandInput} for command's `input` shape.
 * @see {@link ListInventoryUsagesCommandOutput} for command's `response` shape.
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
 * @example List where a certificate is used
 * ```javascript
 * // The certificate is attached to an Application Load Balancer and an Amazon CloudFront distribution.
 * const input = {
 *   CertificateIdentifier: "3f8a2c1d9b7e6f504a3c2b1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e91",
 *   MaxResults: 25
 * };
 * const command = new ListInventoryUsagesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   TotalCount: 2,
 *   TotalCountRelation: "EXACT",
 *   Usages: [
 *     {
 *       AccountId: "111122223333",
 *       CertificateIdentifier: "3f8a2c1d9b7e6f504a3c2b1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e91",
 *       LastObservedAt: 1793628000,
 *       Target: {
 *         Arn: "arn:aws:cloudfront::111122223333:distribution/E2QWRUHAPOMQZL"
 *       }
 *     },
 *     {
 *       AccountId: "111122223333",
 *       CertificateIdentifier: "3f8a2c1d9b7e6f504a3c2b1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e91",
 *       LastObservedAt: 1793628300,
 *       Region: "us-west-2",
 *       Target: {
 *         Arn: "arn:aws:elasticloadbalancing:us-west-2:111122223333:loadbalancer/app/web-frontend/50dc6c495c0c9188"
 *       }
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example List the usages of a certificate the inventory has not observed
 * ```javascript
 * // No certificate in the organization's inventory has this identifier.
 * const input = {
 *   CertificateIdentifier: "9c1e4b7a2d5f8036e9b2c5f8a1d4e7b0c3f6a9d2e5b8c1f4a7d0e3b6c9f2a5d8"
 * };
 * const command = new ListInventoryUsagesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class ListInventoryUsagesCommand extends command<ListInventoryUsagesCommandInput, ListInventoryUsagesCommandOutput>(
  _ep2,
  _mw0,
  "ListInventoryUsages",
  ListInventoryUsages$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListInventoryUsagesInput;
      output: ListInventoryUsagesOutput;
    };
    sdk: {
      input: ListInventoryUsagesCommandInput;
      output: ListInventoryUsagesCommandOutput;
    };
  };
}
