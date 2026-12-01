// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetEvidenceContentInput, GetEvidenceContentOutput } from "../models/models_0";
import { GetEvidenceContent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetEvidenceContentCommand}.
 */
export interface GetEvidenceContentCommandInput extends GetEvidenceContentInput {}
/**
 * @public
 *
 * The output of {@link GetEvidenceContentCommand}.
 */
export interface GetEvidenceContentCommandOutput extends GetEvidenceContentOutput, __MetadataBearer {}

/**
 * <p>Returns the content of an evidence item.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetEvidenceContentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetEvidenceContentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetEvidenceContentInput
 *   environmentArn: "STRING_VALUE", // required
 *   evidenceId: "STRING_VALUE", // required
 *   evidenceVersion: Number("int"),
 *   project: "STRING_VALUE", // required
 * };
 * const command = new GetEvidenceContentCommand(input);
 * const response = await client.send(command);
 * // { // GetEvidenceContentOutput
 * //   content: new Uint8Array(), // required
 * //   contentType: "STRING_VALUE", // required
 * //   title: "STRING_VALUE", // required
 * //   checksum: "STRING_VALUE",
 * //   version: Number("int"), // required
 * // };
 *
 * ```
 *
 * @param GetEvidenceContentCommandInput - {@link GetEvidenceContentCommandInput}
 * @returns {@link GetEvidenceContentCommandOutput}
 * @see {@link GetEvidenceContentCommandInput} for command's `input` shape.
 * @see {@link GetEvidenceContentCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link IntegrityException} (client fault)
 *  <p>The evidence item failed integrity verification. The evidence content might have been modified or the version might no longer be available. Verify the evidence item and try your request again.</p>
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
 * @example Get evidence content
 * ```javascript
 * // Gets the file content of the user access review evidence for offline review.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *   project: "payments-prod"
 * };
 * const command = new GetEvidenceContentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   checksum: "e5c62df5dab5c87b6a015ef3d43597074d1eec433b15f51aec63b8582d0e4ab4",
 *   content: "JVBERi0xLjQK",
 *   contentType: "application/pdf",
 *   title: "PCI-DSS user access review.pdf",
 *   version: 1
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetEvidenceContentCommand extends command<GetEvidenceContentCommandInput, GetEvidenceContentCommandOutput>(
  _ep0,
  _mw0,
  "GetEvidenceContent",
  GetEvidenceContent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetEvidenceContentInput;
      output: GetEvidenceContentOutput;
    };
    sdk: {
      input: GetEvidenceContentCommandInput;
      output: GetEvidenceContentCommandOutput;
    };
  };
}
