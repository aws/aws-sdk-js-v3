// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetLineageNodeRequest, GetLineageNodeResponse } from "../models/models_2";
import { GetLineageNode$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetLineageNodeCommand}.
 */
export interface GetLineageNodeCommandInput extends GetLineageNodeRequest {}
/**
 * @public
 *
 * The output of {@link GetLineageNodeCommand}.
 */
export interface GetLineageNodeCommandOutput extends GetLineageNodeResponse, __MetadataBearer {}

/**
 * <p>Retrieves a lineage node from the Glue Data Catalog, with the nodes immediately upstream and downstream of it. A node represents one dataset or one run in the lineage graph.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { GlueClient, GetLineageNodeCommand } from "@aws-sdk/client-glue"; // ES Modules import
 * // const { GlueClient, GetLineageNodeCommand } = require("@aws-sdk/client-glue"); // CommonJS import
 * // import type { GlueClientConfig } from "@aws-sdk/client-glue";
 * const config = {}; // type is GlueClientConfig
 * const client = new GlueClient(config);
 * const input = { // GetLineageNodeRequest
 *   Identifier: "STRING_VALUE", // required
 * };
 * const command = new GetLineageNodeCommand(input);
 * const response = await client.send(command);
 * // { // GetLineageNodeResponse
 * //   Id: "STRING_VALUE", // required
 * //   TypeName: "STRING_VALUE", // required
 * //   SourceIdentifier: "STRING_VALUE",
 * //   EventTimestamp: new Date("TIMESTAMP"),
 * //   Name: "STRING_VALUE",
 * //   Description: "STRING_VALUE",
 * //   UpstreamNodes: [ // LineageNodeReferenceList
 * //     { // LineageNodeReference
 * //       Id: "STRING_VALUE",
 * //     },
 * //   ],
 * //   DownstreamNodes: [
 * //     {
 * //       Id: "STRING_VALUE",
 * //     },
 * //   ],
 * //   FormsOutput: [ // LineageFormList
 * //     { // LineageForm
 * //       TypeName: "STRING_VALUE",
 * //       Content: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetLineageNodeCommandInput - {@link GetLineageNodeCommandInput}
 * @returns {@link GetLineageNodeCommandOutput}
 * @see {@link GetLineageNodeCommandInput} for command's `input` shape.
 * @see {@link GetLineageNodeCommandOutput} for command's `response` shape.
 * @see {@link GlueClientResolvedConfig | config} for GlueClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access to a resource was denied.</p>
 *
 * @throws {@link EntityNotFoundException} (client fault)
 *  <p>A specified entity does not exist</p>
 *
 * @throws {@link InternalServiceException} (server fault)
 *  <p>An internal service error occurred.</p>
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The input provided was not valid.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The throttling threshhold was exceeded.</p>
 *
 * @throws {@link GlueServiceException}
 * <p>Base exception class for all service exceptions from Glue service.</p>
 *
 *
 * @public
 */
export class GetLineageNodeCommand extends command<GetLineageNodeCommandInput, GetLineageNodeCommandOutput>(
  _ep0,
  _mw0,
  "GetLineageNode",
  GetLineageNode$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetLineageNodeRequest;
      output: GetLineageNodeResponse;
    };
    sdk: {
      input: GetLineageNodeCommandInput;
      output: GetLineageNodeCommandOutput;
    };
  };
}
