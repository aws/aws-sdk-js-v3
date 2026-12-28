// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOTAUpdatesCommand,
  ListOTAUpdatesCommandInput,
  ListOTAUpdatesCommandOutput,
} from "../commands/ListOTAUpdatesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOTAUpdates: (
  config: IoTPaginationConfiguration,
  input: ListOTAUpdatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOTAUpdatesCommandOutput, NonNullable<ListOTAUpdatesCommandOutput["otaUpdates"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListOTAUpdatesCommandInput,
  ListOTAUpdatesCommandOutput,
  NonNullable<ListOTAUpdatesCommandOutput["otaUpdates"]>[number]
>(IoTClient, ListOTAUpdatesCommand, "nextToken", "nextToken", "maxResults", "otaUpdates");
