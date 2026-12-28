// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIpRoutesCommand,
  ListIpRoutesCommandInput,
  ListIpRoutesCommandOutput,
} from "../commands/ListIpRoutesCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIpRoutes: (
  config: DirectoryServicePaginationConfiguration,
  input: ListIpRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIpRoutesCommandOutput, NonNullable<ListIpRoutesCommandOutput["IpRoutesInfo"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  ListIpRoutesCommandInput,
  ListIpRoutesCommandOutput,
  NonNullable<ListIpRoutesCommandOutput["IpRoutesInfo"]>[number]
>(DirectoryServiceClient, ListIpRoutesCommand, "NextToken", "NextToken", "Limit", "IpRoutesInfo");
