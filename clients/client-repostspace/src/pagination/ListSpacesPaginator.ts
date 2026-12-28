// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSpacesCommand, ListSpacesCommandInput, ListSpacesCommandOutput } from "../commands/ListSpacesCommand";
import { RepostspaceClient } from "../RepostspaceClient";
import type { RepostspacePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSpaces: (
  config: RepostspacePaginationConfiguration,
  input: ListSpacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSpacesCommandOutput, NonNullable<ListSpacesCommandOutput["spaces"]>[number]> = createPaginator<
  RepostspacePaginationConfiguration,
  ListSpacesCommandInput,
  ListSpacesCommandOutput,
  NonNullable<ListSpacesCommandOutput["spaces"]>[number]
>(RepostspaceClient, ListSpacesCommand, "nextToken", "nextToken", "maxResults", "spaces");
