// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListIntegrationTypesRequest, ListIntegrationTypesResponse } from "../models/models_0";
import { ListIntegrationTypes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListIntegrationTypesCommand}.
 */
export interface ListIntegrationTypesCommandInput extends ListIntegrationTypesRequest {}
/**
 * @public
 *
 * The output of {@link ListIntegrationTypesCommand}.
 */
export interface ListIntegrationTypesCommandOutput extends ListIntegrationTypesResponse, __MetadataBearer {}

/**
 * <p>Returns a list of the available integrations.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListIntegrationTypesCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListIntegrationTypesCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListIntegrationTypesRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListIntegrationTypesCommand(input);
 * const response = await client.send(command);
 * // { // ListIntegrationTypesResponse
 * //   IntegrationTypes: [ // IntegrationTypeList // required
 * //     { // IntegrationType
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       EnvironmentVariables: [ // IntegrationEnvironmentVariableDescriptorList // required
 * //         { // IntegrationEnvironmentVariableDescriptor
 * //           Key: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListIntegrationTypesCommandInput - {@link ListIntegrationTypesCommandInput}
 * @returns {@link ListIntegrationTypesCommandOutput}
 * @see {@link ListIntegrationTypesCommandInput} for command's `input` shape.
 * @see {@link ListIntegrationTypesCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class ListIntegrationTypesCommand extends command<ListIntegrationTypesCommandInput, ListIntegrationTypesCommandOutput>(
  _ep0,
  _mw0,
  "ListIntegrationTypes",
  ListIntegrationTypes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListIntegrationTypesRequest;
      output: ListIntegrationTypesResponse;
    };
    sdk: {
      input: ListIntegrationTypesCommandInput;
      output: ListIntegrationTypesCommandOutput;
    };
  };
}
