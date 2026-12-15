// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCasesRequest, ListCasesResponse } from "../models/models_0";
import { ListCases$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCasesCommand}.
 */
export interface ListCasesCommandInput extends ListCasesRequest {}
/**
 * @public
 *
 * The output of {@link ListCasesCommand}.
 */
export interface ListCasesCommandOutput extends ListCasesResponse, __MetadataBearer {}

/**
 * <p>Lists all cases the requester has access to.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityIRClient, ListCasesCommand } from "@aws-sdk/client-security-ir"; // ES Modules import
 * // const { SecurityIRClient, ListCasesCommand } = require("@aws-sdk/client-security-ir"); // CommonJS import
 * // import type { SecurityIRClientConfig } from "@aws-sdk/client-security-ir";
 * const config = {}; // type is SecurityIRClientConfig
 * const client = new SecurityIRClient(config);
 * const input = { // ListCasesRequest
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new ListCasesCommand(input);
 * const response = await client.send(command);
 * // { // ListCasesResponse
 * //   nextToken: "STRING_VALUE",
 * //   items: [ // ListCasesItems
 * //     { // ListCasesItem
 * //       caseId: "STRING_VALUE", // required
 * //       lastUpdatedDate: new Date("TIMESTAMP"),
 * //       title: "STRING_VALUE",
 * //       caseArn: "STRING_VALUE",
 * //       engagementType: "Security Incident" || "Investigation",
 * //       caseStatus: "Submitted" || "Acknowledged" || "Detection and Analysis" || "Containment, Eradication and Recovery" || "Post-incident Activities" || "Ready to Close" || "Closed",
 * //       createdDate: new Date("TIMESTAMP"),
 * //       closedDate: new Date("TIMESTAMP"),
 * //       resolverType: "AWS" || "Self",
 * //       pendingAction: "Customer" || "None",
 * //     },
 * //   ],
 * //   total: Number("long"),
 * // };
 *
 * ```
 *
 * @param ListCasesCommandInput - {@link ListCasesCommandInput}
 * @returns {@link ListCasesCommandOutput}
 * @see {@link ListCasesCommandInput} for command's `input` shape.
 * @see {@link ListCasesCommandOutput} for command's `response` shape.
 * @see {@link SecurityIRClientResolvedConfig | config} for SecurityIRClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p/>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>Returned when there is a conflict with the current state of the resource.</p> <p>For UpdateResolverType, this error may occur when attempting to change an AWS-supported case to Self-managed, which is not supported.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p/>
 *
 * @throws {@link InvalidTokenException} (client fault)
 *  <p/>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p/>
 *
 * @throws {@link SecurityIncidentResponseNotActiveException} (client fault)
 *  <p/>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p/>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p/>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Returned when the request contains invalid parameters.</p> <p>For UpdateResolverType, this error may occur when attempting an unsupported resolver type transition.</p>
 *
 * @throws {@link SecurityIRServiceException}
 * <p>Base exception class for all service exceptions from SecurityIR service.</p>
 *
 *
 * @example Invoke ListCases
 * ```javascript
 * //
 * const input = {
 *   maxResults: 10
 * };
 * const command = new ListCasesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       caseArn: "arn:aws:security-ir:us-west-1:123456789012:case/1234567890",
 *       caseId: "8403556009",
 *       caseStatus: "Acknowledged",
 *       createdDate: "2023-01-27T15:32:01.789Z",
 *       engagementType: "Security Incident",
 *       lastUpdatedDate: "2023-03-27T15:32:01.789Z",
 *       pendingAction: "None",
 *       resolverType: "Self",
 *       title: "Example case title"
 *     }
 *   ],
 *   total: 1
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListCasesCommand extends command<ListCasesCommandInput, ListCasesCommandOutput>(
  _ep0,
  _mw0,
  "ListCases",
  ListCases$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCasesRequest;
      output: ListCasesResponse;
    };
    sdk: {
      input: ListCasesCommandInput;
      output: ListCasesCommandOutput;
    };
  };
}
