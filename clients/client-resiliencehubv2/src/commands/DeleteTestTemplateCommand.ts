// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteTestTemplateRequest, DeleteTestTemplateResponse } from "../models/models_0";
import { DeleteTestTemplate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteTestTemplateCommand}.
 */
export interface DeleteTestTemplateCommandInput extends DeleteTestTemplateRequest {}
/**
 * @public
 *
 * The output of {@link DeleteTestTemplateCommand}.
 */
export interface DeleteTestTemplateCommandOutput extends DeleteTestTemplateResponse, __MetadataBearer {}

/**
 * Deletes a custom test template and all of its versions. You can't delete recommended test templates.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Resiliencehubv2Client, DeleteTestTemplateCommand } from "@aws-sdk/client-resiliencehubv2"; // ES Modules import
 * // const { Resiliencehubv2Client, DeleteTestTemplateCommand } = require("@aws-sdk/client-resiliencehubv2"); // CommonJS import
 * // import type { Resiliencehubv2ClientConfig } from "@aws-sdk/client-resiliencehubv2";
 * const config = {}; // type is Resiliencehubv2ClientConfig
 * const client = new Resiliencehubv2Client(config);
 * const input = { // DeleteTestTemplateRequest
 *   testTemplateArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteTestTemplateCommand(input);
 * const response = await client.send(command);
 * // { // DeleteTestTemplateResponse
 * //   testTemplateArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param DeleteTestTemplateCommandInput - {@link DeleteTestTemplateCommandInput}
 * @returns {@link DeleteTestTemplateCommandOutput}
 * @see {@link DeleteTestTemplateCommandInput} for command's `input` shape.
 * @see {@link DeleteTestTemplateCommandOutput} for command's `response` shape.
 * @see {@link Resiliencehubv2ClientResolvedConfig | config} for Resiliencehubv2Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Access denied — caller lacks required permissions.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * Conflict — resource already exists.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * Internal service error.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * Resource not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * Too many requests — rate limit exceeded.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Validation error — invalid input parameters.
 *
 * @throws {@link Resiliencehubv2ServiceException}
 *
 * Base exception class for all service exceptions from Resiliencehubv2 service.
 *
 * @public
 */
export class DeleteTestTemplateCommand extends command<DeleteTestTemplateCommandInput, DeleteTestTemplateCommandOutput>(
  _ep0,
  _mw0,
  "DeleteTestTemplate",
  DeleteTestTemplate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteTestTemplateRequest;
      output: DeleteTestTemplateResponse;
    };
    sdk: {
      input: DeleteTestTemplateCommandInput;
      output: DeleteTestTemplateCommandOutput;
    };
  };
}
