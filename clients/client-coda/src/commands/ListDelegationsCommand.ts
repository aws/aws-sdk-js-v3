// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListDelegationsInput, ListDelegationsOutput } from "../models/models_0";
import { ListDelegations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDelegationsCommand}.
 */
export interface ListDelegationsCommandInput extends ListDelegationsInput {}
/**
 * @public
 *
 * The output of {@link ListDelegationsCommand}.
 */
export interface ListDelegationsCommandOutput extends ListDelegationsOutput, __MetadataBearer {}

/**
 * <p>Lists the delegations that you offered (<code>OUTGOING</code>) or that target your account (<code>INCOMING</code>).</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, ListDelegationsCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, ListDelegationsCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // ListDelegationsInput
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   Direction: "INCOMING" || "OUTGOING",
 *   Status: [ // DelegationStatusFilterList
 *     { // DelegationStatusFilter
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "REQUESTED" || "REJECTED" || "CANCELLED" || "ACCEPTED" || "REQUEST_EXPIRED" || "EXPIRED" || "REVOKED" || "SUSPENDED",
 *     },
 *   ],
 *   RenewalStatus: [ // RenewalStatusFilterList
 *     { // RenewalStatusFilter
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "PENDING_RENEWAL" || "RENEWED" || "RENEWAL_REJECTED" || "RENEWAL_REQUEST_EXPIRED",
 *     },
 *   ],
 *   TargetAccountId: [ // StringFilterList
 *     { // StringFilter
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new ListDelegationsCommand(input);
 * const response = await client.send(command);
 * // { // ListDelegationsOutput
 * //   NextToken: "STRING_VALUE",
 * //   Delegations: [ // DelegationSummaryList // required
 * //     { // DelegationSummary
 * //       DelegationArn: "STRING_VALUE", // required
 * //       PackageArn: "STRING_VALUE", // required
 * //       TargetAccountId: "STRING_VALUE", // required
 * //       Status: "REQUESTED" || "REJECTED" || "CANCELLED" || "ACCEPTED" || "REQUEST_EXPIRED" || "EXPIRED" || "REVOKED" || "SUSPENDED", // required
 * //       StatusReason: "STRING_VALUE",
 * //       Description: "STRING_VALUE",
 * //       ExpiresAt: new Date("TIMESTAMP"), // required
 * //       AcceptedAt: new Date("TIMESTAMP"),
 * //       RevokedAt: new Date("TIMESTAMP"),
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"), // required
 * //       RenewalStatus: "PENDING_RENEWAL" || "RENEWED" || "RENEWAL_REJECTED" || "RENEWAL_REQUEST_EXPIRED",
 * //       TargetName: "STRING_VALUE",
 * //       Tags: { // TagMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListDelegationsCommandInput - {@link ListDelegationsCommandInput}
 * @returns {@link ListDelegationsCommandOutput}
 * @see {@link ListDelegationsCommandInput} for command's `input` shape.
 * @see {@link ListDelegationsCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected server-side error.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was rejected because of throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request was rejected because the input is not valid.</p>
 *
 * @throws {@link CODAServiceException}
 * <p>Base exception class for all service exceptions from CODA service.</p>
 *
 *
 * @public
 */
export class ListDelegationsCommand extends command<ListDelegationsCommandInput, ListDelegationsCommandOutput>(
  _ep0,
  _mw0,
  "ListDelegations",
  ListDelegations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDelegationsInput;
      output: ListDelegationsOutput;
    };
    sdk: {
      input: ListDelegationsCommandInput;
      output: ListDelegationsCommandOutput;
    };
  };
}
