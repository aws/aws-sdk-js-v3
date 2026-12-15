// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateCloneRequest, UpdateCloneResponse } from "../models/models_0";
import { UpdateClone$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateCloneCommand}.
 */
export interface UpdateCloneCommandInput extends UpdateCloneRequest {}
/**
 * @public
 *
 * The output of {@link UpdateCloneCommand}.
 */
export interface UpdateCloneCommandOutput extends UpdateCloneResponse, __MetadataBearer {}

/**
 * Manages a cloned blue/green upgrade that is in progress on a domain. Use it to shift a percentage of search traffic to the cloned
 * cluster, to cut over to the cloned cluster or back to the primary cluster, or to change the retention period. Specify exactly one of
 * `TrafficSplitOptions`, `CutoverOptions`, or `RetentionOptions` in each request.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ElasticsearchServiceClient, UpdateCloneCommand } from "@aws-sdk/client-elasticsearch-service"; // ES Modules import
 * // const { ElasticsearchServiceClient, UpdateCloneCommand } = require("@aws-sdk/client-elasticsearch-service"); // CommonJS import
 * // import type { ElasticsearchServiceClientConfig } from "@aws-sdk/client-elasticsearch-service";
 * const config = {}; // type is ElasticsearchServiceClientConfig
 * const client = new ElasticsearchServiceClient(config);
 * const input = { // UpdateCloneRequest
 *   DomainName: "STRING_VALUE", // required
 *   TrafficSplitOptions: { // TrafficSplitRequestOptions
 *     Strategy: "ShiftReadTrafficPercent", // required
 *     CloneReadTrafficPercent: Number("int"), // required
 *   },
 *   CutoverOptions: { // CutoverRequestOptions
 *     Target: "ClonedCluster" || "PrimaryCluster", // required
 *   },
 *   RetentionOptions: { // RetentionOptions Union: only one key present
 *     RetentionInHours: Number("int"),
 *     RetentionAction: "RollbackToPrimaryCluster" || "DeletePrimaryCluster",
 *   },
 * };
 * const command = new UpdateCloneCommand(input);
 * const response = await client.send(command);
 * // { // UpdateCloneResponse
 * //   DomainName: "STRING_VALUE", // required
 * //   ChangeId: "STRING_VALUE", // required
 * //   CutoverOptions: { // CutoverOptions
 * //     Target: "ClonedCluster" || "PrimaryCluster", // required
 * //     Status: "InProgress" || "Completed" || "Failed", // required
 * //   },
 * //   TrafficSplitOptions: { // TrafficSplitOptions
 * //     Current: { // TrafficPercents
 * //       PrimaryReadTrafficPercent: Number("int"), // required
 * //       CloneReadTrafficPercent: Number("int"), // required
 * //     },
 * //     Target: {
 * //       PrimaryReadTrafficPercent: Number("int"), // required
 * //       CloneReadTrafficPercent: Number("int"), // required
 * //     },
 * //     Status: "InProgress" || "Completed" || "Failed", // required
 * //   },
 * //   RetentionOptions: { // RetentionOptions Union: only one key present
 * //     RetentionInHours: Number("int"),
 * //     RetentionAction: "RollbackToPrimaryCluster" || "DeletePrimaryCluster",
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateCloneCommandInput - {@link UpdateCloneCommandInput}
 * @returns {@link UpdateCloneCommandOutput}
 * @see {@link UpdateCloneCommandInput} for command's `input` shape.
 * @see {@link UpdateCloneCommandOutput} for command's `response` shape.
 * @see {@link ElasticsearchServiceClientResolvedConfig | config} for ElasticsearchServiceClient's `config` shape.
 *
 * @throws {@link BaseException} (client fault)
 *
 * An error occurred while processing the request.
 *
 * @throws {@link DisabledOperationException} (client fault)
 *
 * An error occured because the client wanted to access a not supported operation. Gives http status code of 409.
 *
 * @throws {@link InternalException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception or failure (the failure is internal to the service) . Gives
 * http status code of 500.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * An exception for accessing or deleting a resource that does not exist. Gives http status code of 400.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * An exception for missing / invalid input fields. Gives http status code of 400.
 *
 * @throws {@link ElasticsearchServiceServiceException}
 *
 * Base exception class for all service exceptions from ElasticsearchService service.
 *
 * @public
 */
export class UpdateCloneCommand extends command<UpdateCloneCommandInput, UpdateCloneCommandOutput>(
  _ep0,
  _mw0,
  "UpdateClone",
  UpdateClone$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateCloneRequest;
      output: UpdateCloneResponse;
    };
    sdk: {
      input: UpdateCloneCommandInput;
      output: UpdateCloneCommandOutput;
    };
  };
}
