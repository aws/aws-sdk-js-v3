// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListCustomModelDeploymentsCommand,
  ListCustomModelDeploymentsCommandInput,
  ListCustomModelDeploymentsCommandOutput,
} from "../commands/ListCustomModelDeploymentsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomModelDeployments: (
  config: BedrockPaginationConfiguration,
  input: ListCustomModelDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomModelDeploymentsCommandOutput, NonNullable<ListCustomModelDeploymentsCommandOutput["modelDeploymentSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListCustomModelDeploymentsCommandInput,
  ListCustomModelDeploymentsCommandOutput,
  NonNullable<ListCustomModelDeploymentsCommandOutput["modelDeploymentSummaries"]>[number]
>(BedrockClient, ListCustomModelDeploymentsCommand, "nextToken", "nextToken", "maxResults", "modelDeploymentSummaries");
