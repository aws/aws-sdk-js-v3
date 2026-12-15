// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListWorkloadIdentityTemplatesRequest, ListWorkloadIdentityTemplatesResponse } from "../models/models_1";
import { ListWorkloadIdentityTemplates$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListWorkloadIdentityTemplatesCommand}.
 */
export interface ListWorkloadIdentityTemplatesCommandInput extends ListWorkloadIdentityTemplatesRequest {}
/**
 * @public
 *
 * The output of {@link ListWorkloadIdentityTemplatesCommand}.
 */
export interface ListWorkloadIdentityTemplatesCommandOutput extends ListWorkloadIdentityTemplatesResponse, __MetadataBearer {}

/**
 * <p>Lists the workload identity templates under a workload identity provider. If there are
 *             none, the operation returns an empty list.</p>
 *          <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code>
 *             parameters.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, ListWorkloadIdentityTemplatesCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, ListWorkloadIdentityTemplatesCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // ListWorkloadIdentityTemplatesRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   ResourceScope: "ACCOUNT" || "ORGANIZATION",
 *   Marker: "STRING_VALUE",
 *   MaxItems: Number("int"),
 *   Filter: "STRING_VALUE",
 * };
 * const command = new ListWorkloadIdentityTemplatesCommand(input);
 * const response = await client.send(command);
 * // { // ListWorkloadIdentityTemplatesResponse
 * //   WorkloadIdentityTemplates: [ // workloadIdentityTemplateSummaryListType // required
 * //     { // WorkloadIdentityTemplateSummary
 * //       Name: "STRING_VALUE", // required
 * //       Arn: "STRING_VALUE", // required
 * //       WorkloadIdentityProviderArn: "STRING_VALUE", // required
 * //       ResourceScope: "ACCOUNT" || "ORGANIZATION", // required
 * //       Description: "STRING_VALUE",
 * //       PathPrefix: "STRING_VALUE",
 * //       PathPattern: "STRING_VALUE", // required
 * //       CreateDate: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   IsTruncated: true || false, // required
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListWorkloadIdentityTemplatesCommandInput - {@link ListWorkloadIdentityTemplatesCommandInput}
 * @returns {@link ListWorkloadIdentityTemplatesCommandOutput}
 * @see {@link ListWorkloadIdentityTemplatesCommandInput} for command's `input` shape.
 * @see {@link ListWorkloadIdentityTemplatesCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The request was rejected because an invalid or out-of-range value was supplied for an
 *       input parameter.</p>
 *
 * @throws {@link NoSuchEntityException} (client fault)
 *  <p>The request was rejected because it referenced a resource entity that does not exist. The
 *       error message describes the resource.</p>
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
export class ListWorkloadIdentityTemplatesCommand extends command<ListWorkloadIdentityTemplatesCommandInput, ListWorkloadIdentityTemplatesCommandOutput>(
  _ep0,
  _mw0,
  "ListWorkloadIdentityTemplates",
  ListWorkloadIdentityTemplates$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListWorkloadIdentityTemplatesRequest;
      output: ListWorkloadIdentityTemplatesResponse;
    };
    sdk: {
      input: ListWorkloadIdentityTemplatesCommandInput;
      output: ListWorkloadIdentityTemplatesCommandOutput;
    };
  };
}
