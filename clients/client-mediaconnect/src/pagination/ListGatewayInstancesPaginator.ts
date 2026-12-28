// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGatewayInstancesCommand,
  ListGatewayInstancesCommandInput,
  ListGatewayInstancesCommandOutput,
} from "../commands/ListGatewayInstancesCommand";
import { MediaConnectClient } from "../MediaConnectClient";
import type { MediaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGatewayInstances: (
  config: MediaConnectPaginationConfiguration,
  input: ListGatewayInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewayInstancesCommandOutput, NonNullable<ListGatewayInstancesCommandOutput["Instances"]>[number]> = createPaginator<
  MediaConnectPaginationConfiguration,
  ListGatewayInstancesCommandInput,
  ListGatewayInstancesCommandOutput,
  NonNullable<ListGatewayInstancesCommandOutput["Instances"]>[number]
>(MediaConnectClient, ListGatewayInstancesCommand, "NextToken", "NextToken", "MaxResults", "Instances");
