// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCatalogDiscoveryInput, GetCatalogDiscoveryOutput } from "../models/models_1";
import { GetCatalogDiscovery$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCatalogDiscoveryCommand}.
 */
export interface GetCatalogDiscoveryCommandInput extends GetCatalogDiscoveryInput {}
/**
 * @public
 *
 * The output of {@link GetCatalogDiscoveryCommand}.
 */
export interface GetCatalogDiscoveryCommandOutput extends GetCatalogDiscoveryOutput, __MetadataBearer {}

/**
 * <p>Retrieves the catalog discovery mode for the Glue Data Catalog in your account, and any problems with the last change to it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { GlueClient, GetCatalogDiscoveryCommand } from "@aws-sdk/client-glue"; // ES Modules import
 * // const { GlueClient, GetCatalogDiscoveryCommand } = require("@aws-sdk/client-glue"); // CommonJS import
 * // import type { GlueClientConfig } from "@aws-sdk/client-glue";
 * const config = {}; // type is GlueClientConfig
 * const client = new GlueClient(config);
 * const input = {};
 * const command = new GetCatalogDiscoveryCommand(input);
 * const response = await client.send(command);
 * // { // GetCatalogDiscoveryOutput
 * //   Mode: "OPTED_IN" || "OPTED_OUT",
 * //   Errors: [ // CatalogDiscoveryErrors
 * //     { // CatalogDiscoveryError
 * //       ErrorCode: "STRING_VALUE",
 * //       ErrorMessage: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetCatalogDiscoveryCommandInput - {@link GetCatalogDiscoveryCommandInput}
 * @returns {@link GetCatalogDiscoveryCommandOutput}
 * @see {@link GetCatalogDiscoveryCommandInput} for command's `input` shape.
 * @see {@link GetCatalogDiscoveryCommandOutput} for command's `response` shape.
 * @see {@link GlueClientResolvedConfig | config} for GlueClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access to a resource was denied.</p>
 *
 * @throws {@link InternalServiceException} (server fault)
 *  <p>An internal service error occurred.</p>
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
export class GetCatalogDiscoveryCommand extends command<GetCatalogDiscoveryCommandInput, GetCatalogDiscoveryCommandOutput>(
  _ep0,
  _mw0,
  "GetCatalogDiscovery",
  GetCatalogDiscovery$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetCatalogDiscoveryOutput;
    };
    sdk: {
      input: GetCatalogDiscoveryCommandInput;
      output: GetCatalogDiscoveryCommandOutput;
    };
  };
}
