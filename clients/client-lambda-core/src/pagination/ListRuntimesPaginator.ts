// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRuntimesCommand,
  ListRuntimesCommandInput,
  ListRuntimesCommandOutput,
} from "../commands/ListRuntimesCommand";
import { LambdaCoreClient } from "../LambdaCoreClient";
import type { LambdaCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuntimes: (
  config: LambdaCorePaginationConfiguration,
  input: ListRuntimesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRuntimesCommandOutput, NonNullable<ListRuntimesCommandOutput["Items"]>[number]> = createPaginator<
  LambdaCorePaginationConfiguration,
  ListRuntimesCommandInput,
  ListRuntimesCommandOutput,
  NonNullable<ListRuntimesCommandOutput["Items"]>[number]
>(LambdaCoreClient, ListRuntimesCommand, "NextToken", "NextToken", "MaxResults", "Items");
