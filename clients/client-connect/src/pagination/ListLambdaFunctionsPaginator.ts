// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLambdaFunctionsCommand,
  ListLambdaFunctionsCommandInput,
  ListLambdaFunctionsCommandOutput,
} from "../commands/ListLambdaFunctionsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLambdaFunctions: (
  config: ConnectPaginationConfiguration,
  input: ListLambdaFunctionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLambdaFunctionsCommandOutput, NonNullable<ListLambdaFunctionsCommandOutput["LambdaFunctions"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListLambdaFunctionsCommandInput,
  ListLambdaFunctionsCommandOutput,
  NonNullable<ListLambdaFunctionsCommandOutput["LambdaFunctions"]>[number]
>(ConnectClient, ListLambdaFunctionsCommand, "NextToken", "NextToken", "MaxResults", "LambdaFunctions");
