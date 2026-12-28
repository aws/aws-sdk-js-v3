// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCatalystClient } from "../CodeCatalystClient";
import { ListSpacesCommand, ListSpacesCommandInput, ListSpacesCommandOutput } from "../commands/ListSpacesCommand";
import type { CodeCatalystPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSpaces: (
  config: CodeCatalystPaginationConfiguration,
  input: ListSpacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSpacesCommandOutput, NonNullable<ListSpacesCommandOutput["items"]>[number]> = createPaginator<
  CodeCatalystPaginationConfiguration,
  ListSpacesCommandInput,
  ListSpacesCommandOutput,
  NonNullable<ListSpacesCommandOutput["items"]>[number]
>(CodeCatalystClient, ListSpacesCommand, "nextToken", "nextToken", "", "items");
