// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PostLineageEventRequest, PostLineageEventResponse } from "../models/models_3";
import { PostLineageEvent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PostLineageEventCommand}.
 */
export interface PostLineageEventCommandInput extends PostLineageEventRequest {}
/**
 * @public
 *
 * The output of {@link PostLineageEventCommand}.
 */
export interface PostLineageEventCommandOutput extends PostLineageEventResponse, __MetadataBearer {}

/**
 * Publishes a lineage event to the Glue Data Catalog. The event describes a run and the datasets that it reads and writes. Glue uses the
 * event to build the lineage graph that you retrieve with `GetLineageNode`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { GlueClient, PostLineageEventCommand } from "@aws-sdk/client-glue"; // ES Modules import
 * // const { GlueClient, PostLineageEventCommand } = require("@aws-sdk/client-glue"); // CommonJS import
 * // import type { GlueClientConfig } from "@aws-sdk/client-glue";
 * const config = {}; // type is GlueClientConfig
 * const client = new GlueClient(config);
 * const input = { // PostLineageEventRequest
 *   Event: "STRING_VALUE", // required
 * };
 * const command = new PostLineageEventCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PostLineageEventCommandInput - {@link PostLineageEventCommandInput}
 * @returns {@link PostLineageEventCommandOutput}
 * @see {@link PostLineageEventCommandInput} for command's `input` shape.
 * @see {@link PostLineageEventCommandOutput} for command's `response` shape.
 * @see {@link GlueClientResolvedConfig | config} for GlueClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Access to a resource was denied.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The `CreatePartitions` API was called on a table that has indexes enabled.
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * An internal service error occurred.
 *
 * @throws {@link InvalidInputException} (client fault)
 *
 * The input provided was not valid.
 *
 * @throws {@link ResourceNumberLimitExceededException} (client fault)
 *
 * A resource numerical limit was exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The throttling threshhold was exceeded.
 *
 * @throws {@link GlueServiceException}
 *
 * Base exception class for all service exceptions from Glue service.
 *
 * @public
 */
export class PostLineageEventCommand extends command<PostLineageEventCommandInput, PostLineageEventCommandOutput>(
  _ep0,
  _mw0,
  "PostLineageEvent",
  PostLineageEvent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PostLineageEventRequest;
      output: {};
    };
    sdk: {
      input: PostLineageEventCommandInput;
      output: PostLineageEventCommandOutput;
    };
  };
}
