// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListViolationEventsCommand,
  ListViolationEventsCommandInput,
  ListViolationEventsCommandOutput,
} from "../commands/ListViolationEventsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListViolationEvents: (
  config: IoTPaginationConfiguration,
  input: ListViolationEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListViolationEventsCommandOutput, NonNullable<ListViolationEventsCommandOutput["violationEvents"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListViolationEventsCommandInput,
  ListViolationEventsCommandOutput,
  NonNullable<ListViolationEventsCommandOutput["violationEvents"]>[number]
>(IoTClient, ListViolationEventsCommand, "nextToken", "nextToken", "maxResults", "violationEvents");
