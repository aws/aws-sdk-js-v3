// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateTestTemplateVersionRequest, CreateTestTemplateVersionResponse } from "../models/models_0";
import { CreateTestTemplateVersion$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateTestTemplateVersionCommand}.
 */
export interface CreateTestTemplateVersionCommandInput extends CreateTestTemplateVersionRequest {}
/**
 * @public
 *
 * The output of {@link CreateTestTemplateVersionCommand}.
 */
export interface CreateTestTemplateVersionCommandOutput extends CreateTestTemplateVersionResponse, __MetadataBearer {}

/**
 * <p>Creates a new version of a custom test template. You must specify at least one of <code>evaluationCriteria</code>, <code>actions</code>, or <code>versionDescription</code>. Every request creates a new version, even if it matches the previous version. The new version becomes the latest version of the template, and fields that you don't specify keep their values from the previous latest version.</p> <p>Tests that you pinned to an earlier version keep using that version until you update them. You can't create versions of recommended test templates.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Resiliencehubv2Client, CreateTestTemplateVersionCommand } from "@aws-sdk/client-resiliencehubv2"; // ES Modules import
 * // const { Resiliencehubv2Client, CreateTestTemplateVersionCommand } = require("@aws-sdk/client-resiliencehubv2"); // CommonJS import
 * // import type { Resiliencehubv2ClientConfig } from "@aws-sdk/client-resiliencehubv2";
 * const config = {}; // type is Resiliencehubv2ClientConfig
 * const client = new Resiliencehubv2Client(config);
 * const input = { // CreateTestTemplateVersionRequest
 *   testTemplateArn: "STRING_VALUE", // required
 *   evaluationCriteria: "RTO" || "SUSTAINED_HEALTH",
 *   actions: [ // TestTemplateActionInputsList
 *     { // TestTemplateActionInput
 *       actionName: "STRING_VALUE", // required
 *       actionId: "STRING_VALUE", // required
 *       parameters: { // TestTemplateActionParameters
 *         "<keys>": "STRING_VALUE",
 *       },
 *       startAfter: [ // TestTemplateActionStartAfterList
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   versionDescription: "STRING_VALUE",
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreateTestTemplateVersionCommand(input);
 * const response = await client.send(command);
 * // { // CreateTestTemplateVersionResponse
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
 * @param CreateTestTemplateVersionCommandInput - {@link CreateTestTemplateVersionCommandInput}
 * @returns {@link CreateTestTemplateVersionCommandOutput}
 * @see {@link CreateTestTemplateVersionCommandInput} for command's `input` shape.
 * @see {@link CreateTestTemplateVersionCommandOutput} for command's `response` shape.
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
export class CreateTestTemplateVersionCommand extends command<CreateTestTemplateVersionCommandInput, CreateTestTemplateVersionCommandOutput>(
  _ep0,
  _mw0,
  "CreateTestTemplateVersion",
  CreateTestTemplateVersion$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateTestTemplateVersionRequest;
      output: CreateTestTemplateVersionResponse;
    };
    sdk: {
      input: CreateTestTemplateVersionCommandInput;
      output: CreateTestTemplateVersionCommandOutput;
    };
  };
}
