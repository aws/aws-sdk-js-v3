// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCloudConnectorsCommand,
  ListCloudConnectorsCommandInput,
  ListCloudConnectorsCommandOutput,
} from "../commands/ListCloudConnectorsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCloudConnectors: (
  config: SSMPaginationConfiguration,
  input: ListCloudConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCloudConnectorsCommandOutput, NonNullable<ListCloudConnectorsCommandOutput["CloudConnectors"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListCloudConnectorsCommandInput,
  ListCloudConnectorsCommandOutput,
  NonNullable<ListCloudConnectorsCommandOutput["CloudConnectors"]>[number]
>(SSMClient, ListCloudConnectorsCommand, "NextToken", "NextToken", "MaxResults", "CloudConnectors");
