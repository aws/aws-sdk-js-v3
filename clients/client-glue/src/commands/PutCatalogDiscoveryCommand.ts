// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutCatalogDiscoveryInput, PutCatalogDiscoveryOutput } from "../models/models_3";
import { PutCatalogDiscovery$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutCatalogDiscoveryCommand}.
 */
export interface PutCatalogDiscoveryCommandInput extends PutCatalogDiscoveryInput {}
/**
 * @public
 *
 * The output of {@link PutCatalogDiscoveryCommand}.
 */
export interface PutCatalogDiscoveryCommandOutput extends PutCatalogDiscoveryOutput, __MetadataBearer {}

/**
 * Turns business context and search on or off for the Glue Data Catalog in your account. Set `Mode` to `OPTED_IN` to turn it on, or to
 * `OPTED_OUT` to turn it off.
 *
 * A call with the mode that is already set has no effect, unless the last change failed. In that case the call runs the change again. If
 * an earlier change is still in progress, the call fails with a `ConflictException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { GlueClient, PutCatalogDiscoveryCommand } from "@aws-sdk/client-glue"; // ES Modules import
 * // const { GlueClient, PutCatalogDiscoveryCommand } = require("@aws-sdk/client-glue"); // CommonJS import
 * // import type { GlueClientConfig } from "@aws-sdk/client-glue";
 * const config = {}; // type is GlueClientConfig
 * const client = new GlueClient(config);
 * const input = { // PutCatalogDiscoveryInput
 *   Mode: "OPTED_IN" || "OPTED_OUT",
 * };
 * const command = new PutCatalogDiscoveryCommand(input);
 * const response = await client.send(command);
 * // { // PutCatalogDiscoveryOutput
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
 * @param PutCatalogDiscoveryCommandInput - {@link PutCatalogDiscoveryCommandInput}
 * @returns {@link PutCatalogDiscoveryCommandOutput}
 * @see {@link PutCatalogDiscoveryCommandInput} for command's `input` shape.
 * @see {@link PutCatalogDiscoveryCommandOutput} for command's `response` shape.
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
export class PutCatalogDiscoveryCommand extends command<PutCatalogDiscoveryCommandInput, PutCatalogDiscoveryCommandOutput>(
  _ep0,
  _mw0,
  "PutCatalogDiscovery",
  PutCatalogDiscovery$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutCatalogDiscoveryInput;
      output: PutCatalogDiscoveryOutput;
    };
    sdk: {
      input: PutCatalogDiscoveryCommandInput;
      output: PutCatalogDiscoveryCommandOutput;
    };
  };
}
