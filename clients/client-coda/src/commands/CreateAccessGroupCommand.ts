// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateAccessGroupInput, CreateAccessGroupOutput } from "../models/models_0";
import { CreateAccessGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateAccessGroupCommand}.
 */
export interface CreateAccessGroupCommandInput extends CreateAccessGroupInput {}
/**
 * @public
 *
 * The output of {@link CreateAccessGroupCommand}.
 */
export interface CreateAccessGroupCommandOutput extends CreateAccessGroupOutput, __MetadataBearer {}

/**
 * <p>Creates an access group. The default resource policy of the access group allows principals in your account to call the IssueGrantContext operation of IAM CODA Access if their identity-based policies also allow it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, CreateAccessGroupCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, CreateAccessGroupCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // CreateAccessGroupInput
 *   ClientToken: "STRING_VALUE",
 *   Name: "STRING_VALUE", // required
 *   Description: "STRING_VALUE",
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateAccessGroupCommand(input);
 * const response = await client.send(command);
 * // { // CreateAccessGroupOutput
 * //   AccessGroup: { // AccessGroupDetail
 * //     AccessGroupArn: "STRING_VALUE", // required
 * //     Name: "STRING_VALUE", // required
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     UpdatedAt: new Date("TIMESTAMP"), // required
 * //     Description: "STRING_VALUE",
 * //     Tags: { // TagMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateAccessGroupCommandInput - {@link CreateAccessGroupCommandInput}
 * @returns {@link CreateAccessGroupCommandOutput}
 * @see {@link CreateAccessGroupCommandInput} for command's `input` shape.
 * @see {@link CreateAccessGroupCommandOutput} for command's `response` shape.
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
export class CreateAccessGroupCommand extends command<CreateAccessGroupCommandInput, CreateAccessGroupCommandOutput>(
  _ep0,
  _mw0,
  "CreateAccessGroup",
  CreateAccessGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateAccessGroupInput;
      output: CreateAccessGroupOutput;
    };
    sdk: {
      input: CreateAccessGroupCommandInput;
      output: CreateAccessGroupCommandOutput;
    };
  };
}
