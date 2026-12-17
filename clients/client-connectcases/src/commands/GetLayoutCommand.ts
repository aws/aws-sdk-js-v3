// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetLayoutRequest, GetLayoutResponse } from "../models/models_0";
import { GetLayout$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetLayoutCommand}.
 */
export interface GetLayoutCommandInput extends GetLayoutRequest {}
/**
 * @public
 *
 * The output of {@link GetLayoutCommand}.
 */
export interface GetLayoutCommandOutput extends GetLayoutResponse, __MetadataBearer {}

/**
 * Returns the details for the requested layout.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectCasesClient, GetLayoutCommand } from "@aws-sdk/client-connectcases"; // ES Modules import
 * // const { ConnectCasesClient, GetLayoutCommand } = require("@aws-sdk/client-connectcases"); // CommonJS import
 * // import type { ConnectCasesClientConfig } from "@aws-sdk/client-connectcases";
 * const config = {}; // type is ConnectCasesClientConfig
 * const client = new ConnectCasesClient(config);
 * const input = { // GetLayoutRequest
 *   domainId: "STRING_VALUE", // required
 *   layoutId: "STRING_VALUE", // required
 *   identifierType: "STRING_VALUE",
 * };
 * const command = new GetLayoutCommand(input);
 * const response = await client.send(command);
 * // { // GetLayoutResponse
 * //   layoutId: "STRING_VALUE", // required
 * //   layoutArn: "STRING_VALUE", // required
 * //   name: "STRING_VALUE", // required
 * //   content: { // LayoutContent Union: only one key present
 * //     basic: { // BasicLayout
 * //       topPanel: { // LayoutSections
 * //         sections: [ // SectionsList
 * //           { // Section Union: only one key present
 * //             fieldGroup: { // FieldGroup
 * //               name: "STRING_VALUE",
 * //               fields: [ // FieldList // required
 * //                 { // FieldItem
 * //                   id: "STRING_VALUE",
 * //                   name: "STRING_VALUE",
 * //                 },
 * //               ],
 * //             },
 * //           },
 * //         ],
 * //       },
 * //       moreInfo: {
 * //         sections: [
 * //           {//  Union: only one key present
 * //             fieldGroup: {
 * //               name: "STRING_VALUE",
 * //               fields: [ // required
 * //                 {
 * //                   id: "STRING_VALUE",
 * //                   name: "STRING_VALUE",
 * //                 },
 * //               ],
 * //             },
 * //           },
 * //         ],
 * //       },
 * //     },
 * //   },
 * //   tags: { // Tags
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * //   deleted: true || false,
 * //   createdTime: new Date("TIMESTAMP"),
 * //   lastModifiedTime: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetLayoutCommandInput - {@link GetLayoutCommandInput}
 * @returns {@link GetLayoutCommandOutput}
 * @see {@link GetLayoutCommandInput} for command's `input` shape.
 * @see {@link GetLayoutCommandOutput} for command's `response` shape.
 * @see {@link ConnectCasesClientResolvedConfig | config} for ConnectCasesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * We couldn't process your request because of an issue with the server. Try again later.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * We couldn't find the requested resource. Check that your resources exists and were created in the same Amazon Web Services Region as
 * your request, and try your request again.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The rate has been exceeded for this API. Please try again after a few minutes.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request isn't valid. Check the syntax and try again.
 *
 * @throws {@link ConnectCasesServiceException}
 *
 * Base exception class for all service exceptions from ConnectCases service.
 *
 * @public
 */
export class GetLayoutCommand extends command<GetLayoutCommandInput, GetLayoutCommandOutput>(
  _ep0,
  _mw0,
  "GetLayout",
  GetLayout$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetLayoutRequest;
      output: GetLayoutResponse;
    };
    sdk: {
      input: GetLayoutCommandInput;
      output: GetLayoutCommandOutput;
    };
  };
}
