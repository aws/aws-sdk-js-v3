// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListThingsCommand, ListThingsCommandInput, ListThingsCommandOutput } from "../commands/ListThingsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThings: (
  config: IoTPaginationConfiguration,
  input: ListThingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThingsCommandOutput, NonNullable<ListThingsCommandOutput["things"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListThingsCommandInput,
  ListThingsCommandOutput,
  NonNullable<ListThingsCommandOutput["things"]>[number]
>(IoTClient, ListThingsCommand, "nextToken", "nextToken", "maxResults", "things");
