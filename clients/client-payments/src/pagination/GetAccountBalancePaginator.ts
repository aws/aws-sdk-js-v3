// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAccountBalanceCommand,
  GetAccountBalanceCommandInput,
  GetAccountBalanceCommandOutput,
} from "../commands/GetAccountBalanceCommand";
import { PaymentsClient } from "../PaymentsClient";
import type { PaymentsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAccountBalance: (
  config: PaymentsPaginationConfiguration,
  input: GetAccountBalanceCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAccountBalanceCommandOutput, NonNullable<GetAccountBalanceCommandOutput["accountBalances"]>[number]> = createPaginator<
  PaymentsPaginationConfiguration,
  GetAccountBalanceCommandInput,
  GetAccountBalanceCommandOutput,
  NonNullable<GetAccountBalanceCommandOutput["accountBalances"]>[number]
>(PaymentsClient, GetAccountBalanceCommand, "nextToken", "nextToken", "maxResults", "accountBalances");
