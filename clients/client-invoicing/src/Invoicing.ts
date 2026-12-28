// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type BatchGetInvoiceProfileCommandInput,
  type BatchGetInvoiceProfileCommandOutput,
  BatchGetInvoiceProfileCommand,
} from "./commands/BatchGetInvoiceProfileCommand";
import {
  type CreateInvoiceUnitCommandInput,
  type CreateInvoiceUnitCommandOutput,
  CreateInvoiceUnitCommand,
} from "./commands/CreateInvoiceUnitCommand";
import {
  type CreateProcurementPortalPreferenceCommandInput,
  type CreateProcurementPortalPreferenceCommandOutput,
  CreateProcurementPortalPreferenceCommand,
} from "./commands/CreateProcurementPortalPreferenceCommand";
import {
  type DeleteInvoiceUnitCommandInput,
  type DeleteInvoiceUnitCommandOutput,
  DeleteInvoiceUnitCommand,
} from "./commands/DeleteInvoiceUnitCommand";
import {
  type DeleteProcurementPortalPreferenceCommandInput,
  type DeleteProcurementPortalPreferenceCommandOutput,
  DeleteProcurementPortalPreferenceCommand,
} from "./commands/DeleteProcurementPortalPreferenceCommand";
import {
  type GetEinvoiceDocumentCommandInput,
  type GetEinvoiceDocumentCommandOutput,
  GetEinvoiceDocumentCommand,
} from "./commands/GetEinvoiceDocumentCommand";
import {
  type GetInvoicePDFCommandInput,
  type GetInvoicePDFCommandOutput,
  GetInvoicePDFCommand,
} from "./commands/GetInvoicePDFCommand";
import {
  type GetInvoiceUnitCommandInput,
  type GetInvoiceUnitCommandOutput,
  GetInvoiceUnitCommand,
} from "./commands/GetInvoiceUnitCommand";
import {
  type GetProcurementPortalPreferenceCommandInput,
  type GetProcurementPortalPreferenceCommandOutput,
  GetProcurementPortalPreferenceCommand,
} from "./commands/GetProcurementPortalPreferenceCommand";
import {
  type ListInvoiceSummariesCommandInput,
  type ListInvoiceSummariesCommandOutput,
  ListInvoiceSummariesCommand,
} from "./commands/ListInvoiceSummariesCommand";
import {
  type ListInvoiceUnitsCommandInput,
  type ListInvoiceUnitsCommandOutput,
  ListInvoiceUnitsCommand,
} from "./commands/ListInvoiceUnitsCommand";
import {
  type ListProcurementPortalPreferencesCommandInput,
  type ListProcurementPortalPreferencesCommandOutput,
  ListProcurementPortalPreferencesCommand,
} from "./commands/ListProcurementPortalPreferencesCommand";
import {
  type ListProcurementPortalsCommandInput,
  type ListProcurementPortalsCommandOutput,
  ListProcurementPortalsCommand,
} from "./commands/ListProcurementPortalsCommand";
import {
  type ListProcurementPortalSuppliersCommandInput,
  type ListProcurementPortalSuppliersCommandOutput,
  ListProcurementPortalSuppliersCommand,
} from "./commands/ListProcurementPortalSuppliersCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PutProcurementPortalPreferenceCommandInput,
  type PutProcurementPortalPreferenceCommandOutput,
  PutProcurementPortalPreferenceCommand,
} from "./commands/PutProcurementPortalPreferenceCommand";
import {
  type SendProcurementPortalValidationCommandInput,
  type SendProcurementPortalValidationCommandOutput,
  SendProcurementPortalValidationCommand,
} from "./commands/SendProcurementPortalValidationCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateInvoiceUnitCommandInput,
  type UpdateInvoiceUnitCommandOutput,
  UpdateInvoiceUnitCommand,
} from "./commands/UpdateInvoiceUnitCommand";
import {
  type UpdateProcurementPortalPreferenceStatusCommandInput,
  type UpdateProcurementPortalPreferenceStatusCommandOutput,
  UpdateProcurementPortalPreferenceStatusCommand,
} from "./commands/UpdateProcurementPortalPreferenceStatusCommand";
import {
  type VerifyProcurementPortalValidationCommandInput,
  type VerifyProcurementPortalValidationCommandOutput,
  VerifyProcurementPortalValidationCommand,
} from "./commands/VerifyProcurementPortalValidationCommand";
import { InvoicingClient } from "./InvoicingClient";
import { paginateListInvoiceSummaries } from "./pagination/ListInvoiceSummariesPaginator";
import { paginateListInvoiceUnits } from "./pagination/ListInvoiceUnitsPaginator";
import { paginateListProcurementPortalPreferences } from "./pagination/ListProcurementPortalPreferencesPaginator";
import { paginateListProcurementPortals } from "./pagination/ListProcurementPortalsPaginator";
import { paginateListProcurementPortalSuppliers } from "./pagination/ListProcurementPortalSuppliersPaginator";

