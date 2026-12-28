// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import { ListSpacesCommand, ListSpacesCommandInput, ListSpacesCommandOutput } from "../commands/ListSpacesCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSpaces: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListSpacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSpacesCommandOutput, NonNullable<ListSpacesCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListSpacesCommandInput,
  ListSpacesCommandOutput,
  NonNullable<ListSpacesCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListSpacesCommand, "nextToken", "nextToken", "maxResults", "items");
