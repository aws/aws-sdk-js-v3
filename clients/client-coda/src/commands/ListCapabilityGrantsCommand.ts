// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCapabilityGrantsInput, ListCapabilityGrantsOutput } from "../models/models_0";
import { ListCapabilityGrants$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCapabilityGrantsCommand}.
 */
export interface ListCapabilityGrantsCommandInput extends ListCapabilityGrantsInput {}
/**
 * @public
 *
 * The output of {@link ListCapabilityGrantsCommand}.
 */
export interface ListCapabilityGrantsCommandOutput extends ListCapabilityGrantsOutput, __MetadataBearer {}

/**
 * <p>Lists your capability grants. The target account of a delegation can list that delegation's grants; see <code>CapabilityArn</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, ListCapabilityGrantsCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, ListCapabilityGrantsCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // ListCapabilityGrantsInput
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   AccessGroupArn: [ // StringFilterList
 *     { // StringFilter
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   CapabilityArn: [
 *     {
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   DelegationArn: [
 *     {
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   LinkedAccountArn: [
 *     {
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   Status: [ // GrantStatusFilterList
 *     { // GrantStatusFilter
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "ACTIVE" || "FAILED" || "INACTIVE" || "REVOKED" || "SUSPENDED",
 *     },
 *   ],
 *   Type: [ // GrantTypeFilterList
 *     { // GrantTypeFilter
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "DELEGATION_AND_ACCESS" || "DELEGATION_ONLY",
 *     },
 *   ],
 * };
 * const command = new ListCapabilityGrantsCommand(input);
 * const response = await client.send(command);
 * // { // ListCapabilityGrantsOutput
 * //   NextToken: "STRING_VALUE",
 * //   CapabilityGrants: [ // CapabilityGrantSummaryList // required
 * //     { // CapabilityGrantSummary
 * //       CapabilityGrantArn: "STRING_VALUE", // required
 * //       DelegationArn: "STRING_VALUE", // required
 * //       CapabilityArn: "STRING_VALUE", // required
 * //       LinkedAccountArn: "STRING_VALUE", // required
 * //       Type: "DELEGATION_AND_ACCESS" || "DELEGATION_ONLY", // required
 * //       Status: "ACTIVE" || "FAILED" || "INACTIVE" || "REVOKED" || "SUSPENDED", // required
 * //       ExpiresAt: new Date("TIMESTAMP"), // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListCapabilityGrantsCommandInput - {@link ListCapabilityGrantsCommandInput}
 * @returns {@link ListCapabilityGrantsCommandOutput}
 * @see {@link ListCapabilityGrantsCommandInput} for command's `input` shape.
 * @see {@link ListCapabilityGrantsCommandOutput} for command's `response` shape.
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
export class ListCapabilityGrantsCommand extends command<ListCapabilityGrantsCommandInput, ListCapabilityGrantsCommandOutput>(
  _ep0,
  _mw0,
  "ListCapabilityGrants",
  ListCapabilityGrants$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCapabilityGrantsInput;
      output: ListCapabilityGrantsOutput;
    };
    sdk: {
      input: ListCapabilityGrantsCommandInput;
      output: ListCapabilityGrantsCommandOutput;
    };
  };
}
