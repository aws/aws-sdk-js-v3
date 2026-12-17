// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateProcurementPortalPreferenceRequest,
  CreateProcurementPortalPreferenceResponse,
} from "../models/models_0";
import { CreateProcurementPortalPreference$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateProcurementPortalPreferenceCommand}.
 */
export interface CreateProcurementPortalPreferenceCommandInput extends CreateProcurementPortalPreferenceRequest {}
/**
 * @public
 *
 * The output of {@link CreateProcurementPortalPreferenceCommand}.
 */
export interface CreateProcurementPortalPreferenceCommandOutput extends CreateProcurementPortalPreferenceResponse, __MetadataBearer {}

/**
 * ***This feature API is subject to changing at any time. For more information, see the [Amazon Web Services Service
 * Terms](https://aws.amazon.com/service-terms/) (Betas and Previews).***
 *
 * Creates a procurement portal preference configuration for e-invoice delivery and purchase order retrieval. This preference defines how
 * invoices are delivered to a procurement portal and how purchase orders are retrieved.
 *
 * A `CUSTOM` preference doesn't connect to a procurement portal. When Amazon Web Services issues an e-invoice that matches the
 * preference, Amazon Web Services sends an `Einvoice Issued` event to the default Amazon EventBridge event bus in your account in the US
 * East (N. Virginia) Region. A `CUSTOM` preference supports e-invoice delivery only. Some required members don't apply to `CUSTOM` and
 * take placeholder values, as described for each member. A `CUSTOM` preference doesn't support Marketplace PunchOut. If you set
 * `MarketplacePunchOutEnabled` to `true` or specify `MarketplacePunchOutPreference`, the request fails with a `ValidationException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { InvoicingClient, CreateProcurementPortalPreferenceCommand } from "@aws-sdk/client-invoicing"; // ES Modules import
 * // const { InvoicingClient, CreateProcurementPortalPreferenceCommand } = require("@aws-sdk/client-invoicing"); // CommonJS import
 * // import type { InvoicingClientConfig } from "@aws-sdk/client-invoicing";
 * const config = {}; // type is InvoicingClientConfig
 * const client = new InvoicingClient(config);
 * const input = { // CreateProcurementPortalPreferenceRequest
 *   ProcurementPortalName: "SAP_BUSINESS_NETWORK" || "COUPA" || "JAGGAER" || "ZIP" || "CUSTOM", // required
 *   BuyerDomain: "NetworkID", // required
 *   BuyerIdentifier: "STRING_VALUE", // required
 *   EinvoiceDeliveryEmail: "STRING_VALUE",
 *   SupplierDomain: "NetworkID", // required
 *   SupplierIdentifier: "STRING_VALUE", // required
 *   Selector: { // ProcurementPortalPreferenceSelector
 *     InvoiceUnitArns: [ // InvoiceUnitArns
 *       "STRING_VALUE",
 *     ],
 *     SellerOfRecords: [ // SellerOfRecords
 *       "STRING_VALUE",
 *     ],
 *   },
 *   ProcurementPortalSharedSecret: "STRING_VALUE",
 *   ProcurementPortalInstanceEndpoint: "STRING_VALUE",
 *   TestEnvPreference: { // TestEnvPreferenceInput
 *     BuyerDomain: "NetworkID", // required
 *     BuyerIdentifier: "STRING_VALUE", // required
 *     SupplierDomain: "NetworkID", // required
 *     SupplierIdentifier: "STRING_VALUE", // required
 *     ProcurementPortalSharedSecret: "STRING_VALUE",
 *     ProcurementPortalInstanceEndpoint: "STRING_VALUE",
 *     EinvoiceDeliveryEmail: "STRING_VALUE",
 *   },
 *   EinvoiceDeliveryEnabled: true || false, // required
 *   EinvoiceDeliveryPreference: { // EinvoiceDeliveryPreference
 *     EinvoiceDeliveryDocumentTypes: [ // EinvoiceDeliveryDocumentTypes // required
 *       "AWS_CLOUD_INVOICE" || "AWS_CLOUD_CREDIT_MEMO" || "AWS_MARKETPLACE_INVOICE" || "AWS_MARKETPLACE_CREDIT_MEMO" || "AWS_REQUEST_FOR_PAYMENT",
 *     ],
 *     EinvoiceDeliveryAttachmentTypes: [ // EinvoiceDeliveryAttachmentTypes
 *       "INVOICE_PDF" || "RFP_PDF",
 *     ],
 *     Protocol: "CXML" || "UBL", // required
 *     PurchaseOrderDataSources: [ // PurchaseOrderDataSources // required
 *       { // PurchaseOrderDataSource
 *         EinvoiceDeliveryDocumentType: "AWS_CLOUD_INVOICE" || "AWS_CLOUD_CREDIT_MEMO" || "AWS_MARKETPLACE_INVOICE" || "AWS_MARKETPLACE_CREDIT_MEMO" || "AWS_REQUEST_FOR_PAYMENT",
 *         PurchaseOrderDataSourceType: "ASSOCIATED_PURCHASE_ORDER_REQUIRED" || "PURCHASE_ORDER_NOT_REQUIRED",
 *       },
 *     ],
 *     ConnectionTestingMethod: "PROD_ENV_DOLLAR_TEST" || "TEST_ENV_REPLAY_TEST", // required
 *     EinvoiceDeliveryActivationDate: new Date("TIMESTAMP"), // required
 *   },
 *   PurchaseOrderRetrievalEnabled: true || false, // required
 *   MarketplacePunchOutEnabled: true || false,
 *   MarketplacePunchOutPreference: { // MarketplacePunchOutPreference
 *     ApprovalRequestRedirectUrl: "STRING_VALUE",
 *   },
 *   Contacts: [ // Contacts
 *     { // Contact
 *       Name: "STRING_VALUE",
 *       Email: "STRING_VALUE",
 *     },
 *   ],
 *   ResourceTags: [ // ResourceTagList
 *     { // ResourceTag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new CreateProcurementPortalPreferenceCommand(input);
 * const response = await client.send(command);
 * // { // CreateProcurementPortalPreferenceResponse
 * //   ProcurementPortalPreferenceArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateProcurementPortalPreferenceCommandInput - {@link CreateProcurementPortalPreferenceCommandInput}
 * @returns {@link CreateProcurementPortalPreferenceCommandOutput}
 * @see {@link CreateProcurementPortalPreferenceCommandInput} for command's `input` shape.
 * @see {@link CreateProcurementPortalPreferenceCommandOutput} for command's `response` shape.
 * @see {@link InvoicingClientResolvedConfig | config} for InvoicingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have sufficient access to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request could not be completed due to a conflict with the current state of the resource. This exception occurs when a concurrent
 * modification is detected during an update operation, or when attempting to create a resource that already exists.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The processing request failed because of an unknown error, exception, or failure.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request was rejected because it attempted to create resources beyond the current Amazon Web Services account limits. The error
 * message describes the limit exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints specified by an Amazon Web Services service.
 *
 * @throws {@link InvoicingServiceException}
 *
 * Base exception class for all service exceptions from Invoicing service.
 *
 * @example CreateProcurementPortalPreference for Coupa
 * ```javascript
 * //
 * const input = {
 *   BuyerDomain: "NetworkID",
 *   BuyerIdentifier: "BuyerId_1",
 *   ClientToken: "e362c68e-4e74-48d7-9228-0bc5aa447b42",
 *   Contacts: [
 *     {
 *       Email: "example-placeholder@amazon.com",
 *       Name: "John Doe"
 *     }
 *   ],
 *   EinvoiceDeliveryEnabled: true,
 *   EinvoiceDeliveryPreference: {
 *     ConnectionTestingMethod: "PROD_ENV_DOLLAR_TEST",
 *     EinvoiceDeliveryActivationDate: 1.750279280091E9,
 *     EinvoiceDeliveryAttachmentTypes: [
 *       "INVOICE_PDF"
 *     ],
 *     EinvoiceDeliveryDocumentTypes: [
 *       "AWS_CLOUD_INVOICE"
 *     ],
 *     Protocol: "CXML",
 *     PurchaseOrderDataSources: [
 *       {
 *         EinvoiceDeliveryDocumentType: "AWS_CLOUD_INVOICE",
 *         PurchaseOrderDataSourceType: "ASSOCIATED_PURCHASE_ORDER_REQUIRED"
 *       }
 *     ]
 *   },
 *   MarketplacePunchOutEnabled: true,
 *   MarketplacePunchOutPreference: {
 *     ApprovalRequestRedirectUrl: "https://www.placeholder-domain.test/approvals"
 *   },
 *   ProcurementPortalInstanceEndpoint: "https://www.placeholder-domain.test",
 *   ProcurementPortalName: "COUPA",
 *   ProcurementPortalSharedSecret: "Coupa_Secret",
 *   PurchaseOrderRetrievalEnabled: true,
 *   ResourceTags: [
 *     {
 *       Key: "testKey",
 *       Value: "testValue"
 *     }
 *   ],
 *   Selector: {
 *     InvoiceUnitArns: [
 *       "arn:aws:invoicing::111111111111:invoice-unit/12345678",
 *       "arn:aws:invoicing::111111111111:invoice-unit/12345679"
 *     ],
 *     SellerOfRecords: [
 *       "AWS_INC",
 *       "AWS_EUROPE"
 *     ]
 *   },
 *   SupplierDomain: "NetworkID",
 *   SupplierIdentifier: "SupplierId_1",
 *   TestEnvPreference: {
 *     BuyerDomain: "NetworkID",
 *     BuyerIdentifier: "BuyerId_1_Test",
 *     ProcurementPortalInstanceEndpoint: "https://www.placeholder-domain.test",
 *     ProcurementPortalSharedSecret: "Coupa_Secret_test",
 *     SupplierDomain: "NetworkID",
 *     SupplierIdentifier: "SupplierId_1_Test"
 *   }
 * };
 * const command = new CreateProcurementPortalPreferenceCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ProcurementPortalPreferenceArn: "arn:aws:invoicing::111111111111:procurement-portal-preference/a34fd666-7810-4414-9360-aaa4bcab0abd"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateProcurementPortalPreferenceCommand extends command<CreateProcurementPortalPreferenceCommandInput, CreateProcurementPortalPreferenceCommandOutput>(
  _ep0,
  _mw0,
  "CreateProcurementPortalPreference",
  CreateProcurementPortalPreference$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateProcurementPortalPreferenceRequest;
      output: CreateProcurementPortalPreferenceResponse;
    };
    sdk: {
      input: CreateProcurementPortalPreferenceCommandInput;
      output: CreateProcurementPortalPreferenceCommandOutput;
    };
  };
}
