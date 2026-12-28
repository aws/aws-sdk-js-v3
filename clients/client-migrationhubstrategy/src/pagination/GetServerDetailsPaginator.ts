// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetServerDetailsCommand,
  GetServerDetailsCommandInput,
  GetServerDetailsCommandOutput,
} from "../commands/GetServerDetailsCommand";
import { MigrationHubStrategyClient } from "../MigrationHubStrategyClient";
import type { MigrationHubStrategyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetServerDetails: (
  config: MigrationHubStrategyPaginationConfiguration,
  input: GetServerDetailsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetServerDetailsCommandOutput, NonNullable<GetServerDetailsCommandOutput["associatedApplications"]>[number]> = createPaginator<
  MigrationHubStrategyPaginationConfiguration,
  GetServerDetailsCommandInput,
  GetServerDetailsCommandOutput,
  NonNullable<GetServerDetailsCommandOutput["associatedApplications"]>[number]
>(MigrationHubStrategyClient, GetServerDetailsCommand, "nextToken", "nextToken", "maxResults", "associatedApplications");
