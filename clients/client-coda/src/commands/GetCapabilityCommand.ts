// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCapabilityInput, GetCapabilityOutput } from "../models/models_0";
import { GetCapability$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCapabilityCommand}.
 */
export interface GetCapabilityCommandInput extends GetCapabilityInput {}
/**
 * @public
 *
 * The output of {@link GetCapabilityCommand}.
 */
export interface GetCapabilityCommandOutput extends GetCapabilityOutput, __MetadataBearer {}

/**
 * <p>Returns the specified capability.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, GetCapabilityCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, GetCapabilityCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // GetCapabilityInput
 *   CapabilityArn: "STRING_VALUE", // required
 * };
 * const command = new GetCapabilityCommand(input);
 * const response = await client.send(command);
 * // { // GetCapabilityOutput
 * //   Capability: { // CapabilityDetail
 * //     CapabilityArn: "STRING_VALUE", // required
 * //     OwnerType: "SERVICE_PROVIDER" || "AWS_MANAGED", // required
 * //     Name: "STRING_VALUE", // required
 * //     Description: "STRING_VALUE",
 * //     Type: "DELEGATION_AND_ACCESS" || "DELEGATION_ONLY", // required
 * //     DefaultRoleName: "STRING_VALUE",
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     UpdatedAt: new Date("TIMESTAMP"), // required
 * //     ManagedPolicyArns: [ // ManagedPolicyArnList
 * //       "STRING_VALUE",
 * //     ],
 * //     PolicyDocument: "STRING_VALUE",
 * //     ParameterDefinitions: [ // CapabilityParameterDefinitionList
 * //       { // CapabilityParameterDefinition
 * //         Name: "STRING_VALUE", // required
 * //         Type: "STRING" || "NUMBER" || "BOOLEAN", // required
 * //         Description: "STRING_VALUE", // required
 * //         IsRequired: true || false, // required
 * //         Source: "SERVICE_PROVIDER", // required
 * //       },
 * //     ],
 * //     Tags: { // TagMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetCapabilityCommandInput - {@link GetCapabilityCommandInput}
 * @returns {@link GetCapabilityCommandOutput}
 * @see {@link GetCapabilityCommandInput} for command's `input` shape.
 * @see {@link GetCapabilityCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected server-side error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The request was rejected because it referenced a resource that does not exist.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was rejected because of throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request was rejected because the input is not valid.</p>
 *
 * @throws {@link CODAServiceException}
 * <p>Base exception class for all service exceptions from CODA service.</p>
 *
 *
 * @public
 */
export class GetCapabilityCommand extends command<GetCapabilityCommandInput, GetCapabilityCommandOutput>(
  _ep0,
  _mw0,
  "GetCapability",
  GetCapability$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCapabilityInput;
      output: GetCapabilityOutput;
    };
    sdk: {
      input: GetCapabilityCommandInput;
      output: GetCapabilityCommandOutput;
    };
  };
}
