// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutEvidenceInput, PutEvidenceOutput } from "../models/models_0";
import { PutEvidence$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutEvidenceCommand}.
 */
export interface PutEvidenceCommandInput extends PutEvidenceInput {}
/**
 * @public
 *
 * The output of {@link PutEvidenceCommand}.
 */
export interface PutEvidenceCommandOutput extends PutEvidenceOutput, __MetadataBearer {}

/**
 * <p>Adds evidence to support a compliance assessment. To add a new version of existing evidence, specify <code>evidenceId</code>.</p> <p>Provide either the file content in <code>content</code> or a link to the document in <code>reference</code>, but not both.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, PutEvidenceCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, PutEvidenceCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // PutEvidenceInput
 *   environmentArn: "STRING_VALUE", // required
 *   content: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")
 *   title: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   evidenceId: "STRING_VALUE",
 *   contentMIMEType: "STRING_VALUE",
 *   project: "STRING_VALUE", // required
 *   reference: "STRING_VALUE",
 *   connectionId: "STRING_VALUE",
 *   controlReferences: [ // ControlReferenceList
 *     { // ControlReference
 *       framework: "STRING_VALUE", // required
 *       frameworkVersion: "STRING_VALUE", // required
 *       controlId: "STRING_VALUE", // required
 *     },
 *   ],
 *   linkMode: "AUTO" || "MANUAL" || "DISABLED",
 *   purpose: "CONTROL_EVIDENCE" || "SCAN_EVIDENCE" || "FRAMEWORK_SOURCE",
 * };
 * const command = new PutEvidenceCommand(input);
 * const response = await client.send(command);
 * // { // PutEvidenceOutput
 * //   evidenceId: "STRING_VALUE", // required
 * //   version: Number("int"), // required
 * // };
 *
 * ```
 *
 * @param PutEvidenceCommandInput - {@link PutEvidenceCommandInput}
 * @returns {@link PutEvidenceCommandOutput}
 * @see {@link PutEvidenceCommandInput} for command's `input` shape.
 * @see {@link PutEvidenceCommandOutput} for command's `response` shape.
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
 * @example Add evidence for an assessment
 * ```javascript
 * // Adds a user access review as evidence for the payments-prod PCI-DSS assessment.
 * const input = {
 *   content: "JVBERi0xLjQK",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   project: "payments-prod",
 *   title: "PCI-DSS user access review.pdf"
 * };
 * const command = new PutEvidenceCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *   version: 1
 * }
 * *\/
 * ```
 *
 * @public
 */
export class PutEvidenceCommand extends command<PutEvidenceCommandInput, PutEvidenceCommandOutput>(
  _ep0,
  _mw0,
  "PutEvidence",
  PutEvidence$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutEvidenceInput;
      output: PutEvidenceOutput;
    };
    sdk: {
      input: PutEvidenceCommandInput;
      output: PutEvidenceCommandOutput;
    };
  };
}
