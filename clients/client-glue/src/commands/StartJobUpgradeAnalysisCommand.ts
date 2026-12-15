// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartJobUpgradeAnalysisRequest, StartJobUpgradeAnalysisResponse } from "../models/models_3";
import { StartJobUpgradeAnalysis$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartJobUpgradeAnalysisCommand}.
 */
export interface StartJobUpgradeAnalysisCommandInput extends StartJobUpgradeAnalysisRequest {}
/**
 * @public
 *
 * The output of {@link StartJobUpgradeAnalysisCommand}.
 */
export interface StartJobUpgradeAnalysisCommandOutput extends StartJobUpgradeAnalysisResponse, __MetadataBearer {}

/**
 * Resumes an analysis that is waiting for upgrade consent.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { GlueClient, StartJobUpgradeAnalysisCommand } from "@aws-sdk/client-glue"; // ES Modules import
 * // const { GlueClient, StartJobUpgradeAnalysisCommand } = require("@aws-sdk/client-glue"); // CommonJS import
 * // import type { GlueClientConfig } from "@aws-sdk/client-glue";
 * const config = {}; // type is GlueClientConfig
 * const client = new GlueClient(config);
 * const input = { // StartJobUpgradeAnalysisRequest
 *   jobName: "STRING_VALUE", // required
 *   analysisId: "STRING_VALUE",
 *   upgradeConsent: "APPROVE" || "DECLINE",
 * };
 * const command = new StartJobUpgradeAnalysisCommand(input);
 * const response = await client.send(command);
 * // { // StartJobUpgradeAnalysisResponse
 * //   analysisId: "STRING_VALUE",
 * //   jobName: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param StartJobUpgradeAnalysisCommandInput - {@link StartJobUpgradeAnalysisCommandInput}
 * @returns {@link StartJobUpgradeAnalysisCommandOutput}
 * @see {@link StartJobUpgradeAnalysisCommandInput} for command's `input` shape.
 * @see {@link StartJobUpgradeAnalysisCommandOutput} for command's `response` shape.
 * @see {@link GlueClientResolvedConfig | config} for GlueClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Access to a resource was denied.
 *
 * @throws {@link EntityNotFoundException} (client fault)
 *
 * A specified entity does not exist
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * An internal service error occurred.
 *
 * @throws {@link InvalidInputException} (client fault)
 *
 * The input provided was not valid.
 *
 * @throws {@link OperationNotSupportedException} (client fault)
 *
 * The operation is not available in the region.
 *
 * @throws {@link ResourceNumberLimitExceededException} (client fault)
 *
 * A resource numerical limit was exceeded.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * A value could not be validated.
 *
 * @throws {@link GlueServiceException}
 *
 * Base exception class for all service exceptions from Glue service.
 *
 * @public
 */
export class StartJobUpgradeAnalysisCommand extends command<StartJobUpgradeAnalysisCommandInput, StartJobUpgradeAnalysisCommandOutput>(
  _ep0,
  _mw0,
  "StartJobUpgradeAnalysis",
  StartJobUpgradeAnalysis$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartJobUpgradeAnalysisRequest;
      output: StartJobUpgradeAnalysisResponse;
    };
    sdk: {
      input: StartJobUpgradeAnalysisCommandInput;
      output: StartJobUpgradeAnalysisCommandOutput;
    };
  };
}
