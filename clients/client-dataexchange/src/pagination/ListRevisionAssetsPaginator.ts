// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRevisionAssetsCommand,
  ListRevisionAssetsCommandInput,
  ListRevisionAssetsCommandOutput,
} from "../commands/ListRevisionAssetsCommand";
import { DataExchangeClient } from "../DataExchangeClient";
import type { DataExchangePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRevisionAssets: (
  config: DataExchangePaginationConfiguration,
  input: ListRevisionAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRevisionAssetsCommandOutput, NonNullable<ListRevisionAssetsCommandOutput["Assets"]>[number]> = createPaginator<
  DataExchangePaginationConfiguration,
  ListRevisionAssetsCommandInput,
  ListRevisionAssetsCommandOutput,
  NonNullable<ListRevisionAssetsCommandOutput["Assets"]>[number]
>(DataExchangeClient, ListRevisionAssetsCommand, "NextToken", "NextToken", "MaxResults", "Assets");
