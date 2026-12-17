// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartMergeCasesRequest, StartMergeCasesResponse } from "../models/models_0";
import { StartMergeCases$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartMergeCasesCommand}.
 */
export interface StartMergeCasesCommandInput extends StartMergeCasesRequest {}
/**
 * @public
 *
 * The output of {@link StartMergeCasesCommand}.
 */
export interface StartMergeCasesCommandOutput extends StartMergeCasesResponse, __MetadataBearer {}

/**
 * Merges a secondary case into a primary case. The primary case, which you specify in the request URI, remains active. Both cases must
 * belong to the same domain.
 *
 * The merge runs asynchronously. To track its progress, call
 * [GetMergeCasesStatus](https://docs.aws.amazon.com/connect/latest/APIReference/API_connect-cases_GetMergeCasesStatus.html). When the
 * merge finishes, the selected field values and related items from the secondary case are on the primary case, the two cases are linked,
 * and the secondary case is closed. Both cases record the merge in their audit history. For more information, see
 * [GetCaseAuditEvents](https://docs.aws.amazon.com/connect/latest/APIReference/API_connect-cases_GetCaseAuditEvents.html).
 *
 * **Important things to know**
 *
 * - Both cases must have the same customer, or at least one of them must have no customer.
 * - While the merge runs, you can't modify the secondary case or its related items, and you can't delete the primary case. These requests
 *   return a `ConflictException`.
 * - After the merge, the secondary case can be reopened, updated, and deleted, but it can't be merged again.
 *
 * The request fails with a `ValidationException`, and no merge starts, if:
 *
 * - The primary case and the secondary case are the same case.
 * - Either case is closed.
 * - Both cases have a customer, and the customers are different.
 * - `fieldsConfiguration` selects a field that can't be merged, or a field that the secondary case doesn't have.
 * - After the merge, the primary case would have more than 500 field values, or would exceed the maximum case size.
 *
 * The request fails with a `ServiceQuotaExceededException` if, after the merge, either case would exceed the quota for related items per
 * case. For the primary case, the count is its existing related items, plus the related items moved from the secondary case, plus the new
 * case link. See [Connect Customer Cases
 * quotas](https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html#cases-quotas).
 *
 * The request fails with a `ConflictException` if either case is already part of a merge that is running, or was previously merged into
 * another case as the secondary case.
 *
 * **Endpoints**: See [Connect Customer endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/connect_region.html).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectCasesClient, StartMergeCasesCommand } from "@aws-sdk/client-connectcases"; // ES Modules import
 * // const { ConnectCasesClient, StartMergeCasesCommand } = require("@aws-sdk/client-connectcases"); // CommonJS import
 * // import type { ConnectCasesClientConfig } from "@aws-sdk/client-connectcases";
 * const config = {}; // type is ConnectCasesClientConfig
 * const client = new ConnectCasesClient(config);
 * const input = { // StartMergeCasesRequest
 *   domainId: "STRING_VALUE", // required
 *   caseId: "STRING_VALUE", // required
 *   secondaryCaseIds: [ // CaseIdList // required
 *     "STRING_VALUE",
 *   ],
 *   fieldsConfiguration: [ // FieldsConfigurationList
 *     { // FieldsConfiguration
 *       fieldIds: [ // FieldIdentifierList // required
 *         { // FieldIdentifier
 *           id: "STRING_VALUE",
 *           name: "STRING_VALUE",
 *         },
 *       ],
 *       sourceCaseId: "STRING_VALUE", // required
 *     },
 *   ],
 *   relatedItemsConfiguration: { // RelatedItemsConfiguration
 *     comment: true || false,
 *     connectCase: true || false,
 *     contact: true || false,
 *     custom: true || false,
 *   },
 *   performedBy: { // UserUnion Union: only one key present
 *     userArn: "STRING_VALUE",
 *     customEntity: "STRING_VALUE",
 *   },
 * };
 * const command = new StartMergeCasesCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param StartMergeCasesCommandInput - {@link StartMergeCasesCommandInput}
 * @returns {@link StartMergeCasesCommandOutput}
 * @see {@link StartMergeCasesCommandInput} for command's `input` shape.
 * @see {@link StartMergeCasesCommandOutput} for command's `response` shape.
 * @see {@link ConnectCasesClientResolvedConfig | config} for ConnectCasesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The requested operation would cause a conflict with the current state of a service resource associated with the request. Resolve the
 * conflict before retrying this request. See the accompanying error message for details.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * We couldn't process your request because of an issue with the server. Try again later.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * We couldn't find the requested resource. Check that your resources exists and were created in the same Amazon Web Services Region as
 * your request, and try your request again.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The service quota has been exceeded. For a list of service quotas, see [Connect Customer Service
 * Quotas](https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html) in the *Connect Customer
 * Administrator Guide*.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The rate has been exceeded for this API. Please try again after a few minutes.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request isn't valid. Check the syntax and try again.
 *
 * @throws {@link ConnectCasesServiceException}
 *
 * Base exception class for all service exceptions from ConnectCases service.
 *
 * @public
 */
export class StartMergeCasesCommand extends command<StartMergeCasesCommandInput, StartMergeCasesCommandOutput>(
  _ep0,
  _mw0,
  "StartMergeCases",
  StartMergeCases$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartMergeCasesRequest;
      output: {};
    };
    sdk: {
      input: StartMergeCasesCommandInput;
      output: StartMergeCasesCommandOutput;
    };
  };
}
