// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThingPrincipalsV2Command,
  ListThingPrincipalsV2CommandInput,
  ListThingPrincipalsV2CommandOutput,
} from "../commands/ListThingPrincipalsV2Command";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThingPrincipalsV2: (
  config: IoTPaginationConfiguration,
  input: ListThingPrincipalsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThingPrincipalsV2CommandOutput, NonNullable<ListThingPrincipalsV2CommandOutput["thingPrincipalObjects"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListThingPrincipalsV2CommandInput,
  ListThingPrincipalsV2CommandOutput,
  NonNullable<ListThingPrincipalsV2CommandOutput["thingPrincipalObjects"]>[number]
>(IoTClient, ListThingPrincipalsV2Command, "nextToken", "nextToken", "maxResults", "thingPrincipalObjects");
