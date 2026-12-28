// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThingsInBillingGroupCommand,
  ListThingsInBillingGroupCommandInput,
  ListThingsInBillingGroupCommandOutput,
} from "../commands/ListThingsInBillingGroupCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThingsInBillingGroup: (
  config: IoTPaginationConfiguration,
  input: ListThingsInBillingGroupCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThingsInBillingGroupCommandOutput, NonNullable<ListThingsInBillingGroupCommandOutput["things"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListThingsInBillingGroupCommandInput,
  ListThingsInBillingGroupCommandOutput,
  NonNullable<ListThingsInBillingGroupCommandOutput["things"]>[number]
>(IoTClient, ListThingsInBillingGroupCommand, "nextToken", "nextToken", "maxResults", "things");
