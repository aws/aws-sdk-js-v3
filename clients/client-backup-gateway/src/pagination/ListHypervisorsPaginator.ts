// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupGatewayClient } from "../BackupGatewayClient";
import {
  ListHypervisorsCommand,
  ListHypervisorsCommandInput,
  ListHypervisorsCommandOutput,
} from "../commands/ListHypervisorsCommand";
import type { BackupGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHypervisors: (
  config: BackupGatewayPaginationConfiguration,
  input: ListHypervisorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHypervisorsCommandOutput, NonNullable<ListHypervisorsCommandOutput["Hypervisors"]>[number]> = createPaginator<
  BackupGatewayPaginationConfiguration,
  ListHypervisorsCommandInput,
  ListHypervisorsCommandOutput,
  NonNullable<ListHypervisorsCommandOutput["Hypervisors"]>[number]
>(BackupGatewayClient, ListHypervisorsCommand, "NextToken", "NextToken", "MaxResults", "Hypervisors");
