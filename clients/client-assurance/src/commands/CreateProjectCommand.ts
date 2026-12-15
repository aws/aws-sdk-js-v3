// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateProjectInput, CreateProjectOutput } from "../models/models_0";
import { CreateProject$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateProjectCommand}.
 */
export interface CreateProjectCommandInput extends CreateProjectInput {}
/**
 * @public
 *
 * The output of {@link CreateProjectCommand}.
 */
export interface CreateProjectCommandOutput extends CreateProjectOutput, __MetadataBearer {}

/**
 * <p>Creates a new project with a list of resources in a governance environment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, CreateProjectCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, CreateProjectCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // CreateProjectInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   resourceFilters: [ // ResourceFiltersList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new CreateProjectCommand(input);
 * const response = await client.send(command);
 * // { // CreateProjectOutput
 * //   project: "STRING_VALUE",
 * //   resourceFilters: [ // ResourceFiltersList
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param CreateProjectCommandInput - {@link CreateProjectCommandInput}
 * @returns {@link CreateProjectCommandOutput}
 * @see {@link CreateProjectCommandInput} for command's `input` shape.
 * @see {@link CreateProjectCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>A conflict occurred (for example, resource already exists).</p>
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
 * @example Create a project
 * ```javascript
 * // Creates the payments-prod project scoped to the account's payment-processing resources so a PCI-DSS assessment can track them.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   project: "payments-prod",
 *   resourceFilters: [
 *     "tag:app=payments-prod",
 *     "region:us-east-1 resourcetype:rds:db"
 *   ]
 * };
 * const command = new CreateProjectCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   project: "payments-prod",
 *   resourceFilters: [
 *     "tag:app=payments-prod",
 *     "region:us-east-1 resourcetype:rds:db"
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateProjectCommand extends command<CreateProjectCommandInput, CreateProjectCommandOutput>(
  _ep0,
  _mw0,
  "CreateProject",
  CreateProject$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateProjectInput;
      output: CreateProjectOutput;
    };
    sdk: {
      input: CreateProjectCommandInput;
      output: CreateProjectCommandOutput;
    };
  };
}
