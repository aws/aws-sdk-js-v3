// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppConfigClient } from "../AppConfigClient";
import {
  ListExperimentRunEventsCommand,
  ListExperimentRunEventsCommandInput,
  ListExperimentRunEventsCommandOutput,
} from "../commands/ListExperimentRunEventsCommand";
import type { AppConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExperimentRunEvents: (
  config: AppConfigPaginationConfiguration,
  input: ListExperimentRunEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExperimentRunEventsCommandOutput, NonNullable<ListExperimentRunEventsCommandOutput["Items"]>[number]> = createPaginator<
  AppConfigPaginationConfiguration,
  ListExperimentRunEventsCommandInput,
  ListExperimentRunEventsCommandOutput,
  NonNullable<ListExperimentRunEventsCommandOutput["Items"]>[number]
>(AppConfigClient, ListExperimentRunEventsCommand, "NextToken", "NextToken", "MaxResults", "Items");
