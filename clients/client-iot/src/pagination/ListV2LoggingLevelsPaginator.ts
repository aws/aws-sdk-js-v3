// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListV2LoggingLevelsCommand,
  ListV2LoggingLevelsCommandInput,
  ListV2LoggingLevelsCommandOutput,
} from "../commands/ListV2LoggingLevelsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListV2LoggingLevels: (
  config: IoTPaginationConfiguration,
  input: ListV2LoggingLevelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListV2LoggingLevelsCommandOutput, NonNullable<ListV2LoggingLevelsCommandOutput["logTargetConfigurations"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListV2LoggingLevelsCommandInput,
  ListV2LoggingLevelsCommandOutput,
  NonNullable<ListV2LoggingLevelsCommandOutput["logTargetConfigurations"]>[number]
>(IoTClient, ListV2LoggingLevelsCommand, "nextToken", "nextToken", "maxResults", "logTargetConfigurations");
