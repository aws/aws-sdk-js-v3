// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAliasesRequest, ListAliasesResponse } from "../models/models_0";
import { ListAliases$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAliasesCommand}.
 */
export interface ListAliasesCommandInput extends ListAliasesRequest {}
/**
 * @public
 *
 * The output of {@link ListAliasesCommand}.
 */
export interface ListAliasesCommandOutput extends ListAliasesResponse, __MetadataBearer {}

/**
 * Returns a list of the aliases for an environment of a Gen 3 app.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListAliasesCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListAliasesCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListAliasesRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 * };
 * const command = new ListAliasesCommand(input);
 * const response = await client.send(command);
 * // { // ListAliasesResponse
 * //   Aliases: [ // AliasSummaryList // required
 * //     { // AliasSummary
 * //       AliasName: "STRING_VALUE", // required
 * //       AliasArn: "STRING_VALUE", // required
 * //       Type: "ENVIRONMENT" || "BRANCH" || "PULL_REQUEST", // required
 * //       Url: "STRING_VALUE",
 * //       RoutingConfig: [ // RoutingConfig
 * //         { // RoutingConfigEntry
 * //           DeploymentId: "STRING_VALUE", // required
 * //           Weight: Number("int"), // required
 * //         },
 * //       ],
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAliasesCommandInput - {@link ListAliasesCommandInput}
 * @returns {@link ListAliasesCommandOutput}
 * @see {@link ListAliasesCommandInput} for command's `input` shape.
 * @see {@link ListAliasesCommandOutput} for command's `response` shape.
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
export class ListAliasesCommand extends command<ListAliasesCommandInput, ListAliasesCommandOutput>(
  _ep0,
  _mw0,
  "ListAliases",
  ListAliases$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAliasesRequest;
      output: ListAliasesResponse;
    };
    sdk: {
      input: ListAliasesCommandInput;
      output: ListAliasesCommandOutput;
    };
  };
}
