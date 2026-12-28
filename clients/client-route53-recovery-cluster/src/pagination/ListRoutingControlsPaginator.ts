// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRoutingControlsCommand,
  ListRoutingControlsCommandInput,
  ListRoutingControlsCommandOutput,
} from "../commands/ListRoutingControlsCommand";
import { Route53RecoveryClusterClient } from "../Route53RecoveryClusterClient";
import type { Route53RecoveryClusterPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoutingControls: (
  config: Route53RecoveryClusterPaginationConfiguration,
  input: ListRoutingControlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoutingControlsCommandOutput, NonNullable<ListRoutingControlsCommandOutput["RoutingControls"]>[number]> = createPaginator<
  Route53RecoveryClusterPaginationConfiguration,
  ListRoutingControlsCommandInput,
  ListRoutingControlsCommandOutput,
  NonNullable<ListRoutingControlsCommandOutput["RoutingControls"]>[number]
>(Route53RecoveryClusterClient, ListRoutingControlsCommand, "NextToken", "NextToken", "MaxResults", "RoutingControls");
