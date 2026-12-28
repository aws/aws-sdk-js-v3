// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkloadsCommand,
  ListWorkloadsCommandInput,
  ListWorkloadsCommandOutput,
} from "../commands/ListWorkloadsCommand";
import { LaunchWizardClient } from "../LaunchWizardClient";
import type { LaunchWizardPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkloads: (
  config: LaunchWizardPaginationConfiguration,
  input: ListWorkloadsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkloadsCommandOutput, NonNullable<ListWorkloadsCommandOutput["workloads"]>[number]> = createPaginator<
  LaunchWizardPaginationConfiguration,
  ListWorkloadsCommandInput,
  ListWorkloadsCommandOutput,
  NonNullable<ListWorkloadsCommandOutput["workloads"]>[number]
>(LaunchWizardClient, ListWorkloadsCommand, "nextToken", "nextToken", "maxResults", "workloads");
