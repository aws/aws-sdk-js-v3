// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStreamingAccessForServicesCommand,
  ListStreamingAccessForServicesCommandInput,
  ListStreamingAccessForServicesCommandOutput,
} from "../commands/ListStreamingAccessForServicesCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStreamingAccessForServices: (
  config: ResourceExplorer2PaginationConfiguration,
  input: ListStreamingAccessForServicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStreamingAccessForServicesCommandOutput, NonNullable<ListStreamingAccessForServicesCommandOutput["StreamingAccessForServices"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  ListStreamingAccessForServicesCommandInput,
  ListStreamingAccessForServicesCommandOutput,
  NonNullable<ListStreamingAccessForServicesCommandOutput["StreamingAccessForServices"]>[number]
>(ResourceExplorer2Client, ListStreamingAccessForServicesCommand, "NextToken", "NextToken", "MaxResults", "StreamingAccessForServices");
