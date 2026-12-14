// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCodeScansInput, ListCodeScansOutput } from "../models/models_0";
import { ListCodeScans$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCodeScansCommand}.
 */
export interface ListCodeScansCommandInput extends ListCodeScansInput {}
/**
 * @public
 *
 * The output of {@link ListCodeScansCommand}.
 */
export interface ListCodeScansCommandOutput extends ListCodeScansOutput, __MetadataBearer {}

/**
 * <p>Lists customer-visible scans for one environment in descending scanRunId order.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, ListCodeScansCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, ListCodeScansCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // ListCodeScansInput
 *   environmentId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListCodeScansCommand(input);
 * const response = await client.send(command);
 * // { // ListCodeScansOutput
 * //   scans: [ // CodeScanSummaries // required
 * //     { // CodeScanSummary
 * //       scanRunId: "STRING_VALUE", // required
 * //       status: "SUBMITTED" || "WAITING_FOR_BUILD" || "BUILDING" || "WAITING_FOR_SCAN" || "SCANNING" || "SUCCEEDED" || "FAILED", // required
 * //       origin: "MANUAL" || "SCHEDULED", // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       completedAt: new Date("TIMESTAMP"),
 * //       failureMessage: "STRING_VALUE",
 * //       failureStage: "SUBMITTED" || "WAITING_FOR_BUILD" || "BUILDING" || "WAITING_FOR_SCAN" || "SCANNING",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListCodeScansCommandInput - {@link ListCodeScansCommandInput}
 * @returns {@link ListCodeScansCommandOutput}
 * @see {@link ListCodeScansCommandInput} for command's `input` shape.
 * @see {@link ListCodeScansCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource you requested doesn't exist. Check the identifier and try again.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request isn't valid. Check the request parameters and try again.</p>
 *
 * @throws {@link ContinuumServiceException}
 * <p>Base exception class for all service exceptions from Continuum service.</p>
 *
 *
 * @public
 */
export class ListCodeScansCommand extends command<ListCodeScansCommandInput, ListCodeScansCommandOutput>(
  _ep0,
  _mw0,
  "ListCodeScans",
  ListCodeScans$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCodeScansInput;
      output: ListCodeScansOutput;
    };
    sdk: {
      input: ListCodeScansCommandInput;
      output: ListCodeScansCommandOutput;
    };
  };
}
