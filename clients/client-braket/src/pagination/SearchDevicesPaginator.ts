// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BraketClient } from "../BraketClient";
import {
  SearchDevicesCommand,
  SearchDevicesCommandInput,
  SearchDevicesCommandOutput,
} from "../commands/SearchDevicesCommand";
import type { BraketPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchDevices: (
  config: BraketPaginationConfiguration,
  input: SearchDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchDevicesCommandOutput, NonNullable<SearchDevicesCommandOutput["devices"]>[number]> = createPaginator<
  BraketPaginationConfiguration,
  SearchDevicesCommandInput,
  SearchDevicesCommandOutput,
  NonNullable<SearchDevicesCommandOutput["devices"]>[number]
>(BraketClient, SearchDevicesCommand, "nextToken", "nextToken", "maxResults", "devices");
