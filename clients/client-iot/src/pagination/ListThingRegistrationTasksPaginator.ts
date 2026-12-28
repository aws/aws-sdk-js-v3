// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThingRegistrationTasksCommand,
  ListThingRegistrationTasksCommandInput,
  ListThingRegistrationTasksCommandOutput,
} from "../commands/ListThingRegistrationTasksCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThingRegistrationTasks: (
  config: IoTPaginationConfiguration,
  input: ListThingRegistrationTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThingRegistrationTasksCommandOutput, NonNullable<ListThingRegistrationTasksCommandOutput["taskIds"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListThingRegistrationTasksCommandInput,
  ListThingRegistrationTasksCommandOutput,
  NonNullable<ListThingRegistrationTasksCommandOutput["taskIds"]>[number]
>(IoTClient, ListThingRegistrationTasksCommand, "nextToken", "nextToken", "maxResults", "taskIds");
