// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListDeploymentsForAppCommand,
  ListDeploymentsForAppCommandInput,
  ListDeploymentsForAppCommandOutput,
} from "../commands/ListDeploymentsForAppCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeploymentsForApp: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListDeploymentsForAppCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentsForAppCommandOutput, NonNullable<ListDeploymentsForAppCommandOutput["Deployments"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListDeploymentsForAppCommandInput,
  ListDeploymentsForAppCommandOutput,
  NonNullable<ListDeploymentsForAppCommandOutput["Deployments"]>[number]
>(AmplifyGen3Client, ListDeploymentsForAppCommand, "NextToken", "NextToken", "MaxResults", "Deployments");
