// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReplicationSetsCommand,
  ListReplicationSetsCommandInput,
  ListReplicationSetsCommandOutput,
} from "../commands/ListReplicationSetsCommand";
import { SSMIncidentsClient } from "../SSMIncidentsClient";
import type { SSMIncidentsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReplicationSets: (
  config: SSMIncidentsPaginationConfiguration,
  input: ListReplicationSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReplicationSetsCommandOutput, NonNullable<ListReplicationSetsCommandOutput["replicationSetArns"]>[number]> = createPaginator<
  SSMIncidentsPaginationConfiguration,
  ListReplicationSetsCommandInput,
  ListReplicationSetsCommandOutput,
  NonNullable<ListReplicationSetsCommandOutput["replicationSetArns"]>[number]
>(SSMIncidentsClient, ListReplicationSetsCommand, "nextToken", "nextToken", "maxResults", "replicationSetArns");
