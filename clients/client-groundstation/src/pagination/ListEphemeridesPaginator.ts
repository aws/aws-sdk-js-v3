// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEphemeridesCommand,
  ListEphemeridesCommandInput,
  ListEphemeridesCommandOutput,
} from "../commands/ListEphemeridesCommand";
import { GroundStationClient } from "../GroundStationClient";
import type { GroundStationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEphemerides: (
  config: GroundStationPaginationConfiguration,
  input: ListEphemeridesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEphemeridesCommandOutput, NonNullable<ListEphemeridesCommandOutput["ephemerides"]>[number]> = createPaginator<
  GroundStationPaginationConfiguration,
  ListEphemeridesCommandInput,
  ListEphemeridesCommandOutput,
  NonNullable<ListEphemeridesCommandOutput["ephemerides"]>[number]
>(GroundStationClient, ListEphemeridesCommand, "nextToken", "nextToken", "maxResults", "ephemerides");
