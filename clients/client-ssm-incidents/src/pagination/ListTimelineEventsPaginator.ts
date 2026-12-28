// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTimelineEventsCommand,
  ListTimelineEventsCommandInput,
  ListTimelineEventsCommandOutput,
} from "../commands/ListTimelineEventsCommand";
import { SSMIncidentsClient } from "../SSMIncidentsClient";
import type { SSMIncidentsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTimelineEvents: (
  config: SSMIncidentsPaginationConfiguration,
  input: ListTimelineEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTimelineEventsCommandOutput, NonNullable<ListTimelineEventsCommandOutput["eventSummaries"]>[number]> = createPaginator<
  SSMIncidentsPaginationConfiguration,
  ListTimelineEventsCommandInput,
  ListTimelineEventsCommandOutput,
  NonNullable<ListTimelineEventsCommandOutput["eventSummaries"]>[number]
>(SSMIncidentsClient, ListTimelineEventsCommand, "nextToken", "nextToken", "maxResults", "eventSummaries");
