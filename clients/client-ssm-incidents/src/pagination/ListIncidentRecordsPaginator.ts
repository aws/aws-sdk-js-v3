// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIncidentRecordsCommand,
  ListIncidentRecordsCommandInput,
  ListIncidentRecordsCommandOutput,
} from "../commands/ListIncidentRecordsCommand";
import { SSMIncidentsClient } from "../SSMIncidentsClient";
import type { SSMIncidentsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIncidentRecords: (
  config: SSMIncidentsPaginationConfiguration,
  input: ListIncidentRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIncidentRecordsCommandOutput, NonNullable<ListIncidentRecordsCommandOutput["incidentRecordSummaries"]>[number]> = createPaginator<
  SSMIncidentsPaginationConfiguration,
  ListIncidentRecordsCommandInput,
  ListIncidentRecordsCommandOutput,
  NonNullable<ListIncidentRecordsCommandOutput["incidentRecordSummaries"]>[number]
>(SSMIncidentsClient, ListIncidentRecordsCommand, "nextToken", "nextToken", "maxResults", "incidentRecordSummaries");
