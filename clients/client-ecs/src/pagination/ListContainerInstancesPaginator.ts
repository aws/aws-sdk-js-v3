// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContainerInstancesCommand,
  ListContainerInstancesCommandInput,
  ListContainerInstancesCommandOutput,
} from "../commands/ListContainerInstancesCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContainerInstances: (
  config: ECSPaginationConfiguration,
  input: ListContainerInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContainerInstancesCommandOutput, NonNullable<ListContainerInstancesCommandOutput["containerInstanceArns"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListContainerInstancesCommandInput,
  ListContainerInstancesCommandOutput,
  NonNullable<ListContainerInstancesCommandOutput["containerInstanceArns"]>[number]
>(ECSClient, ListContainerInstancesCommand, "nextToken", "nextToken", "maxResults", "containerInstanceArns");
