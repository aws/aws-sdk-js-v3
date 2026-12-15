// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCapabilitiesInput, ListCapabilitiesOutput } from "../models/models_0";
import { ListCapabilities$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCapabilitiesCommand}.
 */
export interface ListCapabilitiesCommandInput extends ListCapabilitiesInput {}
/**
 * @public
 *
 * The output of {@link ListCapabilitiesCommand}.
 */
export interface ListCapabilitiesCommandOutput extends ListCapabilitiesOutput, __MetadataBearer {}

/**
 * <p>Lists your capabilities or Amazon Web Services managed capabilities.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, ListCapabilitiesCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, ListCapabilitiesCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // ListCapabilitiesInput
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   OwnerType: "SERVICE_PROVIDER" || "AWS_MANAGED", // required
 *   Name: [ // StringFilterList
 *     { // StringFilter
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   Type: [ // CapabilityTypeFilterList
 *     { // CapabilityTypeFilter
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "DELEGATION_AND_ACCESS" || "DELEGATION_ONLY",
 *     },
 *   ],
 * };
 * const command = new ListCapabilitiesCommand(input);
 * const response = await client.send(command);
 * // { // ListCapabilitiesOutput
 * //   NextToken: "STRING_VALUE",
 * //   Capabilities: [ // CapabilitySummaryList // required
 * //     { // CapabilitySummary
 * //       CapabilityArn: "STRING_VALUE", // required
 * //       OwnerType: "SERVICE_PROVIDER" || "AWS_MANAGED", // required
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       Type: "DELEGATION_AND_ACCESS" || "DELEGATION_ONLY", // required
 * //       DefaultRoleName: "STRING_VALUE",
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListCapabilitiesCommandInput - {@link ListCapabilitiesCommandInput}
 * @returns {@link ListCapabilitiesCommandOutput}
 * @see {@link ListCapabilitiesCommandInput} for command's `input` shape.
 * @see {@link ListCapabilitiesCommandOutput} for command's `response` shape.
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
export class ListCapabilitiesCommand extends command<ListCapabilitiesCommandInput, ListCapabilitiesCommandOutput>(
  _ep0,
  _mw0,
  "ListCapabilities",
  ListCapabilities$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCapabilitiesInput;
      output: ListCapabilitiesOutput;
    };
    sdk: {
      input: ListCapabilitiesCommandInput;
      output: ListCapabilitiesCommandOutput;
    };
  };
}
