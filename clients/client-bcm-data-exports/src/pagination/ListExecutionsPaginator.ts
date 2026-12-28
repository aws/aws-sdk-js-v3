// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMDataExportsClient } from "../BCMDataExportsClient";
import {
  ListExecutionsCommand,
  ListExecutionsCommandInput,
  ListExecutionsCommandOutput,
} from "../commands/ListExecutionsCommand";
import type { BCMDataExportsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExecutions: (
  config: BCMDataExportsPaginationConfiguration,
  input: ListExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExecutionsCommandOutput, NonNullable<ListExecutionsCommandOutput["Executions"]>[number]> = createPaginator<
  BCMDataExportsPaginationConfiguration,
  ListExecutionsCommandInput,
  ListExecutionsCommandOutput,
  NonNullable<ListExecutionsCommandOutput["Executions"]>[number]
>(BCMDataExportsClient, ListExecutionsCommand, "NextToken", "NextToken", "MaxResults", "Executions");
