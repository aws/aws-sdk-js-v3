// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSitesCommand, ListSitesCommandInput, ListSitesCommandOutput } from "../commands/ListSitesCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSites: (
  config: OutpostsPaginationConfiguration,
  input: ListSitesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSitesCommandOutput, NonNullable<ListSitesCommandOutput["Sites"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  ListSitesCommandInput,
  ListSitesCommandOutput,
  NonNullable<ListSitesCommandOutput["Sites"]>[number]
>(OutpostsClient, ListSitesCommand, "NextToken", "NextToken", "MaxResults", "Sites");
