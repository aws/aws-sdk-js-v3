// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PublishDraftRequest, PublishDraftResponse } from "../models/models_0";
import { PublishDraft$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PublishDraftCommand}.
 */
export interface PublishDraftCommandInput extends PublishDraftRequest {}
/**
 * @public
 *
 * The output of {@link PublishDraftCommand}.
 */
export interface PublishDraftCommandOutput extends PublishDraftResponse, __MetadataBearer {}

/**
 * Publishes the app's current draft configuration to live in a single atomic operation. The
 * published configuration includes all plans, metrics, capabilities, usage packs, add-ons, and
 * free trials. A draft with more plans than the Published plans per app quota allows is refused
 * with ServiceQuotaExceededException.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, PublishDraftCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, PublishDraftCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // PublishDraftRequest
 *   appId: "STRING_VALUE", // required
 * };
 * const command = new PublishDraftCommand(input);
 * const response = await client.send(command);
 * // { // PublishDraftResponse
 * //   app: { // App
 * //     appId: "STRING_VALUE", // required
 * //     name: "STRING_VALUE", // required
 * //     description: "STRING_VALUE",
 * //     status: "ACTIVE" || "DELETED", // required
 * //     createdAt: new Date("TIMESTAMP"),
 * //     arn: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param PublishDraftCommandInput - {@link PublishDraftCommandInput}
 * @returns {@link PublishDraftCommandOutput}
 * @see {@link PublishDraftCommandInput} for command's `input` shape.
 * @see {@link PublishDraftCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource, such as a duplicate identifier or a version mismatch. Retrieve the current state of the resource and retry the request.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link InvalidConfigurationException} (client fault)
 *  The requested configuration is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  The request would cause a service quota to be exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request failed input validation.
 *
 * @throws {@link AppMonetizationServiceException}
 * <p>Base exception class for all service exceptions from AppMonetization service.</p>
 *
 *
 * @public
 */
export class PublishDraftCommand extends command<PublishDraftCommandInput, PublishDraftCommandOutput>(
  _ep0,
  _mw0,
  "PublishDraft",
  PublishDraft$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PublishDraftRequest;
      output: PublishDraftResponse;
    };
    sdk: {
      input: PublishDraftCommandInput;
      output: PublishDraftCommandOutput;
    };
  };
}
