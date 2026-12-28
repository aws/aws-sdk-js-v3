// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBootstrapActionsCommand,
  ListBootstrapActionsCommandInput,
  ListBootstrapActionsCommandOutput,
} from "../commands/ListBootstrapActionsCommand";
import { EMRClient } from "../EMRClient";
import type { EMRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBootstrapActions: (
  config: EMRPaginationConfiguration,
  input: ListBootstrapActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBootstrapActionsCommandOutput, NonNullable<ListBootstrapActionsCommandOutput["BootstrapActions"]>[number]> = createPaginator<
  EMRPaginationConfiguration,
  ListBootstrapActionsCommandInput,
  ListBootstrapActionsCommandOutput,
  NonNullable<ListBootstrapActionsCommandOutput["BootstrapActions"]>[number]
>(EMRClient, ListBootstrapActionsCommand, "Marker", "Marker", "", "BootstrapActions");
