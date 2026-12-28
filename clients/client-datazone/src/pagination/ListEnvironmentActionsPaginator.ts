// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentActionsCommand,
  ListEnvironmentActionsCommandInput,
  ListEnvironmentActionsCommandOutput,
} from "../commands/ListEnvironmentActionsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironmentActions: (
  config: DataZonePaginationConfiguration,
  input: ListEnvironmentActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentActionsCommandOutput, NonNullable<ListEnvironmentActionsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListEnvironmentActionsCommandInput,
  ListEnvironmentActionsCommandOutput,
  NonNullable<ListEnvironmentActionsCommandOutput["items"]>[number]
>(DataZoneClient, ListEnvironmentActionsCommand, "nextToken", "nextToken", "maxResults", "items");
