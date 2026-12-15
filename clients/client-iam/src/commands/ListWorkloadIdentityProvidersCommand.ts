// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListWorkloadIdentityProvidersRequest, ListWorkloadIdentityProvidersResponse } from "../models/models_1";
import { ListWorkloadIdentityProviders$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListWorkloadIdentityProvidersCommand}.
 */
export interface ListWorkloadIdentityProvidersCommandInput extends ListWorkloadIdentityProvidersRequest {}
/**
 * @public
 *
 * The output of {@link ListWorkloadIdentityProvidersCommand}.
 */
export interface ListWorkloadIdentityProvidersCommandOutput extends ListWorkloadIdentityProvidersResponse, __MetadataBearer {}

/**
 * <p>Lists the workload identity providers in one collection. If there are none, the
 *             operation returns an empty list.</p>
 *          <p>
 *             <code>ResourceScope</code> selects the collection and defaults to
 *             <code>ACCOUNT</code>, matching the create default, so you list an organization's
 *             providers by passing <code>ORGANIZATION</code>.</p>
 *          <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code>
 *             parameters.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, ListWorkloadIdentityProvidersCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, ListWorkloadIdentityProvidersCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // ListWorkloadIdentityProvidersRequest
 *   ResourceScope: "ACCOUNT" || "ORGANIZATION",
 *   Marker: "STRING_VALUE",
 *   MaxItems: Number("int"),
 * };
 * const command = new ListWorkloadIdentityProvidersCommand(input);
 * const response = await client.send(command);
 * // { // ListWorkloadIdentityProvidersResponse
 * //   WorkloadIdentityProviders: [ // workloadIdentityProviderListType // required
 * //     { // WorkloadIdentityProviderListEntry
 * //       Arn: "STRING_VALUE", // required
 * //       ProviderName: "STRING_VALUE", // required
 * //       ProviderId: "STRING_VALUE", // required
 * //       ResourceScope: "ACCOUNT" || "ORGANIZATION", // required
 * //       Scheme: "NONE" || "SPIFFE", // required
 * //       Description: "STRING_VALUE",
 * //       WorkloadIdentityDomain: "STRING_VALUE",
 * //       CreateDate: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   IsTruncated: true || false,
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListWorkloadIdentityProvidersCommandInput - {@link ListWorkloadIdentityProvidersCommandInput}
 * @returns {@link ListWorkloadIdentityProvidersCommandOutput}
 * @see {@link ListWorkloadIdentityProvidersCommandInput} for command's `input` shape.
 * @see {@link ListWorkloadIdentityProvidersCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The request was rejected because an invalid or out-of-range value was supplied for an
 *       input parameter.</p>
 *
 * @throws {@link ServiceFailureException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception or
 *       failure.</p>
 *
 * @throws {@link IAMServiceException}
 * <p>Base exception class for all service exceptions from IAM service.</p>
 *
 *
 * @public
 */
export class ListWorkloadIdentityProvidersCommand extends command<ListWorkloadIdentityProvidersCommandInput, ListWorkloadIdentityProvidersCommandOutput>(
  _ep0,
  _mw0,
  "ListWorkloadIdentityProviders",
  ListWorkloadIdentityProviders$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListWorkloadIdentityProvidersRequest;
      output: ListWorkloadIdentityProvidersResponse;
    };
    sdk: {
      input: ListWorkloadIdentityProvidersCommandInput;
      output: ListWorkloadIdentityProvidersCommandOutput;
    };
  };
}
