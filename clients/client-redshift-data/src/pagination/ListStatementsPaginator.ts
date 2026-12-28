// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStatementsCommand,
  ListStatementsCommandInput,
  ListStatementsCommandOutput,
} from "../commands/ListStatementsCommand";
import { RedshiftDataClient } from "../RedshiftDataClient";
import type { RedshiftDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStatements: (
  config: RedshiftDataPaginationConfiguration,
  input: ListStatementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStatementsCommandOutput, NonNullable<ListStatementsCommandOutput["Statements"]>[number]> = createPaginator<
  RedshiftDataPaginationConfiguration,
  ListStatementsCommandInput,
  ListStatementsCommandOutput,
  NonNullable<ListStatementsCommandOutput["Statements"]>[number]
>(RedshiftDataClient, ListStatementsCommand, "NextToken", "NextToken", "MaxResults", "Statements");
