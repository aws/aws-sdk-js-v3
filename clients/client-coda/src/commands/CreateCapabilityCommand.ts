// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateCapabilityInput, CreateCapabilityOutput } from "../models/models_0";
import { CreateCapability$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateCapabilityCommand}.
 */
export interface CreateCapabilityCommandInput extends CreateCapabilityInput {}
/**
 * @public
 *
 * The output of {@link CreateCapabilityCommand}.
 */
export interface CreateCapabilityCommandOutput extends CreateCapabilityOutput, __MetadataBearer {}

/**
 * <p>Creates a capability: a permission template that you can bundle in a package and delegate. If the request would exceed your quota for capabilities, the operation fails with <code>ServiceQuotaExceededException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, CreateCapabilityCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, CreateCapabilityCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // CreateCapabilityInput
 *   ClientToken: "STRING_VALUE",
 *   Name: "STRING_VALUE", // required
 *   Type: "DELEGATION_AND_ACCESS" || "DELEGATION_ONLY", // required
 *   Description: "STRING_VALUE",
 *   DefaultRoleName: "STRING_VALUE",
 *   ManagedPolicyArns: [ // ManagedPolicyArnList
 *     "STRING_VALUE",
 *   ],
 *   PolicyDocument: "STRING_VALUE",
 *   ParameterDefinitions: [ // CapabilityParameterDefinitionList
 *     { // CapabilityParameterDefinition
 *       Name: "STRING_VALUE", // required
 *       Type: "STRING" || "NUMBER" || "BOOLEAN", // required
 *       Description: "STRING_VALUE", // required
 *       IsRequired: true || false, // required
 *       Source: "SERVICE_PROVIDER", // required
 *     },
 *   ],
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateCapabilityCommand(input);
 * const response = await client.send(command);
 * // { // CreateCapabilityOutput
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
 * @param CreateCapabilityCommandInput - {@link CreateCapabilityCommandInput}
 * @returns {@link CreateCapabilityCommandOutput}
 * @see {@link CreateCapabilityCommandInput} for command's `input` shape.
 * @see {@link CreateCapabilityCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request was rejected because it conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected server-side error.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request was rejected because it would exceed a service quota.</p>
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
export class CreateCapabilityCommand extends command<CreateCapabilityCommandInput, CreateCapabilityCommandOutput>(
  _ep0,
  _mw0,
  "CreateCapability",
  CreateCapability$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateCapabilityInput;
      output: CreateCapabilityOutput;
    };
    sdk: {
      input: CreateCapabilityCommandInput;
      output: CreateCapabilityCommandOutput;
    };
  };
}
