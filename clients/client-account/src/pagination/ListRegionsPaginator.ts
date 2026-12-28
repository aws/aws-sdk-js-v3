// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccountClient } from "../AccountClient";
import { ListRegionsCommand, ListRegionsCommandInput, ListRegionsCommandOutput } from "../commands/ListRegionsCommand";
import type { AccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegions: (
  config: AccountPaginationConfiguration,
  input: ListRegionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegionsCommandOutput, NonNullable<ListRegionsCommandOutput["Regions"]>[number]> = createPaginator<
  AccountPaginationConfiguration,
  ListRegionsCommandInput,
  ListRegionsCommandOutput,
  NonNullable<ListRegionsCommandOutput["Regions"]>[number]
>(AccountClient, ListRegionsCommand, "NextToken", "NextToken", "MaxResults", "Regions");
