// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSseConnectRoutesCommand,
  GetSseConnectRoutesCommandInput,
  GetSseConnectRoutesCommandOutput,
} from "../commands/GetSseConnectRoutesCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSseConnectRoutes: (
  config: NetworkManagerPaginationConfiguration,
  input: GetSseConnectRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSseConnectRoutesCommandOutput, NonNullable<GetSseConnectRoutesCommandOutput["Routes"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetSseConnectRoutesCommandInput,
  GetSseConnectRoutesCommandOutput,
  NonNullable<GetSseConnectRoutesCommandOutput["Routes"]>[number]
>(NetworkManagerClient, GetSseConnectRoutesCommand, "NextToken", "NextToken", "MaxResults", "Routes");
