// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListDeploymentsForEnvironmentCommand,
  ListDeploymentsForEnvironmentCommandInput,
  ListDeploymentsForEnvironmentCommandOutput,
} from "../commands/ListDeploymentsForEnvironmentCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeploymentsForEnvironment: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListDeploymentsForEnvironmentCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentsForEnvironmentCommandOutput, NonNullable<ListDeploymentsForEnvironmentCommandOutput["Deployments"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListDeploymentsForEnvironmentCommandInput,
  ListDeploymentsForEnvironmentCommandOutput,
  NonNullable<ListDeploymentsForEnvironmentCommandOutput["Deployments"]>[number]
>(AmplifyGen3Client, ListDeploymentsForEnvironmentCommand, "NextToken", "NextToken", "MaxResults", "Deployments");
