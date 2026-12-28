// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWebExperiencesCommand,
  ListWebExperiencesCommandInput,
  ListWebExperiencesCommandOutput,
} from "../commands/ListWebExperiencesCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWebExperiences: (
  config: QBusinessPaginationConfiguration,
  input: ListWebExperiencesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWebExperiencesCommandOutput, NonNullable<ListWebExperiencesCommandOutput["webExperiences"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListWebExperiencesCommandInput,
  ListWebExperiencesCommandOutput,
  NonNullable<ListWebExperiencesCommandOutput["webExperiences"]>[number]
>(QBusinessClient, ListWebExperiencesCommand, "nextToken", "nextToken", "maxResults", "webExperiences");
