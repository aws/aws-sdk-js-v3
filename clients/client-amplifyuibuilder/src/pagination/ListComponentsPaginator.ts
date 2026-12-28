// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyUIBuilderClient } from "../AmplifyUIBuilderClient";
import {
  ListComponentsCommand,
  ListComponentsCommandInput,
  ListComponentsCommandOutput,
} from "../commands/ListComponentsCommand";
import type { AmplifyUIBuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComponents: (
  config: AmplifyUIBuilderPaginationConfiguration,
  input: ListComponentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComponentsCommandOutput, NonNullable<ListComponentsCommandOutput["entities"]>[number]> = createPaginator<
  AmplifyUIBuilderPaginationConfiguration,
  ListComponentsCommandInput,
  ListComponentsCommandOutput,
  NonNullable<ListComponentsCommandOutput["entities"]>[number]
>(AmplifyUIBuilderClient, ListComponentsCommand, "nextToken", "nextToken", "maxResults", "entities");
