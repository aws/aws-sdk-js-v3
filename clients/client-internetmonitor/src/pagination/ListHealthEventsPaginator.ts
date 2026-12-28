// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHealthEventsCommand,
  ListHealthEventsCommandInput,
  ListHealthEventsCommandOutput,
} from "../commands/ListHealthEventsCommand";
import { InternetMonitorClient } from "../InternetMonitorClient";
import type { InternetMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHealthEvents: (
  config: InternetMonitorPaginationConfiguration,
  input: ListHealthEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHealthEventsCommandOutput, NonNullable<ListHealthEventsCommandOutput["HealthEvents"]>[number]> = createPaginator<
  InternetMonitorPaginationConfiguration,
  ListHealthEventsCommandInput,
  ListHealthEventsCommandOutput,
  NonNullable<ListHealthEventsCommandOutput["HealthEvents"]>[number]
>(InternetMonitorClient, ListHealthEventsCommand, "NextToken", "NextToken", "MaxResults", "HealthEvents");
