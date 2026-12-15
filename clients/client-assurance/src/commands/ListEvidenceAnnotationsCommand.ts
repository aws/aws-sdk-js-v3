// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListEvidenceAnnotationsInput, ListEvidenceAnnotationsOutput } from "../models/models_0";
import { ListEvidenceAnnotations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListEvidenceAnnotationsCommand}.
 */
export interface ListEvidenceAnnotationsCommandInput extends ListEvidenceAnnotationsInput {}
/**
 * @public
 *
 * The output of {@link ListEvidenceAnnotationsCommand}.
 */
export interface ListEvidenceAnnotationsCommandOutput extends ListEvidenceAnnotationsOutput, __MetadataBearer {}

/**
 * <p>Lists the annotations on one version of a piece of evidence within a project, paginated.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListEvidenceAnnotationsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListEvidenceAnnotationsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListEvidenceAnnotationsInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   evidenceId: "STRING_VALUE", // required
 *   evidenceVersion: Number("int"), // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListEvidenceAnnotationsCommand(input);
 * const response = await client.send(command);
 * // { // ListEvidenceAnnotationsOutput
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
 * @param ListEvidenceAnnotationsCommandInput - {@link ListEvidenceAnnotationsCommandInput}
 * @returns {@link ListEvidenceAnnotationsCommandOutput}
 * @see {@link ListEvidenceAnnotationsCommandInput} for command's `input` shape.
 * @see {@link ListEvidenceAnnotationsCommandOutput} for command's `response` shape.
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
 * @example List annotations for an evidence version
 * ```javascript
 * // Lists the reviewer notes attached to one version of an evidence item during a PCI-DSS review.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *   evidenceVersion: 1,
 *   project: "payments-prod"
 * };
 * const command = new ListEvidenceAnnotationsCommand(input);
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
export class ListEvidenceAnnotationsCommand extends command<ListEvidenceAnnotationsCommandInput, ListEvidenceAnnotationsCommandOutput>(
  _ep0,
  _mw0,
  "ListEvidenceAnnotations",
  ListEvidenceAnnotations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListEvidenceAnnotationsInput;
      output: ListEvidenceAnnotationsOutput;
    };
    sdk: {
      input: ListEvidenceAnnotationsCommandInput;
      output: ListEvidenceAnnotationsCommandOutput;
    };
  };
}
