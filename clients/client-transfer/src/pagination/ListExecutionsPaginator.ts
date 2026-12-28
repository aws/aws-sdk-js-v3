// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExecutionsCommand,
  ListExecutionsCommandInput,
  ListExecutionsCommandOutput,
} from "../commands/ListExecutionsCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExecutions: (
  config: TransferPaginationConfiguration,
  input: ListExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExecutionsCommandOutput, NonNullable<ListExecutionsCommandOutput["Executions"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListExecutionsCommandInput,
  ListExecutionsCommandOutput,
  NonNullable<ListExecutionsCommandOutput["Executions"]>[number]
>(TransferClient, ListExecutionsCommand, "NextToken", "NextToken", "MaxResults", "Executions");
