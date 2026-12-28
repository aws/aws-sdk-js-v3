// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAntennasCommand,
  ListAntennasCommandInput,
  ListAntennasCommandOutput,
} from "../commands/ListAntennasCommand";
import { GroundStationClient } from "../GroundStationClient";
import type { GroundStationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAntennas: (
  config: GroundStationPaginationConfiguration,
  input: ListAntennasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAntennasCommandOutput, NonNullable<ListAntennasCommandOutput["antennaList"]>[number]> = createPaginator<
  GroundStationPaginationConfiguration,
  ListAntennasCommandInput,
  ListAntennasCommandOutput,
  NonNullable<ListAntennasCommandOutput["antennaList"]>[number]
>(GroundStationClient, ListAntennasCommand, "nextToken", "nextToken", "maxResults", "antennaList");
