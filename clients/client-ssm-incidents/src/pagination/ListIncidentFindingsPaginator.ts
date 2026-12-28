// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIncidentFindingsCommand,
  ListIncidentFindingsCommandInput,
  ListIncidentFindingsCommandOutput,
} from "../commands/ListIncidentFindingsCommand";
import { SSMIncidentsClient } from "../SSMIncidentsClient";
import type { SSMIncidentsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIncidentFindings: (
  config: SSMIncidentsPaginationConfiguration,
  input: ListIncidentFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIncidentFindingsCommandOutput, NonNullable<ListIncidentFindingsCommandOutput["findings"]>[number]> = createPaginator<
  SSMIncidentsPaginationConfiguration,
  ListIncidentFindingsCommandInput,
  ListIncidentFindingsCommandOutput,
  NonNullable<ListIncidentFindingsCommandOutput["findings"]>[number]
>(SSMIncidentsClient, ListIncidentFindingsCommand, "nextToken", "nextToken", "maxResults", "findings");
