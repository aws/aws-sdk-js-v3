// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateTestTemplateRequest, UpdateTestTemplateResponse } from "../models/models_1";
import { UpdateTestTemplate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateTestTemplateCommand}.
 */
export interface UpdateTestTemplateCommandInput extends UpdateTestTemplateRequest {}
/**
 * @public
 *
 * The output of {@link UpdateTestTemplateCommand}.
 */
export interface UpdateTestTemplateCommandOutput extends UpdateTestTemplateResponse, __MetadataBearer {}

/**
 * <p>Updates the description and organization sharing of a custom test template. These settings apply to the template as a whole and don't create a new version. To change the actions or evaluation criteria, use <code>CreateTestTemplateVersion</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Resiliencehubv2Client, UpdateTestTemplateCommand } from "@aws-sdk/client-resiliencehubv2"; // ES Modules import
 * // const { Resiliencehubv2Client, UpdateTestTemplateCommand } = require("@aws-sdk/client-resiliencehubv2"); // CommonJS import
 * // import type { Resiliencehubv2ClientConfig } from "@aws-sdk/client-resiliencehubv2";
 * const config = {}; // type is Resiliencehubv2ClientConfig
 * const client = new Resiliencehubv2Client(config);
 * const input = { // UpdateTestTemplateRequest
 *   testTemplateArn: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   sharingEnabled: true || false,
 * };
 * const command = new UpdateTestTemplateCommand(input);
 * const response = await client.send(command);
 * // { // UpdateTestTemplateResponse
 * //   testTemplate: { // TestTemplate
 * //     testTemplateArn: "STRING_VALUE", // required
 * //     name: "STRING_VALUE", // required
 * //     testBoundary: "MULTI_REGION" || "AVAILABILITY_ZONE" || "REGION",
 * //     evaluationCriteria: "RTO" || "SUSTAINED_HEALTH",
 * //     description: "STRING_VALUE",
 * //     versionDescription: "STRING_VALUE",
 * //     parameters: [ // TestTemplateParameterList
 * //       { // TestTemplateParameter
 * //         name: "STRING_VALUE", // required
 * //         description: "STRING_VALUE",
 * //         type: "STRING" || "STRING_LIST" || "INTEGER", // required
 * //         required: true || false, // required
 * //         defaultValue: "STRING_VALUE",
 * //         maxValues: Number("int"),
 * //       },
 * //     ],
 * //     actions: [ // TestActionList
 * //       { // TestAction
 * //         actionId: "STRING_VALUE", // required
 * //         description: "STRING_VALUE",
 * //         resourceType: "STRING_VALUE", // required
 * //         actionName: "STRING_VALUE",
 * //         parameters: { // TestTemplateActionParameters
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //         startAfter: [ // TestTemplateActionStartAfterList
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //     ],
 * //     maxDurationInMinutes: Number("int"),
 * //     version: "STRING_VALUE",
 * //     createdAt: new Date("TIMESTAMP"),
 * //     updatedAt: new Date("TIMESTAMP"),
 * //     versionCreatedAt: new Date("TIMESTAMP"),
 * //     tags: { // TagMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     sharingEnabled: true || false,
 * //     organizationId: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateTestTemplateCommandInput - {@link UpdateTestTemplateCommandInput}
 * @returns {@link UpdateTestTemplateCommandOutput}
 * @see {@link UpdateTestTemplateCommandInput} for command's `input` shape.
 * @see {@link UpdateTestTemplateCommandOutput} for command's `response` shape.
 * @see {@link Resiliencehubv2ClientResolvedConfig | config} for Resiliencehubv2Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access denied — caller lacks required permissions.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>Conflict — resource already exists.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>Internal service error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>Resource not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>Too many requests — rate limit exceeded.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Validation error — invalid input parameters.</p>
 *
 * @throws {@link Resiliencehubv2ServiceException}
 * <p>Base exception class for all service exceptions from Resiliencehubv2 service.</p>
 *
 *
 * @public
 */
export class UpdateTestTemplateCommand extends command<UpdateTestTemplateCommandInput, UpdateTestTemplateCommandOutput>(
  _ep0,
  _mw0,
  "UpdateTestTemplate",
  UpdateTestTemplate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateTestTemplateRequest;
      output: UpdateTestTemplateResponse;
    };
    sdk: {
      input: UpdateTestTemplateCommandInput;
      output: UpdateTestTemplateCommandOutput;
    };
  };
}
