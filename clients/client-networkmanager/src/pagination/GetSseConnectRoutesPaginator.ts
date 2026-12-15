// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<GetSseConnectRoutesCommandOutput> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetSseConnectRoutesCommandInput,
  GetSseConnectRoutesCommandOutput
>(NetworkManagerClient, GetSseConnectRoutesCommand, "NextToken", "NextToken", "MaxResults");
