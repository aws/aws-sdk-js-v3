// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeploymentEventsCommand,
  ListDeploymentEventsCommandInput,
  ListDeploymentEventsCommandOutput,
} from "../commands/ListDeploymentEventsCommand";
import { LaunchWizardClient } from "../LaunchWizardClient";
import type { LaunchWizardPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeploymentEvents: (
  config: LaunchWizardPaginationConfiguration,
  input: ListDeploymentEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentEventsCommandOutput, NonNullable<ListDeploymentEventsCommandOutput["deploymentEvents"]>[number]> = createPaginator<
  LaunchWizardPaginationConfiguration,
  ListDeploymentEventsCommandInput,
  ListDeploymentEventsCommandOutput,
  NonNullable<ListDeploymentEventsCommandOutput["deploymentEvents"]>[number]
>(LaunchWizardClient, ListDeploymentEventsCommand, "nextToken", "nextToken", "maxResults", "deploymentEvents");
