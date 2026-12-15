// smithy-typescript generated code
import { Uint8ArrayBlobAdapter } from "@smithy/core/serde";
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ExecuteGremlinExplainQueryInput, ExecuteGremlinExplainQueryOutput } from "../models/models_0";
import { ExecuteGremlinExplainQuery$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ExecuteGremlinExplainQueryCommand}.
 */
export interface ExecuteGremlinExplainQueryCommandInput extends ExecuteGremlinExplainQueryInput {}
/**
 * @public
 */
export type ExecuteGremlinExplainQueryCommandOutputType = Omit<ExecuteGremlinExplainQueryOutput, "output"> & {
  output?: Uint8ArrayBlobAdapter;
};

/**
 * @public
 *
 * The output of {@link ExecuteGremlinExplainQueryCommand}.
 */
export interface ExecuteGremlinExplainQueryCommandOutput extends ExecuteGremlinExplainQueryCommandOutputType, __MetadataBearer {}

/**
 * Executes a Gremlin Explain query.
 *
 * Amazon Neptune has added a Gremlin feature named `explain` that provides is a self-service tool for understanding the execution
 * approach being taken by the Neptune engine for the query. You invoke it by adding an `explain` parameter to an HTTP call that submits a
 * Gremlin query.
 *
 * The explain feature provides information about the logical structure of query execution plans. You can use this information to identify
 * potential evaluation and execution bottlenecks and to tune your query, as explained in [Tuning Gremlin
 * queries](https://docs.aws.amazon.com/neptune/latest/userguide/gremlin-traversal-tuning.html). You can also use query hints to improve
 * query execution plans.
 *
 * When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must
 * have a policy attached that allows one of the following IAM actions in that cluster, depending on the query:
 *
 * - [neptune-db:ReadDataViaQuery](https://docs.aws.amazon.com/neptune/latest/userguide/iam-dp-actions.html#readdataviaquery)
 * - [neptune-db:WriteDataViaQuery](https://docs.aws.amazon.com/neptune/latest/userguide/iam-dp-actions.html#writedataviaquery)
 * - [neptune-db:DeleteDataViaQuery](https://docs.aws.amazon.com/neptune/latest/userguide/iam-dp-actions.html#deletedataviaquery)
 *
 * Note that the
 * [neptune-db:QueryLanguage:Gremlin](https://docs.aws.amazon.com/neptune/latest/userguide/iam-data-condition-keys.html#iam-neptune-condition-keys)
 * IAM condition key can be used in the policy document to restrict the use of Gremlin queries (see [Condition keys available in Neptune
 * IAM data-access policy statements](https://docs.aws.amazon.com/neptune/latest/userguide/iam-data-condition-keys.html)).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NeptunedataClient, ExecuteGremlinExplainQueryCommand } from "@aws-sdk/client-neptunedata"; // ES Modules import
 * // const { NeptunedataClient, ExecuteGremlinExplainQueryCommand } = require("@aws-sdk/client-neptunedata"); // CommonJS import
 * // import type { NeptunedataClientConfig } from "@aws-sdk/client-neptunedata";
 * const config = {}; // type is NeptunedataClientConfig
 * const client = new NeptunedataClient(config);
 * const input = { // ExecuteGremlinExplainQueryInput
 *   gremlinQuery: "STRING_VALUE", // required
 * };
 * const command = new ExecuteGremlinExplainQueryCommand(input);
 * const response = await client.send(command);
 * // { // ExecuteGremlinExplainQueryOutput
 * //   output: new Uint8Array(),
 * // };
 *
 * ```
 *
 * @param ExecuteGremlinExplainQueryCommandInput - {@link ExecuteGremlinExplainQueryCommandInput}
 * @returns {@link ExecuteGremlinExplainQueryCommandOutput}
 * @see {@link ExecuteGremlinExplainQueryCommandInput} for command's `input` shape.
 * @see {@link ExecuteGremlinExplainQueryCommandOutput} for command's `response` shape.
 * @see {@link NeptunedataClientResolvedConfig | config} for NeptunedataClient's `config` shape.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * Raised when a request is submitted that cannot be processed.
 *
 * @throws {@link CancelledByMaintenanceException} (server fault)
 *
 * Raised when a request is cancelled because the storage layer entered maintenance mode. This typically happens during a
 * customer-initiated operation such as an index rebuild. It should be treated like `ConcurrentModificationException`.
 *
 * @throws {@link CancelledByUserException} (server fault)
 *
 * Raised when a user cancelled a request.
 *
 * @throws {@link ClientTimeoutException} (client fault)
 *
 * Raised when a request timed out in the client.
 *
 * @throws {@link ConcurrentModificationException} (server fault)
 *
 * Raised when a request attempts to modify data that is concurrently being modified by another process.
 *
 * @throws {@link ConstraintViolationException} (client fault)
 *
 * Raised when a value in a request field did not satisfy required constraints.
 *
 * @throws {@link FailureByQueryException} (server fault)
 *
 * Raised when a request fails.
 *
 * @throws {@link IllegalArgumentException} (client fault)
 *
 * Raised when an argument in a request is not supported.
 *
 * @throws {@link InvalidArgumentException} (client fault)
 *
 * Raised when an argument in a request has an invalid value.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * Raised when a parameter value is not valid.
 *
 * @throws {@link MalformedQueryException} (client fault)
 *
 * Raised when a query is submitted that is syntactically incorrect or does not pass additional validation.
 *
 * @throws {@link MemoryLimitExceededException} (server fault)
 *
 * Raised when a request fails because of insufficient memory resources. The request can be retried.
 *
 * @throws {@link MissingParameterException} (client fault)
 *
 * Raised when a required parameter is missing.
 *
 * @throws {@link ParsingException} (client fault)
 *
 * Raised when a parsing issue is encountered.
 *
 * @throws {@link PreconditionsFailedException} (client fault)
 *
 * Raised when a precondition for processing a request is not satisfied.
 *
 * @throws {@link QueryLimitExceededException} (server fault)
 *
 * Raised when the number of active queries exceeds what the server can process. The query in question can be retried when the system is
 * less busy.
 *
 * @throws {@link QueryLimitException} (client fault)
 *
 * Raised when the size of a query exceeds the system limit.
 *
 * @throws {@link QueryTooLargeException} (client fault)
 *
 * Raised when the body of a query is too large.
 *
 * @throws {@link TimeLimitExceededException} (server fault)
 *
 * Raised when the an operation exceeds the time limit allowed for it.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * Raised when the number of requests being processed exceeds the limit.
 *
 * @throws {@link UnsupportedOperationException} (client fault)
 *
 * Raised when a request attempts to initiate an operation that is not supported.
 *
 * @throws {@link NeptunedataServiceException}
 *
 * Base exception class for all service exceptions from Neptunedata service.
 *
 * @public
 */
export class ExecuteGremlinExplainQueryCommand extends command<ExecuteGremlinExplainQueryCommandInput, ExecuteGremlinExplainQueryCommandOutput>(
  _ep0,
  _mw0,
  "ExecuteGremlinExplainQuery",
  ExecuteGremlinExplainQuery$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ExecuteGremlinExplainQueryInput;
      output: ExecuteGremlinExplainQueryOutput;
    };
    sdk: {
      input: ExecuteGremlinExplainQueryCommandInput;
      output: ExecuteGremlinExplainQueryCommandOutput;
    };
  };
}
