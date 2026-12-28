// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetStatementResultV2Command,
  GetStatementResultV2CommandInput,
  GetStatementResultV2CommandOutput,
} from "../commands/GetStatementResultV2Command";
import { RedshiftDataClient } from "../RedshiftDataClient";
import type { RedshiftDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetStatementResultV2: (
  config: RedshiftDataPaginationConfiguration,
  input: GetStatementResultV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<GetStatementResultV2CommandOutput, NonNullable<GetStatementResultV2CommandOutput["Records"]>[number]> = createPaginator<
  RedshiftDataPaginationConfiguration,
  GetStatementResultV2CommandInput,
  GetStatementResultV2CommandOutput,
  NonNullable<GetStatementResultV2CommandOutput["Records"]>[number]
>(RedshiftDataClient, GetStatementResultV2Command, "NextToken", "NextToken", "", "Records");
