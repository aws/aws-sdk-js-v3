// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAssessmentAnnotationsInput, ListAssessmentAnnotationsOutput } from "../models/models_0";
import { ListAssessmentAnnotations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAssessmentAnnotationsCommand}.
 */
export interface ListAssessmentAnnotationsCommandInput extends ListAssessmentAnnotationsInput {}
/**
 * @public
 *
 * The output of {@link ListAssessmentAnnotationsCommand}.
 */
export interface ListAssessmentAnnotationsCommandOutput extends ListAssessmentAnnotationsOutput, __MetadataBearer {}

/**
 * <p>Lists the annotations on one assessment, paginated.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListAssessmentAnnotationsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListAssessmentAnnotationsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListAssessmentAnnotationsInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   assessmentId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListAssessmentAnnotationsCommand(input);
 * const response = await client.send(command);
 * // { // ListAssessmentAnnotationsOutput
 * //   annotations: [ // AnnotationList // required
 * //     { // AnnotationSummary
 * //       environment: "STRING_VALUE", // required
 * //       evidenceId: "STRING_VALUE", // required
 * //       evidenceVersion: Number("int"), // required
 * //       project: "STRING_VALUE", // required
 * //       framework: "STRING_VALUE", // required
 * //       frameworkVersion: "STRING_VALUE", // required
 * //       controlId: "STRING_VALUE", // required
 * //       assessmentId: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAssessmentAnnotationsCommandInput - {@link ListAssessmentAnnotationsCommandInput}
 * @returns {@link ListAssessmentAnnotationsCommandOutput}
 * @see {@link ListAssessmentAnnotationsCommandInput} for command's `input` shape.
 * @see {@link ListAssessmentAnnotationsCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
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
 * @example List annotations for an assessment
 * ```javascript
 * // Lists every reviewer note recorded for a control in the payments-prod PCI-DSS assessment.
 * const input = {
 *   assessmentId: "1773480600000",
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new ListAssessmentAnnotationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   annotations: [
 *     {
 *       assessmentId: "1773480600000",
 *       controlId: "8.2.1",
 *       environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *       evidenceVersion: 1,
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       project: "payments-prod"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAssessmentAnnotationsCommand extends command<ListAssessmentAnnotationsCommandInput, ListAssessmentAnnotationsCommandOutput>(
  _ep0,
  _mw0,
  "ListAssessmentAnnotations",
  ListAssessmentAnnotations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAssessmentAnnotationsInput;
      output: ListAssessmentAnnotationsOutput;
    };
    sdk: {
      input: ListAssessmentAnnotationsCommandInput;
      output: ListAssessmentAnnotationsCommandOutput;
    };
  };
}
