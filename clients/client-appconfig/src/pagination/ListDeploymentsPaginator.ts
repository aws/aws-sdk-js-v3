// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppConfigClient } from "../AppConfigClient";
import {
  ListDeploymentsCommand,
  ListDeploymentsCommandInput,
  ListDeploymentsCommandOutput,
} from "../commands/ListDeploymentsCommand";
import type { AppConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeployments: (
  config: AppConfigPaginationConfiguration,
  input: ListDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentsCommandOutput, NonNullable<ListDeploymentsCommandOutput["Items"]>[number]> = createPaginator<
  AppConfigPaginationConfiguration,
  ListDeploymentsCommandInput,
  ListDeploymentsCommandOutput,
  NonNullable<ListDeploymentsCommandOutput["Items"]>[number]
>(AppConfigClient, ListDeploymentsCommand, "NextToken", "NextToken", "MaxResults", "Items");
