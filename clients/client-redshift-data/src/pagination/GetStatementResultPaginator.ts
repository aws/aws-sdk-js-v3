// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetStatementResultCommand,
  GetStatementResultCommandInput,
  GetStatementResultCommandOutput,
} from "../commands/GetStatementResultCommand";
import { RedshiftDataClient } from "../RedshiftDataClient";
import type { RedshiftDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetStatementResult: (
  config: RedshiftDataPaginationConfiguration,
  input: GetStatementResultCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetStatementResultCommandOutput, NonNullable<GetStatementResultCommandOutput["Records"]>[number]> = createPaginator<
  RedshiftDataPaginationConfiguration,
  GetStatementResultCommandInput,
  GetStatementResultCommandOutput,
  NonNullable<GetStatementResultCommandOutput["Records"]>[number]
>(RedshiftDataClient, GetStatementResultCommand, "NextToken", "NextToken", "", "Records");
