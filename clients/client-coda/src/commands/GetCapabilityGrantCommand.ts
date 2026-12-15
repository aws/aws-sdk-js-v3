// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCapabilityGrantInput, GetCapabilityGrantOutput } from "../models/models_0";
import { GetCapabilityGrant$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCapabilityGrantCommand}.
 */
export interface GetCapabilityGrantCommandInput extends GetCapabilityGrantInput {}
/**
 * @public
 *
 * The output of {@link GetCapabilityGrantCommand}.
 */
export interface GetCapabilityGrantCommandOutput extends GetCapabilityGrantOutput, __MetadataBearer {}

/**
 * <p>Returns the specified capability grant.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, GetCapabilityGrantCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, GetCapabilityGrantCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // GetCapabilityGrantInput
 *   CapabilityGrantArn: "STRING_VALUE", // required
 * };
 * const command = new GetCapabilityGrantCommand(input);
 * const response = await client.send(command);
 * // { // GetCapabilityGrantOutput
 * //   CapabilityGrant: { // CapabilityGrantDetail
 * //     CapabilityGrantArn: "STRING_VALUE", // required
 * //     DelegationArn: "STRING_VALUE", // required
 * //     CapabilityArn: "STRING_VALUE", // required
 * //     LinkedAccountArn: "STRING_VALUE", // required
 * //     Type: "DELEGATION_AND_ACCESS" || "DELEGATION_ONLY", // required
 * //     Status: "ACTIVE" || "FAILED" || "INACTIVE" || "REVOKED" || "SUSPENDED", // required
 * //     ExpiresAt: new Date("TIMESTAMP"), // required
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     UpdatedAt: new Date("TIMESTAMP"), // required
 * //     RoleArn: "STRING_VALUE",
 * //     Parameters: [ // ParameterValueList
 * //       { // ParameterValue
 * //         Name: "STRING_VALUE", // required
 * //         Value: "STRING_VALUE", // required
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
 * @param GetCapabilityGrantCommandInput - {@link GetCapabilityGrantCommandInput}
 * @returns {@link GetCapabilityGrantCommandOutput}
 * @see {@link GetCapabilityGrantCommandInput} for command's `input` shape.
 * @see {@link GetCapabilityGrantCommandOutput} for command's `response` shape.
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
export class GetCapabilityGrantCommand extends command<GetCapabilityGrantCommandInput, GetCapabilityGrantCommandOutput>(
  _ep0,
  _mw0,
  "GetCapabilityGrant",
  GetCapabilityGrant$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCapabilityGrantInput;
      output: GetCapabilityGrantOutput;
    };
    sdk: {
      input: GetCapabilityGrantCommandInput;
      output: GetCapabilityGrantCommandOutput;
    };
  };
}