const commands = {
  BatchGetInvoiceProfileCommand,
  CreateInvoiceUnitCommand,
  CreateProcurementPortalPreferenceCommand,
  DeleteInvoiceUnitCommand,
  DeleteProcurementPortalPreferenceCommand,
  GetEinvoiceDocumentCommand,
  GetInvoicePDFCommand,
  GetInvoiceUnitCommand,
  GetProcurementPortalPreferenceCommand,
  ListInvoiceSummariesCommand,
  ListInvoiceUnitsCommand,
  ListProcurementPortalPreferencesCommand,
  ListProcurementPortalsCommand,
  ListProcurementPortalSuppliersCommand,
  ListTagsForResourceCommand,
  PutProcurementPortalPreferenceCommand,
  SendProcurementPortalValidationCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateInvoiceUnitCommand,
  UpdateProcurementPortalPreferenceStatusCommand,
  VerifyProcurementPortalValidationCommand,
};
const paginators = {
  paginateListInvoiceSummaries,
  paginateListInvoiceUnits,
  paginateListProcurementPortalPreferences,
  paginateListProcurementPortals,
  paginateListProcurementPortalSuppliers,
};

/**
 * @public
 */
export interface InvoicingRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Invoicing {
  /**
   * @see {@link BatchGetInvoiceProfileCommand}
   */
  batchGetInvoiceProfile(
    args: BatchGetInvoiceProfileCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<BatchGetInvoiceProfileCommandOutput>;
  batchGetInvoiceProfile(
    args: BatchGetInvoiceProfileCommandInput,
    cb: (err: any, data?: BatchGetInvoiceProfileCommandOutput) => void
  ): void;
  batchGetInvoiceProfile(
    args: BatchGetInvoiceProfileCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: BatchGetInvoiceProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInvoiceUnitCommand}
   */
  createInvoiceUnit(
    args: CreateInvoiceUnitCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<CreateInvoiceUnitCommandOutput>;
  createInvoiceUnit(
    args: CreateInvoiceUnitCommandInput,
    cb: (err: any, data?: CreateInvoiceUnitCommandOutput) => void
  ): void;
  createInvoiceUnit(
    args: CreateInvoiceUnitCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: CreateInvoiceUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProcurementPortalPreferenceCommand}
   */
  createProcurementPortalPreference(
    args: CreateProcurementPortalPreferenceCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<CreateProcurementPortalPreferenceCommandOutput>;
  createProcurementPortalPreference(
    args: CreateProcurementPortalPreferenceCommandInput,
    cb: (err: any, data?: CreateProcurementPortalPreferenceCommandOutput) => void
  ): void;
  createProcurementPortalPreference(
    args: CreateProcurementPortalPreferenceCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: CreateProcurementPortalPreferenceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInvoiceUnitCommand}
   */
  deleteInvoiceUnit(
    args: DeleteInvoiceUnitCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<DeleteInvoiceUnitCommandOutput>;
  deleteInvoiceUnit(
    args: DeleteInvoiceUnitCommandInput,
    cb: (err: any, data?: DeleteInvoiceUnitCommandOutput) => void
  ): void;
  deleteInvoiceUnit(
    args: DeleteInvoiceUnitCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: DeleteInvoiceUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProcurementPortalPreferenceCommand}
   */
  deleteProcurementPortalPreference(
    args: DeleteProcurementPortalPreferenceCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<DeleteProcurementPortalPreferenceCommandOutput>;
  deleteProcurementPortalPreference(
    args: DeleteProcurementPortalPreferenceCommandInput,
    cb: (err: any, data?: DeleteProcurementPortalPreferenceCommandOutput) => void
  ): void;
  deleteProcurementPortalPreference(
    args: DeleteProcurementPortalPreferenceCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: DeleteProcurementPortalPreferenceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEinvoiceDocumentCommand}
   */
  getEinvoiceDocument(
    args: GetEinvoiceDocumentCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<GetEinvoiceDocumentCommandOutput>;
  getEinvoiceDocument(
    args: GetEinvoiceDocumentCommandInput,
    cb: (err: any, data?: GetEinvoiceDocumentCommandOutput) => void
  ): void;
  getEinvoiceDocument(
    args: GetEinvoiceDocumentCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: GetEinvoiceDocumentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInvoicePDFCommand}
   */
  getInvoicePDF(
    args: GetInvoicePDFCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<GetInvoicePDFCommandOutput>;
  getInvoicePDF(
    args: GetInvoicePDFCommandInput,
    cb: (err: any, data?: GetInvoicePDFCommandOutput) => void
  ): void;
  getInvoicePDF(
    args: GetInvoicePDFCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: GetInvoicePDFCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInvoiceUnitCommand}
   */
  getInvoiceUnit(
    args: GetInvoiceUnitCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<GetInvoiceUnitCommandOutput>;
  getInvoiceUnit(
    args: GetInvoiceUnitCommandInput,
    cb: (err: any, data?: GetInvoiceUnitCommandOutput) => void
  ): void;
  getInvoiceUnit(
    args: GetInvoiceUnitCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: GetInvoiceUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProcurementPortalPreferenceCommand}
   */
  getProcurementPortalPreference(
    args: GetProcurementPortalPreferenceCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<GetProcurementPortalPreferenceCommandOutput>;
  getProcurementPortalPreference(
    args: GetProcurementPortalPreferenceCommandInput,
    cb: (err: any, data?: GetProcurementPortalPreferenceCommandOutput) => void
  ): void;
  getProcurementPortalPreference(
    args: GetProcurementPortalPreferenceCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: GetProcurementPortalPreferenceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvoiceSummariesCommand}
   */
  listInvoiceSummaries(
    args: ListInvoiceSummariesCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<ListInvoiceSummariesCommandOutput>;
  listInvoiceSummaries(
    args: ListInvoiceSummariesCommandInput,
    cb: (err: any, data?: ListInvoiceSummariesCommandOutput) => void
  ): void;
  listInvoiceSummaries(
    args: ListInvoiceSummariesCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: ListInvoiceSummariesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvoiceUnitsCommand}
   */
  listInvoiceUnits(): Promise<ListInvoiceUnitsCommandOutput>;
  listInvoiceUnits(
    args: ListInvoiceUnitsCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<ListInvoiceUnitsCommandOutput>;
  listInvoiceUnits(
    args: ListInvoiceUnitsCommandInput,
    cb: (err: any, data?: ListInvoiceUnitsCommandOutput) => void
  ): void;
  listInvoiceUnits(
    args: ListInvoiceUnitsCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: ListInvoiceUnitsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProcurementPortalPreferencesCommand}
   */
  listProcurementPortalPreferences(): Promise<ListProcurementPortalPreferencesCommandOutput>;
  listProcurementPortalPreferences(
    args: ListProcurementPortalPreferencesCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<ListProcurementPortalPreferencesCommandOutput>;
  listProcurementPortalPreferences(
    args: ListProcurementPortalPreferencesCommandInput,
    cb: (err: any, data?: ListProcurementPortalPreferencesCommandOutput) => void
  ): void;
  listProcurementPortalPreferences(
    args: ListProcurementPortalPreferencesCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: ListProcurementPortalPreferencesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProcurementPortalsCommand}
   */
  listProcurementPortals(): Promise<ListProcurementPortalsCommandOutput>;
  listProcurementPortals(
    args: ListProcurementPortalsCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<ListProcurementPortalsCommandOutput>;
  listProcurementPortals(
    args: ListProcurementPortalsCommandInput,
    cb: (err: any, data?: ListProcurementPortalsCommandOutput) => void
  ): void;
  listProcurementPortals(
    args: ListProcurementPortalsCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: ListProcurementPortalsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProcurementPortalSuppliersCommand}
   */
  listProcurementPortalSuppliers(
    args: ListProcurementPortalSuppliersCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<ListProcurementPortalSuppliersCommandOutput>;
  listProcurementPortalSuppliers(
    args: ListProcurementPortalSuppliersCommandInput,
    cb: (err: any, data?: ListProcurementPortalSuppliersCommandOutput) => void
  ): void;
  listProcurementPortalSuppliers(
    args: ListProcurementPortalSuppliersCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: ListProcurementPortalSuppliersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutProcurementPortalPreferenceCommand}
   */
  putProcurementPortalPreference(
    args: PutProcurementPortalPreferenceCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<PutProcurementPortalPreferenceCommandOutput>;
  putProcurementPortalPreference(
    args: PutProcurementPortalPreferenceCommandInput,
    cb: (err: any, data?: PutProcurementPortalPreferenceCommandOutput) => void
  ): void;
  putProcurementPortalPreference(
    args: PutProcurementPortalPreferenceCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: PutProcurementPortalPreferenceCommandOutput) => void
  ): void;

  /**
   * @see {@link SendProcurementPortalValidationCommand}
   */
  sendProcurementPortalValidation(
    args: SendProcurementPortalValidationCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<SendProcurementPortalValidationCommandOutput>;
  sendProcurementPortalValidation(
    args: SendProcurementPortalValidationCommandInput,
    cb: (err: any, data?: SendProcurementPortalValidationCommandOutput) => void
  ): void;
  sendProcurementPortalValidation(
    args: SendProcurementPortalValidationCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: SendProcurementPortalValidationCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInvoiceUnitCommand}
   */
  updateInvoiceUnit(
    args: UpdateInvoiceUnitCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<UpdateInvoiceUnitCommandOutput>;
  updateInvoiceUnit(
    args: UpdateInvoiceUnitCommandInput,
    cb: (err: any, data?: UpdateInvoiceUnitCommandOutput) => void
  ): void;
  updateInvoiceUnit(
    args: UpdateInvoiceUnitCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: UpdateInvoiceUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProcurementPortalPreferenceStatusCommand}
   */
  updateProcurementPortalPreferenceStatus(
    args: UpdateProcurementPortalPreferenceStatusCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<UpdateProcurementPortalPreferenceStatusCommandOutput>;
  updateProcurementPortalPreferenceStatus(
    args: UpdateProcurementPortalPreferenceStatusCommandInput,
    cb: (err: any, data?: UpdateProcurementPortalPreferenceStatusCommandOutput) => void
  ): void;
  updateProcurementPortalPreferenceStatus(
    args: UpdateProcurementPortalPreferenceStatusCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: UpdateProcurementPortalPreferenceStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link VerifyProcurementPortalValidationCommand}
   */
  verifyProcurementPortalValidation(
    args: VerifyProcurementPortalValidationCommandInput,
    options?: InvoicingRequestOptions
  ): Promise<VerifyProcurementPortalValidationCommandOutput>;
  verifyProcurementPortalValidation(
    args: VerifyProcurementPortalValidationCommandInput,
    cb: (err: any, data?: VerifyProcurementPortalValidationCommandOutput) => void
  ): void;
  verifyProcurementPortalValidation(
    args: VerifyProcurementPortalValidationCommandInput,
    options: InvoicingRequestOptions,
    cb: (err: any, data?: VerifyProcurementPortalValidationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvoiceSummariesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInvoiceSummariesCommandOutput}.
   */
  paginateListInvoiceSummaries(
    args: ListInvoiceSummariesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInvoiceSummariesCommandOutput, NonNullable<ListInvoiceSummariesCommandOutput["InvoiceSummaries"]>[number]>;

  /**
   * @see {@link ListInvoiceUnitsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInvoiceUnitsCommandOutput}.
   */
  paginateListInvoiceUnits(
    args?: ListInvoiceUnitsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInvoiceUnitsCommandOutput, NonNullable<ListInvoiceUnitsCommandOutput["InvoiceUnits"]>[number]>;

  /**
   * @see {@link ListProcurementPortalPreferencesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProcurementPortalPreferencesCommandOutput}.
   */
  paginateListProcurementPortalPreferences(
    args?: ListProcurementPortalPreferencesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProcurementPortalPreferencesCommandOutput, NonNullable<ListProcurementPortalPreferencesCommandOutput["ProcurementPortalPreferences"]>[number]>;

  /**
   * @see {@link ListProcurementPortalsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProcurementPortalsCommandOutput}.
   */
  paginateListProcurementPortals(
    args?: ListProcurementPortalsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProcurementPortalsCommandOutput, NonNullable<ListProcurementPortalsCommandOutput["ProcurementPortals"]>[number]>;

  /**
   * @see {@link ListProcurementPortalSuppliersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProcurementPortalSuppliersCommandOutput}.
   */
  paginateListProcurementPortalSuppliers(
    args: ListProcurementPortalSuppliersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProcurementPortalSuppliersCommandOutput, NonNullable<ListProcurementPortalSuppliersCommandOutput["ProcurementPortalSuppliers"]>[number]>;
}

/**
 * **Amazon Web Services Invoice Configuration**
 *
 * You can use Amazon Web Services Invoice Configuration APIs to programmatically create, update, delete, get, and list invoice units. You
 * can also programmatically fetch the information of the invoice receiver. For example, business legal name, address, and invoicing
 * contacts.
 *
 * You can use Amazon Web Services Invoice Configuration to receive separate Amazon Web Services invoices based your organizational needs.
 * By using Amazon Web Services Invoice Configuration, you can configure invoice units that are groups of Amazon Web Services accounts
 * that represent your business entities, and receive separate invoices for each business entity. You can also assign a unique member or
 * payer account as the invoice receiver for each invoice unit. As you create new accounts within your Organizations using Amazon Web
 * Services Invoice Configuration APIs, you can automate the creation of new invoice units and subsequently automate the addition of new
 * accounts to your invoice units.
 *
 * **Amazon Web Services Procurement Portal Preferences**
 *
 * You can use Amazon Web Services Procurement Portal Preferences APIs to programmatically create, update, delete, get, and list
 * procurement portal connections and e-invoice delivery settings. You can also programmatically fetch and modify the status of
 * procurement portal configurations. For example, SAP Business Network or Coupa connections, configure e-invoice delivery and purchase
 * order retrieval features.
 *
 * You can use Amazon Web Services Procurement Portal Preferences to connect e-invoice delivery to your procurement portals based on your
 * organizational needs. By using Amazon Web Services Procurement Portal Preferences, you can configure connections to SAP Business
 * Network and Coupa procurement portals that retrieve purchase orders and deliver Amazon Web Services invoices on the same day they are
 * generated. You can also set up testing environments to validate invoice delivery without affecting live transactions, and manage
 * contact information for portal setup and support.
 *
 * If you don't use a supported procurement portal, you can create a `CUSTOM` procurement portal preference. Amazon Web Services then
 * sends an Amazon EventBridge event to your account each time it issues a matching e-invoice, so you can build your own e-invoice
 * integration.
 *
 * Administrative users should understand that billing read-only policies will show all procurement portal connection details. Review your
 * IAM policies to ensure appropriate access controls are in place for procurement portal preferences.
 *
 * **Amazon Web Services Invoice Management**
 *
 * You can use Amazon Web Services Invoice Management APIs to programmatically list invoice summaries and get invoice documents. You can
 * also programmatically fetch invoice documents with S3 pre-signed URLs.
 *
 * You can use Amazon Web Services Invoice Management to access invoice information based on your organizational needs. By using Amazon
 * Web Services Invoice Management, you can retrieve paginated lists of invoice summaries that include invoice metadata such as invoice
 * IDs, amounts, and currencies without downloading documents. You can also download invoice documents in PDF format using S3 pre-signed
 * URLs with built-in expiration. As you manage invoices across your organization using Amazon Web Services Invoice Management APIs, you
 * can create invoice retrieval processes and integrate invoice data into your financial systems.
 *
 * Service endpoint
 *
 * You can use the following endpoints for Amazon Web Services Invoice Configuration, Amazon Web Services Procurement Portal Preferences,
 * and Amazon Web Services Invoice Management:
 *
 * - `https://invoicing.us-east-1.api.aws`
 *
 * @public
 */
export class Invoicing extends InvoicingClient implements Invoicing {}
createAggregatedClient(commands, Invoicing, { paginators });
