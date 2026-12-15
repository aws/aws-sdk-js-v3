// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  GetEnvironmentsForNetworkConnectorRequest,
  GetEnvironmentsForNetworkConnectorResponse,
} from "../models/models_0";
import { GetEnvironmentsForNetworkConnector$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetEnvironmentsForNetworkConnectorCommand}.
 */
export interface GetEnvironmentsForNetworkConnectorCommandInput extends GetEnvironmentsForNetworkConnectorRequest {}
/**
 * @public
 *
 * The output of {@link GetEnvironmentsForNetworkConnectorCommand}.
 */
export interface GetEnvironmentsForNetworkConnectorCommandOutput extends GetEnvironmentsForNetworkConnectorResponse, __MetadataBearer {}

/**
 * Returns a list of the environments that have a network connector.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetEnvironmentsForNetworkConnectorCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetEnvironmentsForNetworkConnectorCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetEnvironmentsForNetworkConnectorRequest
 *   NetworkConnectorName: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new GetEnvironmentsForNetworkConnectorCommand(input);
 * const response = await client.send(command);
 * // { // GetEnvironmentsForNetworkConnectorResponse
 * //   ConnectorReferences: [ // ConnectorReferenceSummaryList // required
 * //     { // ConnectorReferenceSummary
 * //       EnvironmentName: "STRING_VALUE", // required
 * //       EnvironmentArn: "STRING_VALUE", // required
 * //       AppName: "STRING_VALUE", // required
 * //       AppArn: "STRING_VALUE", // required
 * //       ConnectionTypes: [ // ConnectionTypeList // required
 * //         "BUILD" || "COMPUTE",
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetEnvironmentsForNetworkConnectorCommandInput - {@link GetEnvironmentsForNetworkConnectorCommandInput}
 * @returns {@link GetEnvironmentsForNetworkConnectorCommandOutput}
 * @see {@link GetEnvironmentsForNetworkConnectorCommandInput} for command's `input` shape.
 * @see {@link GetEnvironmentsForNetworkConnectorCommandOutput} for command's `response` shape.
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
export class GetEnvironmentsForNetworkConnectorCommand extends command<GetEnvironmentsForNetworkConnectorCommandInput, GetEnvironmentsForNetworkConnectorCommandOutput>(
  _ep0,
  _mw0,
  "GetEnvironmentsForNetworkConnector",
  GetEnvironmentsForNetworkConnector$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetEnvironmentsForNetworkConnectorRequest;
      output: GetEnvironmentsForNetworkConnectorResponse;
    };
    sdk: {
      input: GetEnvironmentsForNetworkConnectorCommandInput;
      output: GetEnvironmentsForNetworkConnectorCommandOutput;
    };
  };
}
