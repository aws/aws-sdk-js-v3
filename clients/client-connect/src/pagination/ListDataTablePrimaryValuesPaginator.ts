// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataTablePrimaryValuesCommand,
  ListDataTablePrimaryValuesCommandInput,
  ListDataTablePrimaryValuesCommandOutput,
} from "../commands/ListDataTablePrimaryValuesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataTablePrimaryValues: (
  config: ConnectPaginationConfiguration,
  input: ListDataTablePrimaryValuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataTablePrimaryValuesCommandOutput, NonNullable<ListDataTablePrimaryValuesCommandOutput["PrimaryValuesList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListDataTablePrimaryValuesCommandInput,
  ListDataTablePrimaryValuesCommandOutput,
  NonNullable<ListDataTablePrimaryValuesCommandOutput["PrimaryValuesList"]>[number]
>(ConnectClient, ListDataTablePrimaryValuesCommand, "NextToken", "NextToken", "MaxResults", "PrimaryValuesList");
