// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAliasRequest, GetAliasResponse } from "../models/models_0";
import { GetAlias$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAliasCommand}.
 */
export interface GetAliasCommandInput extends GetAliasRequest {}
/**
 * @public
 *
 * The output of {@link GetAliasCommand}.
 */
export interface GetAliasCommandOutput extends GetAliasResponse, __MetadataBearer {}

/**
 * <p>Retrieves an alias for an environment of a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetAliasCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetAliasCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetAliasRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   AliasName: "STRING_VALUE", // required
 * };
 * const command = new GetAliasCommand(input);
 * const response = await client.send(command);
 * // { // GetAliasResponse
 * //   AliasName: "STRING_VALUE", // required
 * //   AliasArn: "STRING_VALUE", // required
 * //   Type: "ENVIRONMENT" || "BRANCH" || "PULL_REQUEST", // required
 * //   Url: "STRING_VALUE",
 * //   RoutingConfig: [ // RoutingConfig
 * //     { // RoutingConfigEntry
 * //       DeploymentId: "STRING_VALUE", // required
 * //       Weight: Number("int"), // required
 * //     },
 * //   ],
 * //   GradualRolloutConfig: { // GradualRolloutConfig Union: only one key present
 * //     PresetConfig: { // PresetConfig
 * //       Preset: "ALL_AT_ONCE" || "CANARY_10_PERCENT_5_MINUTES" || "CANARY_10_PERCENT_15_MINUTES" || "CANARY_10_PERCENT_30_MINUTES" || "LINEAR_10_PERCENT_EVERY_1_MINUTE" || "LINEAR_10_PERCENT_EVERY_3_MINUTES" || "LINEAR_10_PERCENT_EVERY_10_MINUTES", // required
 * //     },
 * //   },
 * //   GradualRolloutState: { // GradualRolloutState
 * //     Status: "IN_PROGRESS" || "COMPLETED" || "CANCELLED", // required
 * //     SourceRoutingConfig: [ // required
 * //       {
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
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetAliasCommandInput - {@link GetAliasCommandInput}
 * @returns {@link GetAliasCommandOutput}
 * @see {@link GetAliasCommandInput} for command's `input` shape.
 * @see {@link GetAliasCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class GetAliasCommand extends command<GetAliasCommandInput, GetAliasCommandOutput>(
  _ep0,
  _mw0,
  "GetAlias",
  GetAlias$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAliasRequest;
      output: GetAliasResponse;
    };
    sdk: {
      input: GetAliasCommandInput;
      output: GetAliasCommandOutput;
    };
  };
}
