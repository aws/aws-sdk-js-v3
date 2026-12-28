// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAdapterVersionsCommand,
  ListAdapterVersionsCommandInput,
  ListAdapterVersionsCommandOutput,
} from "../commands/ListAdapterVersionsCommand";
import { TextractClient } from "../TextractClient";
import type { TextractPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAdapterVersions: (
  config: TextractPaginationConfiguration,
  input: ListAdapterVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAdapterVersionsCommandOutput, NonNullable<ListAdapterVersionsCommandOutput["AdapterVersions"]>[number]> = createPaginator<
  TextractPaginationConfiguration,
  ListAdapterVersionsCommandInput,
  ListAdapterVersionsCommandOutput,
  NonNullable<ListAdapterVersionsCommandOutput["AdapterVersions"]>[number]
>(TextractClient, ListAdapterVersionsCommand, "NextToken", "NextToken", "MaxResults", "AdapterVersions");
