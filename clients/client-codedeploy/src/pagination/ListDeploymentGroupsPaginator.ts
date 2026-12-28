// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeDeployClient } from "../CodeDeployClient";
import {
  ListDeploymentGroupsCommand,
  ListDeploymentGroupsCommandInput,
  ListDeploymentGroupsCommandOutput,
} from "../commands/ListDeploymentGroupsCommand";
import type { CodeDeployPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeploymentGroups: (
  config: CodeDeployPaginationConfiguration,
  input: ListDeploymentGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentGroupsCommandOutput, NonNullable<ListDeploymentGroupsCommandOutput["deploymentGroups"]>[number]> = createPaginator<
  CodeDeployPaginationConfiguration,
  ListDeploymentGroupsCommandInput,
  ListDeploymentGroupsCommandOutput,
  NonNullable<ListDeploymentGroupsCommandOutput["deploymentGroups"]>[number]
>(CodeDeployClient, ListDeploymentGroupsCommand, "nextToken", "nextToken", "", "deploymentGroups");
