// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeDeployClient } from "../CodeDeployClient";
import {
  ListDeploymentConfigsCommand,
  ListDeploymentConfigsCommandInput,
  ListDeploymentConfigsCommandOutput,
} from "../commands/ListDeploymentConfigsCommand";
import type { CodeDeployPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeploymentConfigs: (
  config: CodeDeployPaginationConfiguration,
  input: ListDeploymentConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentConfigsCommandOutput, NonNullable<ListDeploymentConfigsCommandOutput["deploymentConfigsList"]>[number]> = createPaginator<
  CodeDeployPaginationConfiguration,
  ListDeploymentConfigsCommandInput,
  ListDeploymentConfigsCommandOutput,
  NonNullable<ListDeploymentConfigsCommandOutput["deploymentConfigsList"]>[number]
>(CodeDeployClient, ListDeploymentConfigsCommand, "nextToken", "nextToken", "", "deploymentConfigsList");
