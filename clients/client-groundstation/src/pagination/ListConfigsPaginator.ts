// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListConfigsCommand, ListConfigsCommandInput, ListConfigsCommandOutput } from "../commands/ListConfigsCommand";
import { GroundStationClient } from "../GroundStationClient";
import type { GroundStationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigs: (
  config: GroundStationPaginationConfiguration,
  input: ListConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigsCommandOutput, NonNullable<ListConfigsCommandOutput["configList"]>[number]> = createPaginator<
  GroundStationPaginationConfiguration,
  ListConfigsCommandInput,
  ListConfigsCommandOutput,
  NonNullable<ListConfigsCommandOutput["configList"]>[number]
>(GroundStationClient, ListConfigsCommand, "nextToken", "nextToken", "maxResults", "configList");
