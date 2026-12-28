// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMDataExportsClient } from "../BCMDataExportsClient";
import { ListExportsCommand, ListExportsCommandInput, ListExportsCommandOutput } from "../commands/ListExportsCommand";
import type { BCMDataExportsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExports: (
  config: BCMDataExportsPaginationConfiguration,
  input: ListExportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExportsCommandOutput, NonNullable<ListExportsCommandOutput["Exports"]>[number]> = createPaginator<
  BCMDataExportsPaginationConfiguration,
  ListExportsCommandInput,
  ListExportsCommandOutput,
  NonNullable<ListExportsCommandOutput["Exports"]>[number]
>(BCMDataExportsClient, ListExportsCommand, "NextToken", "NextToken", "MaxResults", "Exports");
