// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  GetResourceActivitiesQueryResultsInput,
  GetResourceActivitiesQueryResultsOutput,
} from "../models/models_0";
import { GetResourceActivitiesQueryResults$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetResourceActivitiesQueryResultsCommand}.
 */
export interface GetResourceActivitiesQueryResultsCommandInput extends GetResourceActivitiesQueryResultsInput {}
/**
 * @public
 *
 * The output of {@link GetResourceActivitiesQueryResultsCommand}.
 */
export interface GetResourceActivitiesQueryResultsCommandOutput extends GetResourceActivitiesQueryResultsOutput, __MetadataBearer {}

/**
 * <p>Gets the status of a query that <code>StartResourceActivitiesQuery</code> started, and one page of its results. To get the next page, pass the <code>nextToken</code> value from the response in your next request.</p> <p>Call this operation until <code>status</code> is <code>COMPLETE</code>, <code>FAILED</code>, or <code>EXPIRED</code>. The response includes results and a pagination token only when <code>status</code> is <code>COMPLETE</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetResourceActivitiesQueryResultsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetResourceActivitiesQueryResultsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetResourceActivitiesQueryResultsInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   queryId: "STRING_VALUE", // required
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new GetResourceActivitiesQueryResultsCommand(input);
 * const response = await client.send(command);
 * // { // GetResourceActivitiesQueryResultsOutput
 * //   status: "RUNNING" || "COMPLETE" || "FAILED" || "EXPIRED", // required
 * //   entries: [ // ResourceActivitiesEntryList
 * //     { // ResourceActivitiesEntry Union: only one key present
 * //       actionDetail: { // ActionCallDetail
 * //         service: "STRING_VALUE", // required
 * //         api: "STRING_VALUE", // required
 * //         successCount: Number("int"), // required
 * //         failureCount: Number("int"), // required
 * //       },
 * //       resourceDetail: { // ResourceCallDetail
 * //         resourceType: "STRING_VALUE",
 * //         arn: "STRING_VALUE", // required
 * //         accessType: "WRITE" || "READ", // required
 * //         successCount: Number("int"), // required
 * //         failureCount: Number("int"), // required
 * //       },
 * //       sessionDetail: { // SessionDetail
 * //         sessionId: "STRING_VALUE", // required
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetResourceActivitiesQueryResultsCommandInput - {@link GetResourceActivitiesQueryResultsCommandInput}
 * @returns {@link GetResourceActivitiesQueryResultsCommandOutput}
 * @see {@link GetResourceActivitiesQueryResultsCommandInput} for command's `input` shape.
 * @see {@link GetResourceActivitiesQueryResultsCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @public
 */
export class GetResourceActivitiesQueryResultsCommand extends command<GetResourceActivitiesQueryResultsCommandInput, GetResourceActivitiesQueryResultsCommandOutput>(
  _ep0,
  _mw0,
  "GetResourceActivitiesQueryResults",
  GetResourceActivitiesQueryResults$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetResourceActivitiesQueryResultsInput;
      output: GetResourceActivitiesQueryResultsOutput;
    };
    sdk: {
      input: GetResourceActivitiesQueryResultsCommandInput;
      output: GetResourceActivitiesQueryResultsCommandOutput;
    };
  };
}
