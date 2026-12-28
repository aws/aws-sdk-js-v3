// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListObjectivesCommand,
  ListObjectivesCommandInput,
  ListObjectivesCommandOutput,
} from "../commands/ListObjectivesCommand";
import { ControlCatalogClient } from "../ControlCatalogClient";
import type { ControlCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListObjectives: (
  config: ControlCatalogPaginationConfiguration,
  input: ListObjectivesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListObjectivesCommandOutput, NonNullable<ListObjectivesCommandOutput["Objectives"]>[number]> = createPaginator<
  ControlCatalogPaginationConfiguration,
  ListObjectivesCommandInput,
  ListObjectivesCommandOutput,
  NonNullable<ListObjectivesCommandOutput["Objectives"]>[number]
>(ControlCatalogClient, ListObjectivesCommand, "NextToken", "NextToken", "MaxResults", "Objectives");
