// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateAliasRoutingRequest, UpdateAliasRoutingResponse } from "../models/models_0";
import { UpdateAliasRouting$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAliasRoutingCommand}.
 */
export interface UpdateAliasRoutingCommandInput extends UpdateAliasRoutingRequest {}
/**
 * @public
 *
 * The output of {@link UpdateAliasRoutingCommand}.
 */
export interface UpdateAliasRoutingCommandOutput extends UpdateAliasRoutingResponse, __MetadataBearer {}

/**
 * Updates the traffic routing for an alias of an environment.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, UpdateAliasRoutingCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, UpdateAliasRoutingCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // UpdateAliasRoutingRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   AliasName: "STRING_VALUE", // required
 *   RoutingConfig: [ // RoutingConfig // required
 *     { // RoutingConfigEntry
 *       DeploymentId: "STRING_VALUE", // required
 *       Weight: Number("int"), // required
 *     },
 *   ],
 *   GradualRolloutConfig: { // GradualRolloutConfig Union: only one key present
 *     PresetConfig: { // PresetConfig
 *       Preset: "ALL_AT_ONCE" || "CANARY_10_PERCENT_5_MINUTES" || "CANARY_10_PERCENT_15_MINUTES" || "CANARY_10_PERCENT_30_MINUTES" || "LINEAR_10_PERCENT_EVERY_1_MINUTE" || "LINEAR_10_PERCENT_EVERY_3_MINUTES" || "LINEAR_10_PERCENT_EVERY_10_MINUTES", // required
 *     },
 *   },
 * };
 * const command = new UpdateAliasRoutingCommand(input);
 * const response = await client.send(command);
 * // { // UpdateAliasRoutingResponse
 * //   GradualRolloutState: { // GradualRolloutState
 * //     Status: "IN_PROGRESS" || "COMPLETED" || "CANCELLED", // required
 * //     SourceRoutingConfig: [ // RoutingConfig // required
 * //       { // RoutingConfigEntry
 * //         DeploymentId: "STRING_VALUE", // required
 * //         Weight: Number("int"), // required
 * //       },
 * //     ],
 * //     TargetRoutingConfig: [ // required
 * //       {
 * //         DeploymentId: "STRING_VALUE", // required
 * //         Weight: Number("int"), // required
 * //       },
 * //     ],
 * //     Schedule: [ // RolloutStageList // required
 * //       { // RolloutStage
 * //         Weight: Number("int"), // required
 * //         EffectiveAt: new Date("TIMESTAMP"),
 * //       },
 * //     ],
 * //     CurrentStageIndex: Number("int"), // required
 * //     StartedAt: new Date("TIMESTAMP"), // required
 * //     EndedAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateAliasRoutingCommandInput - {@link UpdateAliasRoutingCommandInput}
 * @returns {@link UpdateAliasRoutingCommandOutput}
 * @see {@link UpdateAliasRoutingCommandInput} for command's `input` shape.
 * @see {@link UpdateAliasRoutingCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error occurred. Retry the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the request rate exceeds the allowed limit.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request contains invalid parameters or is otherwise malformed.
 *
 * @throws {@link AmplifyGen3ServiceException}
 *
 * Base exception class for all service exceptions from AmplifyGen3 service.
 *
 * @public
 */
export class UpdateAliasRoutingCommand extends command<UpdateAliasRoutingCommandInput, UpdateAliasRoutingCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAliasRouting",
  UpdateAliasRouting$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAliasRoutingRequest;
      output: UpdateAliasRoutingResponse;
    };
    sdk: {
      input: UpdateAliasRoutingCommandInput;
      output: UpdateAliasRoutingCommandOutput;
    };
  };
}
