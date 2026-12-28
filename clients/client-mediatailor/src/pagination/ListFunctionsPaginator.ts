// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFunctionsCommand,
  ListFunctionsCommandInput,
  ListFunctionsCommandOutput,
} from "../commands/ListFunctionsCommand";
import { MediaTailorClient } from "../MediaTailorClient";
import type { MediaTailorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFunctions: (
  config: MediaTailorPaginationConfiguration,
  input: ListFunctionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFunctionsCommandOutput, NonNullable<ListFunctionsCommandOutput["Items"]>[number]> = createPaginator<
  MediaTailorPaginationConfiguration,
  ListFunctionsCommandInput,
  ListFunctionsCommandOutput,
  NonNullable<ListFunctionsCommandOutput["Items"]>[number]
>(MediaTailorClient, ListFunctionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
