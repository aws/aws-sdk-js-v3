// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutonomousDatabasePeersCommand,
  ListAutonomousDatabasePeersCommandInput,
  ListAutonomousDatabasePeersCommandOutput,
} from "../commands/ListAutonomousDatabasePeersCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutonomousDatabasePeers: (
  config: OdbPaginationConfiguration,
  input: ListAutonomousDatabasePeersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutonomousDatabasePeersCommandOutput, NonNullable<ListAutonomousDatabasePeersCommandOutput["autonomousDatabasePeers"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListAutonomousDatabasePeersCommandInput,
  ListAutonomousDatabasePeersCommandOutput,
  NonNullable<ListAutonomousDatabasePeersCommandOutput["autonomousDatabasePeers"]>[number]
>(OdbClient, ListAutonomousDatabasePeersCommand, "nextToken", "nextToken", "maxResults", "autonomousDatabasePeers");
