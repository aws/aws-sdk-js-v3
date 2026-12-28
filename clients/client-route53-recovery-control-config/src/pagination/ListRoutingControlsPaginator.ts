// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRoutingControlsCommand,
  ListRoutingControlsCommandInput,
  ListRoutingControlsCommandOutput,
} from "../commands/ListRoutingControlsCommand";
import { Route53RecoveryControlConfigClient } from "../Route53RecoveryControlConfigClient";
import type { Route53RecoveryControlConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoutingControls: (
  config: Route53RecoveryControlConfigPaginationConfiguration,
  input: ListRoutingControlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoutingControlsCommandOutput, NonNullable<ListRoutingControlsCommandOutput["RoutingControls"]>[number]> = createPaginator<
  Route53RecoveryControlConfigPaginationConfiguration,
  ListRoutingControlsCommandInput,
  ListRoutingControlsCommandOutput,
  NonNullable<ListRoutingControlsCommandOutput["RoutingControls"]>[number]
>(Route53RecoveryControlConfigClient, ListRoutingControlsCommand, "NextToken", "NextToken", "MaxResults", "RoutingControls");
