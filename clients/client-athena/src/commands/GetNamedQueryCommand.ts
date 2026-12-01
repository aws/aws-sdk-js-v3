// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetNamedQueryInput, GetNamedQueryOutput } from "../models/models_0";
import { GetNamedQuery$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetNamedQueryCommand}.
 */
export interface GetNamedQueryCommandInput extends GetNamedQueryInput {}
/**
 * @public
 *
 * The output of {@link GetNamedQueryCommand}.
 */
export interface GetNamedQueryCommandOutput extends GetNamedQueryOutput, __MetadataBearer {}

/**
 * <p>Returns information about a single query. Requires that you have access to the
 *             workgroup in which the query was saved.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AthenaClient, GetNamedQueryCommand } from "@aws-sdk/client-athena"; // ES Modules import
 * // const { AthenaClient, GetNamedQueryCommand } = require("@aws-sdk/client-athena"); // CommonJS import
 * // import type { AthenaClientConfig } from "@aws-sdk/client-athena";
 * const config = {}; // type is AthenaClientConfig
 * const client = new AthenaClient(config);
 * const input = { // GetNamedQueryInput
 *   NamedQueryId: "STRING_VALUE", // required
 * };
 * const command = new GetNamedQueryCommand(input);
 * const response = await client.send(command);
 * // { // GetNamedQueryOutput
 * //   NamedQuery: { // NamedQuery
 * //     Name: "STRING_VALUE", // required
 * //     Description: "STRING_VALUE",
 * //     Database: "STRING_VALUE", // required
 * //     QueryString: "STRING_VALUE", // required
 * //     NamedQueryId: "STRING_VALUE",
 * //     WorkGroup: "STRING_VALUE",
 * //     CompatibilityResult: { // NamedQueryCompatibilityResult
 * //       Id: "STRING_VALUE",
 * //       TargetQuery: "STRING_VALUE",
 * //       Status: "SUCCEEDED" || "FAILED",
 * //       Confidence: "NO_TRANSLATION_NEEDED" || "TRANSLATED_TO_TARGET_DIALECT" || "TRANSLATION_NEEDS_HUMAN_REVIEW",
 * //       ResultSummary: "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetNamedQueryCommandInput - {@link GetNamedQueryCommandInput}
 * @returns {@link GetNamedQueryCommandOutput}
 * @see {@link GetNamedQueryCommandInput} for command's `input` shape.
 * @see {@link GetNamedQueryCommandOutput} for command's `response` shape.
 * @see {@link AthenaClientResolvedConfig | config} for AthenaClient's `config` shape.
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>Indicates a platform issue, which may be due to a transient condition or
 *             outage.</p>
 *
 * @throws {@link InvalidRequestException} (client fault)
 *  <p>Indicates that something is wrong with the input to the request. For example, a
 *             required parameter may be missing or out of range.</p>
 *
 * @throws {@link AthenaServiceException}
 * <p>Base exception class for all service exceptions from Athena service.</p>
 *
 *
 * @public
 */
export class GetNamedQueryCommand extends command<GetNamedQueryCommandInput, GetNamedQueryCommandOutput>(
  _ep0,
  _mw0,
  "GetNamedQuery",
  GetNamedQuery$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetNamedQueryInput;
      output: GetNamedQueryOutput;
    };
    sdk: {
      input: GetNamedQueryCommandInput;
      output: GetNamedQueryCommandOutput;
    };
  };
}
