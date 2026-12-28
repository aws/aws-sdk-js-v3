// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataTableValuesCommand,
  ListDataTableValuesCommandInput,
  ListDataTableValuesCommandOutput,
} from "../commands/ListDataTableValuesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataTableValues: (
  config: ConnectPaginationConfiguration,
  input: ListDataTableValuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataTableValuesCommandOutput, NonNullable<ListDataTableValuesCommandOutput["Values"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListDataTableValuesCommandInput,
  ListDataTableValuesCommandOutput,
  NonNullable<ListDataTableValuesCommandOutput["Values"]>[number]
>(ConnectClient, ListDataTableValuesCommand, "NextToken", "NextToken", "MaxResults", "Values");
