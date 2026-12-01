// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListConnectionItemsInput, ListConnectionItemsOutput } from "../models/models_0";
import { ListConnectionItems$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListConnectionItemsCommand}.
 */
export interface ListConnectionItemsCommandInput extends ListConnectionItemsInput {}
/**
 * @public
 *
 * The output of {@link ListConnectionItemsCommand}.
 */
export interface ListConnectionItemsCommandOutput extends ListConnectionItemsOutput, __MetadataBearer {}

/**
 * <p>Lists the items that a connection can access, one level at a time, to help you find a document without knowing its URL. The list contains only items that the connection is authorized to access. If more results are available, the response includes <code>nextToken</code>. To get the next page, call this operation again with that token.</p> <p>To list the top level, omit <code>parentId</code>. To list the contents of an item, such as a repository, site, library, or folder, specify its <code>id</code>. You can't list the contents of a <code>FILE</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListConnectionItemsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListConnectionItemsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListConnectionItemsInput
 *   environmentArn: "STRING_VALUE", // required
 *   connectionId: "STRING_VALUE",
 *   providerConfig: { // ConnectionProviderKey Union: only one key present
 *     s3: { // S3ConnectionKey
 *       sourceUri: "STRING_VALUE", // required
 *     },
 *     github: { // GitHubConnectionKey
 *       account: "STRING_VALUE", // required
 *     },
 *     sharepoint: { // SharePointConnectionKey
 *       tenantId: "STRING_VALUE", // required
 *     },
 *   },
 *   parentId: "STRING_VALUE",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListConnectionItemsCommand(input);
 * const response = await client.send(command);
 * // { // ListConnectionItemsOutput
 * //   items: [ // ConnectionItemList // required
 * //     { // ConnectionItem
 * //       id: "STRING_VALUE", // required
 * //       kind: "REPOSITORY" || "SITE" || "LIBRARY" || "FOLDER" || "FILE", // required
 * //       name: "STRING_VALUE", // required
 * //       url: "STRING_VALUE",
 * //       sizeBytes: Number("long"),
 * //       updatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListConnectionItemsCommandInput - {@link ListConnectionItemsCommandInput}
 * @returns {@link ListConnectionItemsCommandOutput}
 * @see {@link ListConnectionItemsCommandInput} for command's `input` shape.
 * @see {@link ListConnectionItemsCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example Browse an S3 connection
 * ```javascript
 * // Lists the prefixes and objects at the top of an S3 connection, named by its source URI.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   providerConfig: {
 *     s3: {
 *       sourceUri: "s3://payments-prod-evidence/pci-dss/"
 *     }
 *   }
 * };
 * const command = new ListConnectionItemsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       id: "eyJsZXZlbCI6ImZvbGRlciJ9",
 *       kind: "FOLDER",
 *       name: "2026"
 *     },
 *     {
 *       id: "eyJsZXZlbCI6ImZpbGUifQ",
 *       kind: "FILE",
 *       name: "scan-report.xml",
 *       sizeBytes: 810,
 *       url: "s3://payments-prod-evidence/pci-dss/scan-report.xml"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListConnectionItemsCommand extends command<ListConnectionItemsCommandInput, ListConnectionItemsCommandOutput>(
  _ep0,
  _mw0,
  "ListConnectionItems",
  ListConnectionItems$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListConnectionItemsInput;
      output: ListConnectionItemsOutput;
    };
    sdk: {
      input: ListConnectionItemsCommandInput;
      output: ListConnectionItemsCommandOutput;
    };
  };
}
