// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPrincipalThingsV2Command,
  ListPrincipalThingsV2CommandInput,
  ListPrincipalThingsV2CommandOutput,
} from "../commands/ListPrincipalThingsV2Command";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrincipalThingsV2: (
  config: IoTPaginationConfiguration,
  input: ListPrincipalThingsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPrincipalThingsV2CommandOutput, NonNullable<ListPrincipalThingsV2CommandOutput["principalThingObjects"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListPrincipalThingsV2CommandInput,
  ListPrincipalThingsV2CommandOutput,
  NonNullable<ListPrincipalThingsV2CommandOutput["principalThingObjects"]>[number]
>(IoTClient, ListPrincipalThingsV2Command, "nextToken", "nextToken", "maxResults", "principalThingObjects");
