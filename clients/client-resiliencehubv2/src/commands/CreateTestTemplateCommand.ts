// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateTestTemplateRequest, CreateTestTemplateResponse } from "../models/models_0";
import { CreateTestTemplate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateTestTemplateCommand}.
 */
export interface CreateTestTemplateCommandInput extends CreateTestTemplateRequest {}
/**
 * @public
 *
 * The output of {@link CreateTestTemplateCommand}.
 */
export interface CreateTestTemplateCommandOutput extends CreateTestTemplateResponse, __MetadataBearer {}

/**
 * <p>The <code>CreateTestTemplate</code> operation creates a custom test template in AWS Resilience Hub. A custom test template defines the fault actions to run, the order to run them in, the test boundary, and the evaluation criteria. You can then create tests for your services from the template. The new template starts at version 1.</p> <p>You don't specify a test duration. The maximum duration of a test run is the duration of the longest chain of actions in the template, up to 720 minutes. Each account has a quota of 100 test templates. If you exceed this quota, the operation fails with a <code>ServiceQuotaExceededException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Resiliencehubv2Client, CreateTestTemplateCommand } from "@aws-sdk/client-resiliencehubv2"; // ES Modules import
 * // const { Resiliencehubv2Client, CreateTestTemplateCommand } = require("@aws-sdk/client-resiliencehubv2"); // CommonJS import
 * // import type { Resiliencehubv2ClientConfig } from "@aws-sdk/client-resiliencehubv2";
 * const config = {}; // type is Resiliencehubv2ClientConfig
 * const client = new Resiliencehubv2Client(config);
 * const input = { // CreateTestTemplateRequest
 *   name: "STRING_VALUE", // required
 *   description: "STRING_VALUE", // required
 *   testBoundary: "MULTI_REGION" || "AVAILABILITY_ZONE" || "REGION", // required
 *   evaluationCriteria: "RTO" || "SUSTAINED_HEALTH", // required
 *   actions: [ // TestTemplateActionInputsList // required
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
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   sharingEnabled: true || false,
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreateTestTemplateCommand(input);
 * const response = await client.send(command);
 * // { // CreateTestTemplateResponse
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
 * @param CreateTestTemplateCommandInput - {@link CreateTestTemplateCommandInput}
 * @returns {@link CreateTestTemplateCommandOutput}
 * @see {@link CreateTestTemplateCommandInput} for command's `input` shape.
 * @see {@link CreateTestTemplateCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>Service quota exceeded.</p>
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
export class CreateTestTemplateCommand extends command<CreateTestTemplateCommandInput, CreateTestTemplateCommandOutput>(
  _ep0,
  _mw0,
  "CreateTestTemplate",
  CreateTestTemplate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateTestTemplateRequest;
      output: CreateTestTemplateResponse;
    };
    sdk: {
      input: CreateTestTemplateCommandInput;
      output: CreateTestTemplateCommandOutput;
    };
  };
}
