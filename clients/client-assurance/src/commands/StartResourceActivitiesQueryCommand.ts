// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartResourceActivitiesQueryInput, StartResourceActivitiesQueryOutput } from "../models/models_0";
import { StartResourceActivitiesQuery$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartResourceActivitiesQueryCommand}.
 */
export interface StartResourceActivitiesQueryCommandInput extends StartResourceActivitiesQueryInput {}
/**
 * @public
 *
 * The output of {@link StartResourceActivitiesQueryCommand}.
 */
export interface StartResourceActivitiesQueryCommandOutput extends StartResourceActivitiesQueryOutput, __MetadataBearer {}

/**
 * Starts a query of the AWS API calls that an artificial intelligence (AI) agent on Amazon Bedrock AgentCore Runtime made. Use the
 * results to audit which resources the agent touched in your account. Returns a query ID. To check the status of the query and get its
 * results, call `GetResourceActivitiesQueryResults`.
 *
 * The agent runtime that you query must be in your AWS account.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, StartResourceActivitiesQueryCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, StartResourceActivitiesQueryCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // StartResourceActivitiesQueryInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   actorArn: "STRING_VALUE", // required
 *   startTime: new Date("TIMESTAMP"),
 *   endTime: new Date("TIMESTAMP"),
 *   aggregationLevels: [ // ActivityAggregationLevelList
 *     "ACTION" || "RESOURCE" || "SESSION",
 *   ],
 *   filters: [ // ResourceActivitiesFilterList
 *     { // ResourceActivitiesFilter
 *       name: "sessionId", // required
 *       values: [ // AgentSessionIdValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 * };
 * const command = new StartResourceActivitiesQueryCommand(input);
 * const response = await client.send(command);
 * // { // StartResourceActivitiesQueryOutput
 * //   queryId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param StartResourceActivitiesQueryCommandInput - {@link StartResourceActivitiesQueryCommandInput}
 * @returns {@link StartResourceActivitiesQueryCommandOutput}
 * @see {@link StartResourceActivitiesQueryCommandInput} for command's `input` shape.
 * @see {@link StartResourceActivitiesQueryCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated
 * but lacks permission to invoke the operation.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation.
 *
 * @throws {@link AssuranceServiceException}
 *
 * Base exception class for all service exceptions from Assurance service.
 *
 * @public
 */
export class StartResourceActivitiesQueryCommand extends command<StartResourceActivitiesQueryCommandInput, StartResourceActivitiesQueryCommandOutput>(
  _ep0,
  _mw0,
  "StartResourceActivitiesQuery",
  StartResourceActivitiesQuery$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartResourceActivitiesQueryInput;
      output: StartResourceActivitiesQueryOutput;
    };
    sdk: {
      input: StartResourceActivitiesQueryCommandInput;
      output: StartResourceActivitiesQueryCommandOutput;
    };
  };
}
