// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetSitesCommand, GetSitesCommandInput, GetSitesCommandOutput } from "../commands/GetSitesCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSites: (
  config: NetworkManagerPaginationConfiguration,
  input: GetSitesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSitesCommandOutput, NonNullable<GetSitesCommandOutput["Sites"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetSitesCommandInput,
  GetSitesCommandOutput,
  NonNullable<GetSitesCommandOutput["Sites"]>[number]
>(NetworkManagerClient, GetSitesCommand, "NextToken", "NextToken", "MaxResults", "Sites");
