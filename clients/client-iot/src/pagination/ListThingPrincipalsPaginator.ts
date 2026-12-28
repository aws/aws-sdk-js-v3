// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThingPrincipalsCommand,
  ListThingPrincipalsCommandInput,
  ListThingPrincipalsCommandOutput,
} from "../commands/ListThingPrincipalsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThingPrincipals: (
  config: IoTPaginationConfiguration,
  input: ListThingPrincipalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThingPrincipalsCommandOutput, NonNullable<ListThingPrincipalsCommandOutput["principals"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListThingPrincipalsCommandInput,
  ListThingPrincipalsCommandOutput,
  NonNullable<ListThingPrincipalsCommandOutput["principals"]>[number]
>(IoTClient, ListThingPrincipalsCommand, "nextToken", "nextToken", "maxResults", "principals");
