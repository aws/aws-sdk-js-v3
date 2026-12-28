// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListOmniSlosCommand,
  ListOmniSlosCommandInput,
  ListOmniSlosCommandOutput,
} from "../commands/ListOmniSlosCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOmniSlos: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListOmniSlosCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOmniSlosCommandOutput, NonNullable<ListOmniSlosCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListOmniSlosCommandInput,
  ListOmniSlosCommandOutput,
  NonNullable<ListOmniSlosCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListOmniSlosCommand, "nextToken", "nextToken", "maxResults", "items");
