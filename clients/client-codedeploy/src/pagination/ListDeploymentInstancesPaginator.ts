// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeDeployClient } from "../CodeDeployClient";
import {
  ListDeploymentInstancesCommand,
  ListDeploymentInstancesCommandInput,
  ListDeploymentInstancesCommandOutput,
} from "../commands/ListDeploymentInstancesCommand";
import type { CodeDeployPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeploymentInstances: (
  config: CodeDeployPaginationConfiguration,
  input: ListDeploymentInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentInstancesCommandOutput, NonNullable<ListDeploymentInstancesCommandOutput["instancesList"]>[number]> = createPaginator<
  CodeDeployPaginationConfiguration,
  ListDeploymentInstancesCommandInput,
  ListDeploymentInstancesCommandOutput,
  NonNullable<ListDeploymentInstancesCommandOutput["instancesList"]>[number]
>(CodeDeployClient, ListDeploymentInstancesCommand, "nextToken", "nextToken", "", "instancesList");
