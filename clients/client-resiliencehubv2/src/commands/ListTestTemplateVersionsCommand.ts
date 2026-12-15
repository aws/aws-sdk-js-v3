// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListTestTemplateVersionsRequest, ListTestTemplateVersionsResponse } from "../models/models_0";
import { ListTestTemplateVersions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListTestTemplateVersionsCommand}.
 */
export interface ListTestTemplateVersionsCommandInput extends ListTestTemplateVersionsRequest {}
/**
 * @public
 *
 * The output of {@link ListTestTemplateVersionsCommand}.
 */
export interface ListTestTemplateVersionsCommandOutput extends ListTestTemplateVersionsResponse, __MetadataBearer {}

/**
 * <p>Lists the versions of a test template. We recommend using pagination to ensure that the operation returns quickly and successfully.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Resiliencehubv2Client, ListTestTemplateVersionsCommand } from "@aws-sdk/client-resiliencehubv2"; // ES Modules import
 * // const { Resiliencehubv2Client, ListTestTemplateVersionsCommand } = require("@aws-sdk/client-resiliencehubv2"); // CommonJS import
 * // import type { Resiliencehubv2ClientConfig } from "@aws-sdk/client-resiliencehubv2";
 * const config = {}; // type is Resiliencehubv2ClientConfig
 * const client = new Resiliencehubv2Client(config);
 * const input = { // ListTestTemplateVersionsRequest
 *   testTemplateArn: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListTestTemplateVersionsCommand(input);
 * const response = await client.send(command);
 * // { // ListTestTemplateVersionsResponse
 * //   testTemplateVersions: [ // TestTemplateVersionSummaryList // required
 * //     { // TestTemplateVersionSummary
 * //       testTemplateArn: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       description: "STRING_VALUE",
 * //       versionDescription: "STRING_VALUE",
 * //       versionCreatedAt: new Date("TIMESTAMP"),
 * //       version: "STRING_VALUE",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListTestTemplateVersionsCommandInput - {@link ListTestTemplateVersionsCommandInput}
 * @returns {@link ListTestTemplateVersionsCommandOutput}
 * @see {@link ListTestTemplateVersionsCommandInput} for command's `input` shape.
 * @see {@link ListTestTemplateVersionsCommandOutput} for command's `response` shape.
 * @see {@link Resiliencehubv2ClientResolvedConfig | config} for Resiliencehubv2Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access denied — caller lacks required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>Internal service error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>Resource not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>Too many requests — rate limit exceeded.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Validation error — invalid input parameters.</p>
 *
 * @throws {@link Resiliencehubv2ServiceException}
 * <p>Base exception class for all service exceptions from Resiliencehubv2 service.</p>
 *
 *
 * @public
 */
export class ListTestTemplateVersionsCommand extends command<ListTestTemplateVersionsCommandInput, ListTestTemplateVersionsCommandOutput>(
  _ep0,
  _mw0,
  "ListTestTemplateVersions",
  ListTestTemplateVersions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListTestTemplateVersionsRequest;
      output: ListTestTemplateVersionsResponse;
    };
    sdk: {
      input: ListTestTemplateVersionsCommandInput;
      output: ListTestTemplateVersionsCommandOutput;
    };
  };
}
