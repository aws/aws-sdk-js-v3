// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSpacesCommand, ListSpacesCommandInput, ListSpacesCommandOutput } from "../commands/ListSpacesCommand";
import { OpenSearchMemoryClient } from "../OpenSearchMemoryClient";
import type { OpenSearchMemoryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSpaces: (
  config: OpenSearchMemoryPaginationConfiguration,
  input: ListSpacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSpacesCommandOutput, NonNullable<ListSpacesCommandOutput["spaces"]>[number]> = createPaginator<
  OpenSearchMemoryPaginationConfiguration,
  ListSpacesCommandInput,
  ListSpacesCommandOutput,
  NonNullable<ListSpacesCommandOutput["spaces"]>[number]
>(OpenSearchMemoryClient, ListSpacesCommand, "nextToken", "nextToken", "maxResults", "spaces");
