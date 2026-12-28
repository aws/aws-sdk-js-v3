// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppConfigClient } from "../AppConfigClient";
import {
  ListExperimentDefinitionsCommand,
  ListExperimentDefinitionsCommandInput,
  ListExperimentDefinitionsCommandOutput,
} from "../commands/ListExperimentDefinitionsCommand";
import type { AppConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExperimentDefinitions: (
  config: AppConfigPaginationConfiguration,
  input: ListExperimentDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExperimentDefinitionsCommandOutput, NonNullable<ListExperimentDefinitionsCommandOutput["Items"]>[number]> = createPaginator<
  AppConfigPaginationConfiguration,
  ListExperimentDefinitionsCommandInput,
  ListExperimentDefinitionsCommandOutput,
  NonNullable<ListExperimentDefinitionsCommandOutput["Items"]>[number]
>(AppConfigClient, ListExperimentDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
