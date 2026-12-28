// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentVpcsCommand,
  ListEnvironmentVpcsCommandInput,
  ListEnvironmentVpcsCommandOutput,
} from "../commands/ListEnvironmentVpcsCommand";
import { MigrationHubRefactorSpacesClient } from "../MigrationHubRefactorSpacesClient";
import type { MigrationHubRefactorSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironmentVpcs: (
  config: MigrationHubRefactorSpacesPaginationConfiguration,
  input: ListEnvironmentVpcsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentVpcsCommandOutput, NonNullable<ListEnvironmentVpcsCommandOutput["EnvironmentVpcList"]>[number]> = createPaginator<
  MigrationHubRefactorSpacesPaginationConfiguration,
  ListEnvironmentVpcsCommandInput,
  ListEnvironmentVpcsCommandOutput,
  NonNullable<ListEnvironmentVpcsCommandOutput["EnvironmentVpcList"]>[number]
>(MigrationHubRefactorSpacesClient, ListEnvironmentVpcsCommand, "NextToken", "NextToken", "MaxResults", "EnvironmentVpcList");
