// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessesCommand,
  ListAccessesCommandInput,
  ListAccessesCommandOutput,
} from "../commands/ListAccessesCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccesses: (
  config: TransferPaginationConfiguration,
  input: ListAccessesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessesCommandOutput, NonNullable<ListAccessesCommandOutput["Accesses"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListAccessesCommandInput,
  ListAccessesCommandOutput,
  NonNullable<ListAccessesCommandOutput["Accesses"]>[number]
>(TransferClient, ListAccessesCommand, "NextToken", "NextToken", "MaxResults", "Accesses");
