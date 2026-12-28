// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRuntimeAliasesCommand,
  ListRuntimeAliasesCommandInput,
  ListRuntimeAliasesCommandOutput,
} from "../commands/ListRuntimeAliasesCommand";
import { LambdaCoreClient } from "../LambdaCoreClient";
import type { LambdaCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuntimeAliases: (
  config: LambdaCorePaginationConfiguration,
  input: ListRuntimeAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRuntimeAliasesCommandOutput, NonNullable<ListRuntimeAliasesCommandOutput["Items"]>[number]> = createPaginator<
  LambdaCorePaginationConfiguration,
  ListRuntimeAliasesCommandInput,
  ListRuntimeAliasesCommandOutput,
  NonNullable<ListRuntimeAliasesCommandOutput["Items"]>[number]
>(LambdaCoreClient, ListRuntimeAliasesCommand, "NextToken", "NextToken", "MaxResults", "Items");
