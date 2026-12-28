// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAdaptersCommand,
  ListAdaptersCommandInput,
  ListAdaptersCommandOutput,
} from "../commands/ListAdaptersCommand";
import { TextractClient } from "../TextractClient";
import type { TextractPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAdapters: (
  config: TextractPaginationConfiguration,
  input: ListAdaptersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAdaptersCommandOutput, NonNullable<ListAdaptersCommandOutput["Adapters"]>[number]> = createPaginator<
  TextractPaginationConfiguration,
  ListAdaptersCommandInput,
  ListAdaptersCommandOutput,
  NonNullable<ListAdaptersCommandOutput["Adapters"]>[number]
>(TextractClient, ListAdaptersCommand, "NextToken", "NextToken", "MaxResults", "Adapters");
