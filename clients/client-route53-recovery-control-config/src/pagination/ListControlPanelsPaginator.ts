// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListControlPanelsCommand,
  ListControlPanelsCommandInput,
  ListControlPanelsCommandOutput,
} from "../commands/ListControlPanelsCommand";
import { Route53RecoveryControlConfigClient } from "../Route53RecoveryControlConfigClient";
import type { Route53RecoveryControlConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListControlPanels: (
  config: Route53RecoveryControlConfigPaginationConfiguration,
  input: ListControlPanelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListControlPanelsCommandOutput, NonNullable<ListControlPanelsCommandOutput["ControlPanels"]>[number]> = createPaginator<
  Route53RecoveryControlConfigPaginationConfiguration,
  ListControlPanelsCommandInput,
  ListControlPanelsCommandOutput,
  NonNullable<ListControlPanelsCommandOutput["ControlPanels"]>[number]
>(Route53RecoveryControlConfigClient, ListControlPanelsCommand, "NextToken", "NextToken", "MaxResults", "ControlPanels");
