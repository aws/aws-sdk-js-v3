// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOperationsCommand,
  ListOperationsCommandInput,
  ListOperationsCommandOutput,
} from "../commands/ListOperationsCommand";
import { SsmSapClient } from "../SsmSapClient";
import type { SsmSapPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOperations: (
  config: SsmSapPaginationConfiguration,
  input: ListOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOperationsCommandOutput, NonNullable<ListOperationsCommandOutput["Operations"]>[number]> = createPaginator<
  SsmSapPaginationConfiguration,
  ListOperationsCommandInput,
  ListOperationsCommandOutput,
  NonNullable<ListOperationsCommandOutput["Operations"]>[number]
>(SsmSapClient, ListOperationsCommand, "NextToken", "NextToken", "MaxResults", "Operations");
