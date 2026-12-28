// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOfferingTransactionsCommand,
  ListOfferingTransactionsCommandInput,
  ListOfferingTransactionsCommandOutput,
} from "../commands/ListOfferingTransactionsCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOfferingTransactions: (
  config: DeviceFarmPaginationConfiguration,
  input: ListOfferingTransactionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOfferingTransactionsCommandOutput, NonNullable<ListOfferingTransactionsCommandOutput["offeringTransactions"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListOfferingTransactionsCommandInput,
  ListOfferingTransactionsCommandOutput,
  NonNullable<ListOfferingTransactionsCommandOutput["offeringTransactions"]>[number]
>(DeviceFarmClient, ListOfferingTransactionsCommand, "nextToken", "nextToken", "", "offeringTransactions");
