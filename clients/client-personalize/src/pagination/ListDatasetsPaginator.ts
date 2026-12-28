// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetsCommand,
  ListDatasetsCommandInput,
  ListDatasetsCommandOutput,
} from "../commands/ListDatasetsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasets: (
  config: PersonalizePaginationConfiguration,
  input: ListDatasetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetsCommandOutput, NonNullable<ListDatasetsCommandOutput["datasets"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListDatasetsCommandInput,
  ListDatasetsCommandOutput,
  NonNullable<ListDatasetsCommandOutput["datasets"]>[number]
>(PersonalizeClient, ListDatasetsCommand, "nextToken", "nextToken", "maxResults", "datasets");
