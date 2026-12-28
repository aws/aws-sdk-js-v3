// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThingRegistrationTaskReportsCommand,
  ListThingRegistrationTaskReportsCommandInput,
  ListThingRegistrationTaskReportsCommandOutput,
} from "../commands/ListThingRegistrationTaskReportsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThingRegistrationTaskReports: (
  config: IoTPaginationConfiguration,
  input: ListThingRegistrationTaskReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThingRegistrationTaskReportsCommandOutput, NonNullable<ListThingRegistrationTaskReportsCommandOutput["resourceLinks"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListThingRegistrationTaskReportsCommandInput,
  ListThingRegistrationTaskReportsCommandOutput,
  NonNullable<ListThingRegistrationTaskReportsCommandOutput["resourceLinks"]>[number]
>(IoTClient, ListThingRegistrationTaskReportsCommand, "nextToken", "nextToken", "maxResults", "resourceLinks");
