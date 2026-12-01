// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAnnotationInput, GetAnnotationOutput } from "../models/models_0";
import { GetAnnotation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAnnotationCommand}.
 */
export interface GetAnnotationCommandInput extends GetAnnotationInput {}
/**
 * @public
 *
 * The output of {@link GetAnnotationCommand}.
 */
export interface GetAnnotationCommandOutput extends GetAnnotationOutput, __MetadataBearer {}

/**
 * <p>Retrieves the annotation for a specific piece of evidence.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetAnnotationCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetAnnotationCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetAnnotationInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   assessmentId: "STRING_VALUE", // required
 *   evidenceId: "STRING_VALUE", // required
 *   evidenceVersion: Number("int"), // required
 * };
 * const command = new GetAnnotationCommand(input);
 * const response = await client.send(command);
 * // { // GetAnnotationOutput
 * //   environmentArn: "STRING_VALUE", // required
 * //   project: "STRING_VALUE", // required
 * //   framework: "STRING_VALUE", // required
 * //   frameworkVersion: "STRING_VALUE", // required
 * //   controlId: "STRING_VALUE", // required
 * //   assessmentId: "STRING_VALUE", // required
 * //   evidenceId: "STRING_VALUE", // required
 * //   evidenceVersion: Number("int"), // required
 * //   notes: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetAnnotationCommandInput - {@link GetAnnotationCommandInput}
 * @returns {@link GetAnnotationCommandOutput}
 * @see {@link GetAnnotationCommandInput} for command's `input` shape.
 * @see {@link GetAnnotationCommandOutput} for command's `response` shape.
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
 * @example Get an annotation
 * ```javascript
 * // Retrieves the reviewer note attached to a specific evidence version while auditing a PCI-DSS control.
 * const input = {
 *   assessmentId: "1773480600000",
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *   evidenceVersion: 1,
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new GetAnnotationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   assessmentId: "1773480600000",
 *   controlId: "8.2.1",
 *   createdAt: "2026-03-14T09:30:00Z",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *   evidenceVersion: 1,
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   notes: "Confirmed every payments-prod database user has a unique ID; this evidence satisfies the control.",
 *   project: "payments-prod"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetAnnotationCommand extends command<GetAnnotationCommandInput, GetAnnotationCommandOutput>(
  _ep0,
  _mw0,
  "GetAnnotation",
  GetAnnotation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAnnotationInput;
      output: GetAnnotationOutput;
    };
    sdk: {
      input: GetAnnotationCommandInput;
      output: GetAnnotationCommandOutput;
    };
  };
}
