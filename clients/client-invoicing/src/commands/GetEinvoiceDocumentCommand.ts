// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetEinvoiceDocumentRequest, GetEinvoiceDocumentResponse } from "../models/models_0";
import { GetEinvoiceDocument$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetEinvoiceDocumentCommand}.
 */
export interface GetEinvoiceDocumentCommandInput extends GetEinvoiceDocumentRequest {}
/**
 * @public
 *
 * The output of {@link GetEinvoiceDocumentCommand}.
 */
export interface GetEinvoiceDocumentCommandOutput extends GetEinvoiceDocumentResponse, __MetadataBearer {}

/**
 * <p> <i> <b>This feature API is subject to changing at any time. For more information, see the <a href="https://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> (Betas and Previews).</b> </i> </p> <p>Returns one of your e-invoices as a document in a standard e-invoicing format. You can import the document into procurement or accounts payable systems that accept Universal Business Language (UBL) 2.1 or Commerce eXtensible Markup Language (cXML) 1.2. These systems can then process your Amazon Web Services invoices without manual data entry.</p> <p>You can get only the e-invoices that belong to the Amazon Web Services account that makes the request. If the e-invoice doesn't exist or belongs to another account, you receive a <code>ResourceNotFoundException</code>. E-invoices for billing periods that start before January 1, 2024 (UTC) aren't supported, and you receive a <code>ValidationException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { InvoicingClient, GetEinvoiceDocumentCommand } from "@aws-sdk/client-invoicing"; // ES Modules import
 * // const { InvoicingClient, GetEinvoiceDocumentCommand } = require("@aws-sdk/client-invoicing"); // CommonJS import
 * // import type { InvoicingClientConfig } from "@aws-sdk/client-invoicing";
 * const config = {}; // type is InvoicingClientConfig
 * const client = new InvoicingClient(config);
 * const input = { // GetEinvoiceDocumentRequest
 *   EinvoiceId: "STRING_VALUE", // required
 *   DocumentFormat: "UBL_2_1" || "CXML_1_2", // required
 * };
 * const command = new GetEinvoiceDocumentCommand(input);
 * const response = await client.send(command);
 * // { // GetEinvoiceDocumentResponse
 * //   EinvoiceId: "STRING_VALUE", // required
 * //   DocumentFormat: "UBL_2_1" || "CXML_1_2", // required
 * //   Document: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetEinvoiceDocumentCommandInput - {@link GetEinvoiceDocumentCommandInput}
 * @returns {@link GetEinvoiceDocumentCommandOutput}
 * @see {@link GetEinvoiceDocumentCommandInput} for command's `input` shape.
 * @see {@link GetEinvoiceDocumentCommandOutput} for command's `response` shape.
 * @see {@link InvoicingClientResolvedConfig | config} for InvoicingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have sufficient access to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The processing request failed because of an unknown error, exception, or failure. </p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource could not be found. </p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p> The input fails to satisfy the constraints specified by an Amazon Web Services service. </p>
 *
 * @throws {@link InvoicingServiceException}
 * <p>Base exception class for all service exceptions from Invoicing service.</p>
 *
 *
 * @example GetEinvoiceDocument in UBL 2.1 format
 * ```javascript
 * //
 * const input = {
 *   DocumentFormat: "UBL_2_1",
 *   EinvoiceId: "1111111111"
 * };
 * const command = new GetEinvoiceDocumentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Document: `<?xml version="1.0" encoding="UTF-8"?><Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"><cbc:ID xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">1111111111</cbc:ID></Invoice>`,
 *   DocumentFormat: "UBL_2_1",
 *   EinvoiceId: "1111111111"
 * }
 * *\/
 * ```
 *
 * @example GetEinvoiceDocument for an e-invoice that does not belong to the caller
 * ```javascript
 * //
 * const input = {
 *   DocumentFormat: "UBL_2_1",
 *   EinvoiceId: "2222222222"
 * };
 * const command = new GetEinvoiceDocumentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class GetEinvoiceDocumentCommand extends command<GetEinvoiceDocumentCommandInput, GetEinvoiceDocumentCommandOutput>(
  _ep0,
  _mw0,
  "GetEinvoiceDocument",
  GetEinvoiceDocument$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetEinvoiceDocumentRequest;
      output: GetEinvoiceDocumentResponse;
    };
    sdk: {
      input: GetEinvoiceDocumentCommandInput;
      output: GetEinvoiceDocumentCommandOutput;
    };
  };
}
