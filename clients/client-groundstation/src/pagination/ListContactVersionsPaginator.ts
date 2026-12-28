// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactVersionsCommand,
  ListContactVersionsCommandInput,
  ListContactVersionsCommandOutput,
} from "../commands/ListContactVersionsCommand";
import { GroundStationClient } from "../GroundStationClient";
import type { GroundStationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContactVersions: (
  config: GroundStationPaginationConfiguration,
  input: ListContactVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactVersionsCommandOutput, NonNullable<ListContactVersionsCommandOutput["contactVersionsList"]>[number]> = createPaginator<
  GroundStationPaginationConfiguration,
  ListContactVersionsCommandInput,
  ListContactVersionsCommandOutput,
  NonNullable<ListContactVersionsCommandOutput["contactVersionsList"]>[number]
>(GroundStationClient, ListContactVersionsCommand, "nextToken", "nextToken", "maxResults", "contactVersionsList");
