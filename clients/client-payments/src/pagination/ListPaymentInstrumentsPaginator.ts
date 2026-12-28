// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPaymentInstrumentsCommand,
  ListPaymentInstrumentsCommandInput,
  ListPaymentInstrumentsCommandOutput,
} from "../commands/ListPaymentInstrumentsCommand";
import { PaymentsClient } from "../PaymentsClient";
import type { PaymentsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPaymentInstruments: (
  config: PaymentsPaginationConfiguration,
  input: ListPaymentInstrumentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPaymentInstrumentsCommandOutput, NonNullable<ListPaymentInstrumentsCommandOutput["paymentInstrumentSummaries"]>[number]> = createPaginator<
  PaymentsPaginationConfiguration,
  ListPaymentInstrumentsCommandInput,
  ListPaymentInstrumentsCommandOutput,
  NonNullable<ListPaymentInstrumentsCommandOutput["paymentInstrumentSummaries"]>[number]
>(PaymentsClient, ListPaymentInstrumentsCommand, "nextToken", "nextToken", "maxResults", "paymentInstrumentSummaries");
