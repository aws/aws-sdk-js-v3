// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetResourceConfigHistoryCommand,
  GetResourceConfigHistoryCommandInput,
  GetResourceConfigHistoryCommandOutput,
} from "../commands/GetResourceConfigHistoryCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetResourceConfigHistory: (
  config: ConfigServicePaginationConfiguration,
  input: GetResourceConfigHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetResourceConfigHistoryCommandOutput, NonNullable<GetResourceConfigHistoryCommandOutput["configurationItems"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  GetResourceConfigHistoryCommandInput,
  GetResourceConfigHistoryCommandOutput,
  NonNullable<GetResourceConfigHistoryCommandOutput["configurationItems"]>[number]
>(ConfigServiceClient, GetResourceConfigHistoryCommand, "nextToken", "nextToken", "limit", "configurationItems");
