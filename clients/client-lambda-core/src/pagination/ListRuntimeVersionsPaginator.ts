// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRuntimeVersionsCommand,
  ListRuntimeVersionsCommandInput,
  ListRuntimeVersionsCommandOutput,
} from "../commands/ListRuntimeVersionsCommand";
import { LambdaCoreClient } from "../LambdaCoreClient";
import type { LambdaCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuntimeVersions: (
  config: LambdaCorePaginationConfiguration,
  input: ListRuntimeVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRuntimeVersionsCommandOutput, NonNullable<ListRuntimeVersionsCommandOutput["Items"]>[number]> = createPaginator<
  LambdaCorePaginationConfiguration,
  ListRuntimeVersionsCommandInput,
  ListRuntimeVersionsCommandOutput,
  NonNullable<ListRuntimeVersionsCommandOutput["Items"]>[number]
>(LambdaCoreClient, ListRuntimeVersionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
