// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReplicationFindingsCommand,
  ListReplicationFindingsCommandInput,
  ListReplicationFindingsCommandOutput,
} from "../commands/ListReplicationFindingsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReplicationFindings: (
  config: ConnectPaginationConfiguration,
  input: ListReplicationFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReplicationFindingsCommandOutput, NonNullable<ListReplicationFindingsCommandOutput["ReplicationFindingsList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListReplicationFindingsCommandInput,
  ListReplicationFindingsCommandOutput,
  NonNullable<ListReplicationFindingsCommandOutput["ReplicationFindingsList"]>[number]
>(ConnectClient, ListReplicationFindingsCommand, "NextToken", "NextToken", "MaxResults", "ReplicationFindingsList");
