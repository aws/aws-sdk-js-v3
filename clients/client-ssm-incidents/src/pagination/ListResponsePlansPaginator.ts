// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResponsePlansCommand,
  ListResponsePlansCommandInput,
  ListResponsePlansCommandOutput,
} from "../commands/ListResponsePlansCommand";
import { SSMIncidentsClient } from "../SSMIncidentsClient";
import type { SSMIncidentsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResponsePlans: (
  config: SSMIncidentsPaginationConfiguration,
  input: ListResponsePlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResponsePlansCommandOutput, NonNullable<ListResponsePlansCommandOutput["responsePlanSummaries"]>[number]> = createPaginator<
  SSMIncidentsPaginationConfiguration,
  ListResponsePlansCommandInput,
  ListResponsePlansCommandOutput,
  NonNullable<ListResponsePlansCommandOutput["responsePlanSummaries"]>[number]
>(SSMIncidentsClient, ListResponsePlansCommand, "nextToken", "nextToken", "maxResults", "responsePlanSummaries");
