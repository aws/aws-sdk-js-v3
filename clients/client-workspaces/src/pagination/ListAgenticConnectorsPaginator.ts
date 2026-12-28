// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgenticConnectorsCommand,
  ListAgenticConnectorsCommandInput,
  ListAgenticConnectorsCommandOutput,
} from "../commands/ListAgenticConnectorsCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgenticConnectors: (
  config: WorkSpacesPaginationConfiguration,
  input: ListAgenticConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgenticConnectorsCommandOutput, NonNullable<ListAgenticConnectorsCommandOutput["AgenticConnectorSummaries"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAgenticConnectorsCommandInput,
  ListAgenticConnectorsCommandOutput,
  NonNullable<ListAgenticConnectorsCommandOutput["AgenticConnectorSummaries"]>[number]
>(WorkSpacesClient, ListAgenticConnectorsCommand, "NextToken", "NextToken", "MaxResults", "AgenticConnectorSummaries");
