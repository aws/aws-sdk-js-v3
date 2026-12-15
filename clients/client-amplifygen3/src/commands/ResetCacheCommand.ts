// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ResetCacheInput, ResetCacheOutput } from "../models/models_0";
import { ResetCache$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ResetCacheCommand}.
 */
export interface ResetCacheCommandInput extends ResetCacheInput {}
/**
 * @public
 *
 * The output of {@link ResetCacheCommand}.
 */
export interface ResetCacheCommandOutput extends ResetCacheOutput, __MetadataBearer {}

/**
 * Removes cached content for a deployment of an environment by cache tag.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ResetCacheCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ResetCacheCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ResetCacheInput
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   DeploymentId: "STRING_VALUE", // required
 *   CacheTags: [ // CacheTagList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new ResetCacheCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param ResetCacheCommandInput - {@link ResetCacheCommandInput}
 * @returns {@link ResetCacheCommandOutput}
 * @see {@link ResetCacheCommandInput} for command's `input` shape.
 * @see {@link ResetCacheCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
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
export class ResetCacheCommand extends command<ResetCacheCommandInput, ResetCacheCommandOutput>(
  _ep0,
  _mw0,
  "ResetCache",
  ResetCache$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ResetCacheInput;
      output: {};
    };
    sdk: {
      input: ResetCacheCommandInput;
      output: ResetCacheCommandOutput;
    };
  };
}
