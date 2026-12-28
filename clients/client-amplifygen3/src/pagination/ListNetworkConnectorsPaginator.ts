// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListNetworkConnectorsCommand,
  ListNetworkConnectorsCommandInput,
  ListNetworkConnectorsCommandOutput,
} from "../commands/ListNetworkConnectorsCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkConnectors: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListNetworkConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkConnectorsCommandOutput, NonNullable<ListNetworkConnectorsCommandOutput["NetworkConnectors"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListNetworkConnectorsCommandInput,
  ListNetworkConnectorsCommandOutput,
  NonNullable<ListNetworkConnectorsCommandOutput["NetworkConnectors"]>[number]
>(AmplifyGen3Client, ListNetworkConnectorsCommand, "NextToken", "NextToken", "MaxResults", "NetworkConnectors");
