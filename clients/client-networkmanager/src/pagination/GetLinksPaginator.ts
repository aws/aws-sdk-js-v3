// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetLinksCommand, GetLinksCommandInput, GetLinksCommandOutput } from "../commands/GetLinksCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetLinks: (
  config: NetworkManagerPaginationConfiguration,
  input: GetLinksCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetLinksCommandOutput, NonNullable<GetLinksCommandOutput["Links"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetLinksCommandInput,
  GetLinksCommandOutput,
  NonNullable<GetLinksCommandOutput["Links"]>[number]
>(NetworkManagerClient, GetLinksCommand, "NextToken", "NextToken", "MaxResults", "Links");
