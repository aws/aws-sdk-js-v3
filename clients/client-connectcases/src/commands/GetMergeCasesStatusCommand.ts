// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetMergeCasesStatusRequest, GetMergeCasesStatusResponse } from "../models/models_0";
import { GetMergeCasesStatus$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetMergeCasesStatusCommand}.
 */
export interface GetMergeCasesStatusCommandInput extends GetMergeCasesStatusRequest {}
/**
 * @public
 *
 * The output of {@link GetMergeCasesStatusCommand}.
 */
export interface GetMergeCasesStatusCommandOutput extends GetMergeCasesStatusResponse, __MetadataBearer {}

/**
 * Returns the merge status of a case. Use this operation to track a merge that you started with
 * [StartMergeCases](https://docs.aws.amazon.com/connect/latest/APIReference/API_connect-cases_StartMergeCases.html), or to check whether
 * a case is part of a merge before you modify it.
 *
 * The operation returns the following, depending on the case:
 *
 * - For the primary case or the secondary case of a merge that is running, it returns `IN_PROGRESS`.
 * - For a case that was merged into another case as the secondary case, it returns `COMPLETED`.
 * - For any other case, it returns a `ResourceNotFoundException`. This includes the primary case after its merge finishes.
 *
 * **Endpoints**: See [Connect Customer endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/connect_region.html).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectCasesClient, GetMergeCasesStatusCommand } from "@aws-sdk/client-connectcases"; // ES Modules import
 * // const { ConnectCasesClient, GetMergeCasesStatusCommand } = require("@aws-sdk/client-connectcases"); // CommonJS import
 * // import type { ConnectCasesClientConfig } from "@aws-sdk/client-connectcases";
 * const config = {}; // type is ConnectCasesClientConfig
 * const client = new ConnectCasesClient(config);
 * const input = { // GetMergeCasesStatusRequest
 *   domainId: "STRING_VALUE", // required
 *   caseId: "STRING_VALUE", // required
 * };
 * const command = new GetMergeCasesStatusCommand(input);
 * const response = await client.send(command);
 * // { // GetMergeCasesStatusResponse
 * //   status: "STRING_VALUE", // required
 * //   primaryCaseId: "STRING_VALUE",
 * //   secondaryCaseIds: [ // CaseIdList
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetMergeCasesStatusCommandInput - {@link GetMergeCasesStatusCommandInput}
 * @returns {@link GetMergeCasesStatusCommandOutput}
 * @see {@link GetMergeCasesStatusCommandInput} for command's `input` shape.
 * @see {@link GetMergeCasesStatusCommandOutput} for command's `response` shape.
 * @see {@link ConnectCasesClientResolvedConfig | config} for ConnectCasesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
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
export class GetMergeCasesStatusCommand extends command<GetMergeCasesStatusCommandInput, GetMergeCasesStatusCommandOutput>(
  _ep0,
  _mw0,
  "GetMergeCasesStatus",
  GetMergeCasesStatus$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetMergeCasesStatusRequest;
      output: GetMergeCasesStatusResponse;
    };
    sdk: {
      input: GetMergeCasesStatusCommandInput;
      output: GetMergeCasesStatusCommandOutput;
    };
  };
}
