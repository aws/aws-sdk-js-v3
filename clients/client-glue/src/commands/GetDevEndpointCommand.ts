// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetDevEndpointRequest, GetDevEndpointResponse } from "../models/models_2";
import { GetDevEndpoint$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetDevEndpointCommand}.
 */
export interface GetDevEndpointCommandInput extends GetDevEndpointRequest {}
/**
 * @public
 *
 * The output of {@link GetDevEndpointCommand}.
 */
export interface GetDevEndpointCommandOutput extends GetDevEndpointResponse, __MetadataBearer {}

/**
 * <p>Retrieves information about a specified development endpoint.</p>
 *          <note>
 *             <p>When you create a development endpoint in a virtual private cloud (VPC), Glue returns only
 *         a private IP address, and the public IP address field is not populated. When you create a
 *         non-VPC development endpoint, Glue returns only a public IP address.</p>
 *          </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { GlueClient, GetDevEndpointCommand } from "@aws-sdk/client-glue"; // ES Modules import
 * // const { GlueClient, GetDevEndpointCommand } = require("@aws-sdk/client-glue"); // CommonJS import
 * // import type { GlueClientConfig } from "@aws-sdk/client-glue";
 * const config = {}; // type is GlueClientConfig
 * const client = new GlueClient(config);
 * const input = { // GetDevEndpointRequest
 *   EndpointName: "STRING_VALUE", // required
 * };
 * const command = new GetDevEndpointCommand(input);
 * const response = await client.send(command);
 * // { // GetDevEndpointResponse
 * //   DevEndpoint: { // DevEndpoint
 * //     EndpointName: "STRING_VALUE",
 * //     RoleArn: "STRING_VALUE",
 * //     SecurityGroupIds: [ // StringList
 * //       "STRING_VALUE",
 * //     ],
 * //     SubnetId: "STRING_VALUE",
 * //     YarnEndpointAddress: "STRING_VALUE",
 * //     PrivateAddress: "STRING_VALUE",
 * //     ZeppelinRemoteSparkInterpreterPort: Number("int"),
 * //     PublicAddress: "STRING_VALUE",
 * //     Status: "STRING_VALUE",
 * //     WorkerType: "Standard" || "G.1X" || "G.2X" || "G.4X" || "G.8X" || "G.025X" || "Z.2X" || "G.12X" || "G.16X" || "R.1X" || "R.2X" || "R.4X" || "R.8X" || "G.1X.GRAVITON" || "G.2X.GRAVITON" || "G.4X.GRAVITON" || "G.8X.GRAVITON" || "G.12X.GRAVITON" || "G.16X.GRAVITON" || "R.1X.GRAVITON" || "R.2X.GRAVITON" || "R.4X.GRAVITON" || "R.8X.GRAVITON",
 * //     GlueVersion: "STRING_VALUE",
 * //     NumberOfWorkers: Number("int"),
 * //     NumberOfNodes: Number("int"),
 * //     AvailabilityZone: "STRING_VALUE",
 * //     VpcId: "STRING_VALUE",
 * //     ExtraPythonLibsS3Path: "STRING_VALUE",
 * //     ExtraJarsS3Path: "STRING_VALUE",
 * //     FailureReason: "STRING_VALUE",
 * //     LastUpdateStatus: "STRING_VALUE",
 * //     CreatedTimestamp: new Date("TIMESTAMP"),
 * //     LastModifiedTimestamp: new Date("TIMESTAMP"),
 * //     PublicKey: "STRING_VALUE",
 * //     PublicKeys: [ // PublicKeysList
 * //       "STRING_VALUE",
 * //     ],
 * //     SecurityConfiguration: "STRING_VALUE",
 * //     Arguments: { // MapValue
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetDevEndpointCommandInput - {@link GetDevEndpointCommandInput}
 * @returns {@link GetDevEndpointCommandOutput}
 * @see {@link GetDevEndpointCommandInput} for command's `input` shape.
 * @see {@link GetDevEndpointCommandOutput} for command's `response` shape.
 * @see {@link GlueClientResolvedConfig | config} for GlueClient's `config` shape.
 *
 * @throws {@link EntityNotFoundException} (client fault)
 *  <p>A specified entity does not exist</p>
 *
 * @throws {@link InternalServiceException} (server fault)
 *  <p>An internal service error occurred.</p>
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The input provided was not valid.</p>
 *
 * @throws {@link OperationTimeoutException} (client fault)
 *  <p>The operation timed out.</p>
 *
 * @throws {@link GlueServiceException}
 * <p>Base exception class for all service exceptions from Glue service.</p>
 *
 *
 * @public
 */
export class GetDevEndpointCommand extends command<GetDevEndpointCommandInput, GetDevEndpointCommandOutput>(
  _ep0,
  _mw0,
  "GetDevEndpoint",
  GetDevEndpoint$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDevEndpointRequest;
      output: GetDevEndpointResponse;
    };
    sdk: {
      input: GetDevEndpointCommandInput;
      output: GetDevEndpointCommandOutput;
    };
  };
}
