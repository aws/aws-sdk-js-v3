// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppConfigClient } from "../AppConfigClient";
import {
  ListDeploymentStrategiesCommand,
  ListDeploymentStrategiesCommandInput,
  ListDeploymentStrategiesCommandOutput,
} from "../commands/ListDeploymentStrategiesCommand";
import type { AppConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeploymentStrategies: (
  config: AppConfigPaginationConfiguration,
  input: ListDeploymentStrategiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentStrategiesCommandOutput, NonNullable<ListDeploymentStrategiesCommandOutput["Items"]>[number]> = createPaginator<
  AppConfigPaginationConfiguration,
  ListDeploymentStrategiesCommandInput,
  ListDeploymentStrategiesCommandOutput,
  NonNullable<ListDeploymentStrategiesCommandOutput["Items"]>[number]
>(AppConfigClient, ListDeploymentStrategiesCommand, "NextToken", "NextToken", "MaxResults", "Items");
