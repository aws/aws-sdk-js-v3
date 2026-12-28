// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentConnectorsCommand,
  ListEnvironmentConnectorsCommandInput,
  ListEnvironmentConnectorsCommandOutput,
} from "../commands/ListEnvironmentConnectorsCommand";
import { EvsClient } from "../EvsClient";
import type { EvsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironmentConnectors: (
  config: EvsPaginationConfiguration,
  input: ListEnvironmentConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentConnectorsCommandOutput, NonNullable<ListEnvironmentConnectorsCommandOutput["connectors"]>[number]> = createPaginator<
  EvsPaginationConfiguration,
  ListEnvironmentConnectorsCommandInput,
  ListEnvironmentConnectorsCommandOutput,
  NonNullable<ListEnvironmentConnectorsCommandOutput["connectors"]>[number]
>(EvsClient, ListEnvironmentConnectorsCommand, "nextToken", "nextToken", "maxResults", "connectors");
