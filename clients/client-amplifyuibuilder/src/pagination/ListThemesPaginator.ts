// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyUIBuilderClient } from "../AmplifyUIBuilderClient";
import { ListThemesCommand, ListThemesCommandInput, ListThemesCommandOutput } from "../commands/ListThemesCommand";
import type { AmplifyUIBuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThemes: (
  config: AmplifyUIBuilderPaginationConfiguration,
  input: ListThemesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThemesCommandOutput, NonNullable<ListThemesCommandOutput["entities"]>[number]> = createPaginator<
  AmplifyUIBuilderPaginationConfiguration,
  ListThemesCommandInput,
  ListThemesCommandOutput,
  NonNullable<ListThemesCommandOutput["entities"]>[number]
>(AmplifyUIBuilderClient, ListThemesCommand, "nextToken", "nextToken", "maxResults", "entities");
