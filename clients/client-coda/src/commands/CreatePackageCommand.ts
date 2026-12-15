// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreatePackageInput, CreatePackageOutput } from "../models/models_0";
import { CreatePackage$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreatePackageCommand}.
 */
export interface CreatePackageCommandInput extends CreatePackageInput {}
/**
 * @public
 *
 * The output of {@link CreatePackageCommand}.
 */
export interface CreatePackageCommandOutput extends CreatePackageOutput, __MetadataBearer {}

/**
 * <p>Creates a package bundling one or more capabilities.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, CreatePackageCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, CreatePackageCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // CreatePackageInput
 *   ClientToken: "STRING_VALUE",
 *   Name: "STRING_VALUE", // required
 *   CapabilityArns: [ // CapabilityArnList // required
 *     "STRING_VALUE",
 *   ],
 *   Description: "STRING_VALUE",
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreatePackageCommand(input);
 * const response = await client.send(command);
 * // { // CreatePackageOutput
 * //   Package: { // PackageDetail
 * //     PackageArn: "STRING_VALUE", // required
 * //     OwnerType: "SERVICE_PROVIDER" || "AWS_MANAGED", // required
 * //     Name: "STRING_VALUE", // required
 * //     Description: "STRING_VALUE",
 * //     CapabilityArns: [ // CapabilityArnList // required
 * //       "STRING_VALUE",
 * //     ],
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     UpdatedAt: new Date("TIMESTAMP"), // required
 * //     Tags: { // TagMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param CreatePackageCommandInput - {@link CreatePackageCommandInput}
 * @returns {@link CreatePackageCommandOutput}
 * @see {@link CreatePackageCommandInput} for command's `input` shape.
 * @see {@link CreatePackageCommandOutput} for command's `response` shape.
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
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The request was rejected because it referenced a resource that does not exist.</p>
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
export class CreatePackageCommand extends command<CreatePackageCommandInput, CreatePackageCommandOutput>(
  _ep0,
  _mw0,
  "CreatePackage",
  CreatePackage$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreatePackageInput;
      output: CreatePackageOutput;
    };
    sdk: {
      input: CreatePackageCommandInput;
      output: CreatePackageCommandOutput;
    };
  };
}
