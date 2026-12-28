// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRegionsCommand, ListRegionsCommandInput, ListRegionsCommandOutput } from "../commands/ListRegionsCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegions: (
  config: SSOAdminPaginationConfiguration,
  input: ListRegionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegionsCommandOutput, NonNullable<ListRegionsCommandOutput["Regions"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListRegionsCommandInput,
  ListRegionsCommandOutput,
  NonNullable<ListRegionsCommandOutput["Regions"]>[number]
>(SSOAdminClient, ListRegionsCommand, "NextToken", "NextToken", "MaxResults", "Regions");
