// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListEvidenceInput, ListEvidenceOutput } from "../models/models_0";
import { ListEvidence$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListEvidenceCommand}.
 */
export interface ListEvidenceCommandInput extends ListEvidenceInput {}
/**
 * @public
 *
 * The output of {@link ListEvidenceCommand}.
 */
export interface ListEvidenceCommandOutput extends ListEvidenceOutput, __MetadataBearer {}

/**
 * <p>Lists evidence items (paginated).</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListEvidenceCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListEvidenceCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListEvidenceInput
 *   environmentArn: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   project: "STRING_VALUE", // required
 *   filters: [ // EvidenceFilterList
 *     { // EvidenceFilter
 *       name: "evidence-id" || "status" || "framework" || "framework-version" || "control-id" || "purpose" || "connection-type", // required
 *       values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 * };
 * const command = new ListEvidenceCommand(input);
 * const response = await client.send(command);
 * // { // ListEvidenceOutput
 * //   evidence: [ // EvidenceSummaryList // required
 * //     { // EvidenceSummary
 * //       evidenceId: "STRING_VALUE", // required
 * //       version: Number("int"), // required
 * //       title: "STRING_VALUE", // required
 * //       project: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       updatedAt: new Date("TIMESTAMP"),
 * //       status: "VALID" || "SCANNING" || "QUARANTINED" || "SCAN_FAILED" || "NOT_AUTO_ANALYZED" || "VALID_AUTO_ANALYZED",
 * //       linkedControls: [ // ControlReferenceDetailList
 * //         { // ControlReferenceDetail
 * //           framework: "STRING_VALUE", // required
 * //           frameworkVersion: "STRING_VALUE", // required
 * //           controlId: "STRING_VALUE", // required
 * //           linkSource: "AUTO" || "MANUAL",
 * //         },
 * //       ],
 * //       uploadedBy: "STRING_VALUE",
 * //       connectionType: "s3" || "github" || "sharepoint",
 * //       linkMode: "AUTO" || "MANUAL" || "DISABLED",
 * //       purpose: "CONTROL_EVIDENCE" || "SCAN_EVIDENCE" || "FRAMEWORK_SOURCE",
 * //       lastAutoAnalysisStartedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListEvidenceCommandInput - {@link ListEvidenceCommandInput}
 * @returns {@link ListEvidenceCommandOutput}
 * @see {@link ListEvidenceCommandInput} for command's `input` shape.
 * @see {@link ListEvidenceCommandOutput} for command's `response` shape.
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
 * @example List evidence for a project
 * ```javascript
 * // Lists the valid evidence items collected for the payments-prod PCI-DSS assessment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   filters: [
 *     {
 *       name: "status",
 *       values: [
 *         "VALID"
 *       ]
 *     }
 *   ],
 *   project: "payments-prod"
 * };
 * const command = new ListEvidenceCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   evidence: [
 *     {
 *       createdAt: "2026-03-14T09:30:00Z",
 *       evidenceId: "assurance://PCI-DSS-user-access-review.pdf",
 *       linkedControls: [
 *         {
 *           controlId: "8.2.1",
 *           framework: "AWS:PCI-DSS",
 *           frameworkVersion: "4",
 *           linkSource: "AUTO"
 *         }
 *       ],
 *       project: "payments-prod",
 *       status: "VALID",
 *       title: "PCI-DSS user access review.pdf",
 *       updatedAt: "2026-03-14T10:15:00Z",
 *       version: 1
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListEvidenceCommand extends command<ListEvidenceCommandInput, ListEvidenceCommandOutput>(
  _ep0,
  _mw0,
  "ListEvidence",
  ListEvidence$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListEvidenceInput;
      output: ListEvidenceOutput;
    };
    sdk: {
      input: ListEvidenceCommandInput;
      output: ListEvidenceCommandOutput;
    };
  };
}
