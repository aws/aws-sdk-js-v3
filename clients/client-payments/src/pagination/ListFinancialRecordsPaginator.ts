// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFinancialRecordsCommand,
  ListFinancialRecordsCommandInput,
  ListFinancialRecordsCommandOutput,
} from "../commands/ListFinancialRecordsCommand";
import { PaymentsClient } from "../PaymentsClient";
import type { PaymentsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFinancialRecords: (
  config: PaymentsPaginationConfiguration,
  input: ListFinancialRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFinancialRecordsCommandOutput, NonNullable<ListFinancialRecordsCommandOutput["financialRecordSummaries"]>[number]> = createPaginator<
  PaymentsPaginationConfiguration,
  ListFinancialRecordsCommandInput,
  ListFinancialRecordsCommandOutput,
  NonNullable<ListFinancialRecordsCommandOutput["financialRecordSummaries"]>[number]
>(PaymentsClient, ListFinancialRecordsCommand, "nextToken", "nextToken", "maxResults", "financialRecordSummaries");
