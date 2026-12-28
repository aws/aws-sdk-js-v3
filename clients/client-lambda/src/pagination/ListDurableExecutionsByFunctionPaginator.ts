// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDurableExecutionsByFunctionCommand,
  ListDurableExecutionsByFunctionCommandInput,
  ListDurableExecutionsByFunctionCommandOutput,
} from "../commands/ListDurableExecutionsByFunctionCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDurableExecutionsByFunction: (
  config: LambdaPaginationConfiguration,
  input: ListDurableExecutionsByFunctionCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDurableExecutionsByFunctionCommandOutput, NonNullable<ListDurableExecutionsByFunctionCommandOutput["DurableExecutions"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListDurableExecutionsByFunctionCommandInput,
  ListDurableExecutionsByFunctionCommandOutput,
  NonNullable<ListDurableExecutionsByFunctionCommandOutput["DurableExecutions"]>[number]
>(LambdaClient, ListDurableExecutionsByFunctionCommand, "Marker", "NextMarker", "MaxItems", "DurableExecutions");
