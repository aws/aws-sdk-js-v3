// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFleetDeploymentsCommand,
  ListFleetDeploymentsCommandInput,
  ListFleetDeploymentsCommandOutput,
} from "../commands/ListFleetDeploymentsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFleetDeployments: (
  config: GameLiftPaginationConfiguration,
  input: ListFleetDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFleetDeploymentsCommandOutput, NonNullable<ListFleetDeploymentsCommandOutput["FleetDeployments"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListFleetDeploymentsCommandInput,
  ListFleetDeploymentsCommandOutput,
  NonNullable<ListFleetDeploymentsCommandOutput["FleetDeployments"]>[number]
>(GameLiftClient, ListFleetDeploymentsCommand, "NextToken", "NextToken", "Limit", "FleetDeployments");
