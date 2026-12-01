// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetEvidenceInput, GetEvidenceOutput } from "../models/models_0";
import { GetEvidence$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetEvidenceCommand}.
 */
export interface GetEvidenceCommandInput extends GetEvidenceInput {}
/**
 * @public
 *
 * The output of {@link GetEvidenceCommand}.
 */
export interface GetEvidenceCommandOutput extends GetEvidenceOutput, __MetadataBearer {}

/**
 * <p>Retrieves metadata for an evidence item.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetEvidenceCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetEvidenceCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetEvidenceInput
 *   environmentArn: "STRING_VALUE", // required
 *   evidenceId: "STRING_VALUE", // required
 *   evidenceVersion: Number("int"),
 *   project: "STRING_VALUE", // required
 * };
 * const command = new GetEvidenceCommand(input);
 * const response = await client.send(command);
 * // { // GetEvidenceOutput
 * //   evidenceId: "STRING_VALUE", // required
 * //   version: Number("int"), // required
 * //   title: "STRING_VALUE", // required
 * //   description: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"),
 * //   updatedAt: new Date("TIMESTAMP"),
 * //   status: "VALID" || "SCANNING" || "QUARANTINED" || "SCAN_FAILED" || "NOT_AUTO_ANALYZED" || "VALID_AUTO_ANALYZED",
 * //   checksum: "STRING_VALUE",
 * //   reference: "STRING_VALUE",
 * //   linkedControls: [ // ControlReferenceDetailList
 * //     { // ControlReferenceDetail
 * //       framework: "STRING_VALUE", // required
 * //       frameworkVersion: "STRING_VALUE", // required
 * //       controlId: "STRING_VALUE", // required
 * //       linkSource: "AUTO" || "MANUAL",
 * //     },
 * //   ],
 * //   uploadedBy: "STRING_VALUE",
 * //   linkMode: "AUTO" || "MANUAL" || "DISABLED",
 * //   purpose: "CONTROL_EVIDENCE" || "SCAN_EVIDENCE" || "FRAMEWORK_SOURCE",
 * //   lastAutoAnalysisStartedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetEvidenceCommandInput - {@link GetEvidenceCommandInput}
 * @returns {@link GetEvidenceCommandOutput}
 * @see {@link GetEvidenceCommandInput} for command's `input` shape.
 * @see {@link GetEvidenceCommandOutput} for command's `response` shape.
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
 * @example Get evidence metadata
 * ```javascript
 * // Retrieves metadata for the user access review evidence in the payments-prod project.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *   project: "payments-prod"
 * };
 * const command = new GetEvidenceCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   createdAt: "2026-03-14T09:30:00Z",
 *   evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *   status: "VALID",
 *   title: "PCI-DSS user access review.pdf",
 *   version: 1
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetEvidenceCommand extends command<GetEvidenceCommandInput, GetEvidenceCommandOutput>(
  _ep0,
  _mw0,
  "GetEvidence",
  GetEvidence$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetEvidenceInput;
      output: GetEvidenceOutput;
    };
    sdk: {
      input: GetEvidenceCommandInput;
      output: GetEvidenceCommandOutput;
    };
  };
}
